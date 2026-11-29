import { strict as assert } from 'node:assert';
import { once } from 'node:events';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import sinConexion from '../integraciones/sin-conexion/index.mjs';

const tipos = {
  '.css': 'text/css',
  '.geojson': 'application/geo+json',
  '.html': 'text/html; charset=utf-8',
  '.ics': 'text/calendar; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

test('instalación automática, uso sin señal y actualización completa después de un fallo', { timeout: 120_000 }, async (t) => {
  const base = resolve('dist');
  const trabajador = await readFile(join(base, 'sw.js'), 'utf8');
  const guardados = JSON.parse(trabajador.match(/const GUARDAR_AL_INSTALAR = (\[[\s\S]*?\]);/)[1]);
  assert.ok(!guardados.some((url) => /mapa3d|maplibre-gl-worker|^\/(?:en\/)?mapa\//.test(url)));
  assert.ok(guardados.includes('/en/'));
  assert.ok(guardados.includes('/en/offline/'));
  assert.ok(guardados.includes('/bando-2026/'));
  assert.ok(guardados.includes('/en/bando-2026/'));
  assert.ok(guardados.includes('/corso-2026/'));
  assert.ok(guardados.includes('/en/corso-2026/'));
  const fotosLigeras = JSON.parse(trabajador.match(/const FOTOS_LIGERAS = (\{[\s\S]*?\});/)[1]);
  const fotoGrande = Object.keys(fotosLigeras)[0];
  assert.ok(fotoGrande);
  // Direcciones viejas: fuera del precache, y cada una con su 301 en vercel.json (con y sin barra final)
  const redirecciones = JSON.parse(trabajador.match(/const REDIRECCIONES = (\{[\s\S]*?\});/)[1]);
  assert.equal(redirecciones['/en/the-party'], '/en/the-festival/');
  const vercel = JSON.parse(await readFile('vercel.json', 'utf8'));
  for (const [vieja, destino] of Object.entries(redirecciones)) {
    assert.ok(!guardados.includes(vieja) && !guardados.includes(vieja + '/'), vieja + ' no se guarda');
    for (const source of [vieja, vieja + '/']) {
      assert.ok(vercel.redirects.some((r) => r.source === source && r.destination === destino && r.statusCode === 301),
        'vercel.json: falta el 301 de ' + source);
    }
  }
  const nueva = await mkdtemp(join(tmpdir(), 'carnavaloco-prueba-'));
  t.after(() => rm(nueva, { recursive: true, force: true }));
  await cp(base, nueva, { recursive: true });
  await writeFile(join(nueva, 'novedad.json'), '{"nueva":true}');
  await mkdir(join(nueva, 'novedad'));
  await writeFile(join(nueva, 'novedad', 'index.html'), '<!doctype html><h1>Página nueva</h1>');
  const integracion = sinConexion();
  integracion.hooks['astro:config:done']({ config: { redirects: redirecciones } });
  await integracion.hooks['astro:build:done']({
    dir: pathToFileURL(nueva),
    logger: { info() {} },
  });
  const trabajadorNuevo = await readFile(join(nueva, 'sw.js'), 'utf8');
  assert.ok(trabajadorNuevo.includes('"/novedad/"'));
  assert.ok(!trabajadorNuevo.includes('"/en/the-party/"'));
  const versionNueva = trabajadorNuevo.match(/const VERSION = "([^"]+)"/)[1];

  let edicion = base;
  let sinRed = false;
  let corteActualizacion = false;
  let actualizacionFallida = false;
  const actualizacionInterrumpida = Promise.withResolvers();
  const servidor = createServer(async (peticion, respuesta) => {
    if (sinRed) {
      respuesta.destroy();
      return;
    }
    const ruta = decodeURIComponent(new URL(peticion.url, 'http://localhost').pathname);
    if (ruta === '/2027/') {
      respuesta.writeHead(308, { location: '/2027' }).end();
      return;
    }
    if (ruta === '/novedad.json' && corteActualizacion) {
      actualizacionFallida = true;
      actualizacionInterrumpida.resolve();
      respuesta.writeHead(503).end();
      return;
    }
    const archivo = extname(ruta) ? ruta : join(ruta, 'index.html');
    const edicionServida = ruta === '/sw.js' && corteActualizacion && actualizacionFallida ? base : edicion;
    try {
      const cuerpo = await readFile(join(edicionServida, archivo));
      respuesta.writeHead(200, {
        'cache-control': 'no-store',
        'content-type': tipos[extname(archivo)] ?? 'application/octet-stream',
      }).end(cuerpo);
    } catch {
      respuesta.writeHead(404).end();
    }
  });
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  t.after(() => { servidor.closeAllConnections(); servidor.close(); });
  const origen = 'http://127.0.0.1:' + servidor.address().port;

  const navegador = await chromium.launch({
    channel: process.env.CARNAVAL_BROWSER_CHANNEL,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  t.after(() => navegador.close());
  const contexto = await navegador.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  contexto.setDefaultTimeout(15_000);
  await contexto.route((url) => url.origin !== origen, (ruta) => ruta.abort());
  let pagina = await contexto.newPage();
  await pagina.goto(origen);
  await pagina.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  const cacheAnterior = await pagina.evaluate(async () => (await caches.keys()).find((n) => n.startsWith('carnaval-edicion-')));
  assert.ok(cacheAnterior);

  await pagina.close();
  sinRed = true;
  await contexto.setOffline(true);
  pagina = await contexto.newPage();
  await pagina.goto(origen + '/?fecha=2027-02-05');
  const carnaval = pagina.locator('[data-evento="carnaval"]');
  await carnaval.getByRole('timer').getByText('día', { exact: true }).waitFor();
  assert.equal(await carnaval.locator('[data-unidad="dias"]').textContent(), '1');
  await pagina.getByRole('link', { name: 'Así fue el Bando 2026' }).click();
  await pagina.getByRole('heading', { level: 1, name: 'Gran Bando 2026' }).waitFor();
  const recorrido = pagina.getByRole('figure', { name: 'Recorrido del Bando' });
  await recorrido.getByRole('status').getByText('El mapa 3D necesita internet. Aquí tienes el mapa plano.').waitFor();
  await recorrido.locator('[data-bando-3d]').waitFor({ state: 'hidden' });
  await recorrido.locator('[data-bando-carga]').waitFor({ state: 'hidden' });
  await recorrido.locator('[data-bando-plano]').waitFor();
  assert.equal(await recorrido.getByRole('button').count(), 0);
  assert.equal(await recorrido.getByRole('list').getByRole('link').count(), 4);
  assert.equal(await recorrido.getByRole('link', { name: 'Casona Espinach' }).locator('.recorrido__etiqueta').textContent(), 'Espinach');
  await pagina.getByText('Si tienes poco tiempo.', { exact: true }).waitFor();
  assert.equal(await pagina.evaluate(() => document.documentElement.scrollWidth), 390);
  const ilustracion = await pagina.locator('#espinach .parada__ilustracion').boundingBox();
  const ficha = await pagina.locator('#espinach .parada__texto').boundingBox();
  assert.ok(ilustracion.x + ilustracion.width < ficha.x);
  await pagina.locator('#espinach summary').focus();
  await pagina.keyboard.press('Enter');
  await pagina.locator('#espinach details[open]').waitFor();
  await recorrido.locator('a[href="#espinach"][aria-current="location"]').waitFor();
  await recorrido.getByText(/Dos de Mayo → Jr\. José Sabogal/).waitFor();
  const avance = recorrido.locator('[data-avance-bando]');
  assert.equal(await avance.evaluate((linea) => linea.getAnimations().length), 0);
  await recorrido.locator('[data-bando-visor]').scrollIntoViewIfNeeded();
  await pagina.emulateMedia({ reducedMotion: 'no-preference' });
  await pagina.waitForFunction(() => document.querySelector('[data-avance-bando]').getAnimations()[0]?.effect.getTiming().iterations === Infinity);
  await pagina.emulateMedia({ reducedMotion: 'reduce' });
  await pagina.waitForFunction(() => document.querySelector('[data-avance-bando]').getAnimations().length === 0);
  await recorrido.getByRole('link', { name: 'Óvalo El Inca' }).click();
  assert.equal(new URL(pagina.url()).hash, '#ovalo');
  await pagina.locator('#ovalo').getByText(/avenida El Maestro/).waitFor();
  await recorrido.locator('a[href="#ovalo"][aria-current="location"]').waitFor();
  assert.equal(await recorrido.locator('a[aria-current="location"]').count(), 1);
  assert.equal(await pagina.locator('#espinach details[open]').count(), 0);
  await recorrido.getByRole('link', { name: /La Recoleta/ }).click();
  assert.equal(new URL(pagina.url()).hash, '#recoleta');
  await pagina.locator('#recoleta').getByText(/Festival de la Chicha y el Pan/).waitFor();
  await pagina.getByRole('heading', { level: 2, name: 'Qué llevar al Bando' }).waitFor();
  await pagina.getByRole('link', { name: 'Fuentes del Bando 2026' }).click();
  await pagina.getByRole('heading', { level: 2, name: 'Fuentes del Bando 2026' }).waitFor();
  await pagina.goto(origen + '/?fecha=2027-02-06');
  await carnaval.getByText('Hoy', { exact: true }).waitFor();
  const banderolas = pagina.locator('[data-banderolas]');
  assert.equal(await banderolas.getByRole('listitem').count(), 5);
  await banderolas.getByRole('heading', { name: /Gran Corso/i }).waitFor();
  await banderolas.getByRole('link', { name: 'Así fue el Corso 2026' }).click();
  await pagina.getByRole('heading', { level: 1, name: 'Gran Corso 2026' }).waitFor();
  const corso = pagina.getByRole('figure', { name: 'Recorrido del Corso' });
  await corso.getByRole('status').getByText('El mapa 3D necesita internet. Aquí tienes el mapa plano.').waitFor();
  await corso.locator('[data-corso-plano]').waitFor();
  await corso.locator('[data-corso-3d]').waitFor({ state: 'hidden' });
  assert.equal(await corso.getByRole('list', { name: 'Los cinco sectores' }).getByRole('listitem').count(), 5);
  const lugaresCorso = pagina.getByRole('region', { name: 'Dónde ver el Corso' }).getByRole('listitem');
  assert.deepEqual(await lugaresCorso.evaluateAll((lugares) => lugares.map((lugar) => lugar.value)), [1, 2, 3, 4, 5]);
  assert.equal(await corso.locator('[data-corso-plano] [data-abrir-parada]').count(), 5);
  assert.equal(await pagina.evaluate(() => document.documentElement.scrollWidth), 390);
  await corso.getByRole('link', { name: 'Qhapaq Ñan' }).click();
  await pagina.locator('#qhapaq-nan details[open]').waitFor();
  await corso.locator('[data-sector-activo="2"] a[aria-current="location"]').waitFor();
  await pagina.locator('#la-cantuta summary').focus();
  await pagina.keyboard.press('Enter');
  await pagina.locator('#la-cantuta details[open]').waitFor();
  assert.equal(await pagina.locator('#qhapaq-nan details[open]').count(), 0);
  await corso.locator('[data-sector-activo="4"] a[href="#la-cantuta"][aria-current="location"]').waitFor();
  await corso.getByRole('link', { name: 'Jr. El Inca' }).click();
  await pagina.locator('#jiron-el-inca details[open]').waitFor();
  await corso.locator('svg [data-sector="3"][data-activo]').waitFor();
  await corso.getByRole('link', { name: 'Av. Atahualpa' }).click();
  await pagina.locator('#atahualpa details[open]').waitFor();
  await corso.locator('svg [data-sector="5"][data-activo]').waitFor();
  await pagina.getByRole('link', { name: 'Fuentes del Corso 2026' }).click();
  await pagina.getByRole('heading', { level: 2, name: 'Fuentes del Corso 2026' }).waitFor();
  await pagina.goto(origen + '/en/corso-2026/');
  await pagina.getByRole('heading', { name: 'Where to watch the parade' }).waitFor();
  await pagina.getByRole('link', { name: 'Turn onto La Cantuta' }).click();
  await pagina.locator('#la-cantuta details[open]').waitFor();
  await pagina.goto(origen + '/ediciones/2025/');
  await pagina.getByRole('link', { name: 'Fuentes de la edición 2025' }).click();
  await pagina.getByRole('heading', { name: 'Fuentes y créditos', level: 1 }).waitFor();
  await pagina.locator('#edicion-2025[open] .referencias a').first().waitFor();
  await pagina.goto(origen + '/barrios/san-sebastian?fecha=2027-07-14');
  await pagina.getByRole('heading', { level: 1, name: /San Sebasti/i }).waitFor();
  await pagina.locator('a[href^="https://wa.me/"]:visible').first().click();
  assert.match(await pagina.locator('[data-sin-red]').textContent(), /Borrador guardado/);

  await pagina.goto(origen + '/guia/');
  await pagina.getByRole('heading', { level: 1, name: /Guía/i }).waitFor();
  await pagina.getByRole('heading', { level: 2, name: /Cómo llegar/i }).waitFor();

  await pagina.goto(origen + '/la-fiesta/?fecha=2027-02-05');
  assert.equal(await pagina.locator('[data-cuenta-dias]').textContent(), '1');
  assert.equal(await pagina.locator('[data-cuenta-texto]').textContent(), 'día para que empiece');
  await pagina.goto(origen + '/la-fiesta/?fecha=2027-02-06');
  assert.equal(await pagina.locator('[data-cuenta-dias]').textContent(), 'Hoy');
  assert.equal(await pagina.locator('[data-cuenta-texto]').textContent(), 'Entra el Ño');

  await pagina.goto(origen + '/2027/');
  await pagina.getByText('Listo para usar sin señal.', { exact: true }).waitFor();
  await pagina.locator('[data-mapa-plano]').waitFor();
  const [calendario, fotoCoincide] = await pagina.evaluate(async ([grande, ligera]) => {
    const [calendario, foto, referencia] = await Promise.all([
      fetch('/carnaval-2027.ics'), fetch(grande), fetch(ligera),
    ]);
    const [bytes, esperados] = await Promise.all([foto.bytes(), referencia.bytes()]);
    return [await calendario.text(), foto.ok && bytes.length === esperados.length &&
      bytes.every((byte, i) => byte === esperados[i])];
  }, [fotoGrande, fotosLigeras[fotoGrande]]);
  assert.match(calendario, /BEGIN:VCALENDAR/);
  assert.ok(fotoCoincide);

  t.diagnostic('Guía, barrio, borrador, calendario y foto verificados sin red.');
  const descargaCalendario = pagina.waitForEvent('download');
  await pagina.getByRole('link', { name: 'Descargar calendario' }).click();
  assert.match((await descargaCalendario).suggestedFilename(), /\.ics$/);
  t.diagnostic('Descarga del calendario verificada.');
  await pagina.locator('[data-ver-3d]').click();
  await pagina.getByText('El mapa 3D necesita internet. Aquí tienes el mapa plano.', { exact: true }).waitFor();
  await pagina.locator('[data-mapa-plano]').waitFor({ state: 'visible' });
  await pagina.locator('[data-contenedor-3d]').waitFor({ state: 'hidden' });
  await pagina.locator('[data-dia]').first().click();

  t.diagnostic('Mapa plano sin red y bloqueo del mapa 3D verificados.');
  await pagina.goto(origen + '/coplas/');
  await pagina.locator('[data-verso="0"]').fill('Canta alegre Cajamarca');
  await pagina.locator('[data-verso="1"]').fill('Hoy florece el carnaval');
  await pagina.locator('[data-verso="2"]').fill('Ya se escucha la comparsa');
  await pagina.locator('[data-verso="3"]').fill('Por las calles de mi hogar');
  const afiche = pagina.waitForEvent('download');
  await pagina.locator('[data-descargar]').click();
  assert.equal((await afiche).suggestedFilename(), 'copla-carnaval-cajamarca.png');
  await pagina.reload();
  assert.equal(await pagina.locator('[data-verso="0"]').inputValue(), 'Canta alegre Cajamarca');
  assert.equal(await pagina.locator('[data-borradores-whatsapp] li').count(), 1);

  t.diagnostic('Afiche y copla guardada verificados.');

  // Versión en inglés sin señal: portada, guía, 2027 (.ics + bloqueo 3D), barrio y respaldo /en/offline/
  await pagina.goto(origen + '/en/?fecha=2027-02-05');
  const carnavalEn = pagina.locator('[data-evento="carnaval"]');
  await carnavalEn.getByRole('timer').getByText('day', { exact: true }).waitFor();
  await pagina.goto(origen + '/en/?fecha=2027-02-06');
  await carnavalEn.getByText('Today', { exact: true }).waitFor();

  // Dirección vieja, sin señal: el trabajador redirige a la nueva (que sí está guardada)
  await pagina.goto(origen + '/en/the-party?fecha=2027-02-06');
  assert.equal(pagina.url(), origen + '/en/the-festival/?fecha=2027-02-06');
  await pagina.getByRole('heading', { level: 1, name: /The Festival/i }).waitFor();

  await pagina.goto(origen + '/en/guide/');
  await pagina.getByRole('heading', { level: 1, name: /Guide/i }).waitFor();
  await pagina.getByRole('heading', { level: 2, name: /Getting there/i }).waitFor();

  await pagina.goto(origen + '/en/2027/');
  await pagina.getByText('Ready for offline use.', { exact: true }).waitFor();
  const calendarioEn = await pagina.evaluate(async () => (await fetch('/en/carnaval-2027.ics')).text());
  assert.match(calendarioEn, /BEGIN:VCALENDAR/);
  assert.match(calendarioEn, /PRODID:-\/\/Carnaval de Cajamarca\/\/Schedule\/\/EN/);
  await pagina.locator('[data-ver-3d]').click();
  await pagina.getByText('The 3D map requires an internet connection. Here is the 2D map.', { exact: true }).waitFor();
  await pagina.getByRole('link', { name: 'See how the 2026 Bando went' }).click();
  await pagina.getByRole('heading', { level: 2, name: 'Bando parade route' }).waitFor();

  await pagina.goto(origen + '/en/no-existe-esta-ruta/');
  await pagina.getByRole('heading', { level: 1, name: /No signal/i }).waitFor();
  t.diagnostic('Versión en inglés verificada sin red (/en/, /en/the-party → /en/the-festival/, /en/guide/, /en/2027/, .ics y /en/offline/).');

  edicion = nueva;
  corteActualizacion = true;
  sinRed = false;
  await contexto.setOffline(false);
  await Promise.all([
    pagina.evaluate(async () => await (await navigator.serviceWorker.ready).update()),
    actualizacionInterrumpida.promise,
  ]);
  await pagina.waitForFunction(async () => {
    const registro = await navigator.serviceWorker.ready;
    return !registro.installing && !registro.waiting && (await caches.keys()).filter((n) => n.startsWith('carnaval-edicion-')).length === 1;
  });
  assert.deepEqual(await pagina.evaluate(() => caches.keys()), [cacheAnterior]);
  await pagina.locator('[data-borradores-whatsapp] a').waitFor();
  t.diagnostic('La edición anterior se conservó tras el fallo de actualización.');

  sinRed = true;
  await contexto.setOffline(true);
  await pagina.goto(origen + '/ediciones/2026/');
  await pagina.getByRole('heading', { level: 1, name: /2026/ }).waitFor();

  await pagina.goto(origen + '/');
  await pagina.evaluate(() => { window.name = 'portada-abierta'; });
  await writeFile(join(nueva, 'index.html'), '<!doctype html><title>Portada actualizada</title><h1>Portada actualizada</h1>');
  corteActualizacion = false;
  sinRed = false;
  await contexto.setOffline(false);
  await pagina.evaluate(async () => await (await navigator.serviceWorker.ready).update());
  await pagina.getByRole('heading', { name: 'Portada actualizada' }).waitFor();
  assert.equal(await pagina.evaluate(() => window.name), 'portada-abierta');
  const guardadas = await pagina.evaluate(() => caches.keys());
  assert.ok(guardadas.includes('carnaval-edicion-' + versionNueva));
  assert.ok(guardadas.includes(cacheAnterior));
  sinRed = true;
  await contexto.setOffline(true);
  await pagina.goto(origen + '/novedad/');
  await pagina.getByRole('heading', { name: 'Página nueva' }).waitFor();
  assert.deepEqual(await pagina.evaluate(async () => (await fetch('/novedad.json')).json()), { nueva: true });
  t.diagnostic('Página y datos nuevos disponibles sin red después de actualizar.');
});
