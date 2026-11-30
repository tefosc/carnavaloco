import { comprobarPerfil } from './recorridos/perfil.mjs';
import { comprobarJornadas } from './recorridos/jornadas.mjs';
import { comprobarGuiaBarrios } from './recorridos/guia-barrios.mjs';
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

async function comprobarAgendaEnCalendarios(pagina, calendario) {
  const jornadas = await pagina.locator('[data-agenda-dia]').evaluateAll((elementos) =>
    elementos.map((dia) => ({
      id: dia.id,
      titulo: dia.querySelector('h3').textContent,
      campos: Array.from(dia.querySelectorAll('dl > div'), (fila) => {
        const etiqueta = fila.querySelector('strong');
        const detalle = fila.querySelector('dd span')?.textContent;
        const valor = detalle ? etiqueta.textContent + ' · ' + detalle : etiqueta.textContent;
        return { estado: etiqueta.dataset.estado, linea: fila.querySelector('dt').textContent + ': ' + valor };
      }),
    }))
  );
  const enlace = await pagina.locator('a[href^="https://calendar.google.com/calendar/render"]').getAttribute('href');
  const google = new URL(enlace).searchParams.get('details');
  const desplegado = calendario.replace(/\r\n[ \t]/g, '').replace(/\\([\\,;])/g, '$1');
  const eventos = [...desplegado.matchAll(/BEGIN:VEVENT\r\n([\s\S]*?)END:VEVENT/g)].map((evento) => evento[1]);
  assert.equal(jornadas.length, 5);
  assert.equal(eventos.length, jornadas.length);
  for (const [indice, dia] of jornadas.entries()) {
    assert.equal(dia.campos.length, 3);
    const evento = eventos[indice];
    const jornada = pagina.locator('#' + dia.id);
    assert.equal(await pagina.locator('.indice').locator('a[href="#' + dia.id + '"]').count(), 1);
    const individual = await jornada.locator('a[download]').evaluate(async (enlace) => {
      const respuesta = await fetch(enlace.href);
      return (await respuesta.text()).replace(/\r\n[ \t]/g, '').replace(/\\([\\,;])/g, '$1');
    });
    assert.equal(individual.match(/BEGIN:VEVENT/g)?.length, 1);
    assert.ok(individual.includes(evento.match(/^UID:.+$/m)[0]));
    for (const campo of dia.campos) assert.ok(individual.includes(campo.linea));
    assert.ok(evento.includes('SUMMARY:Carnaval de Cajamarca: ' + dia.titulo));
    assert.ok(google.includes(dia.titulo + '\n' + dia.campos.map((campo) => campo.linea).join('\n')));
    for (const campo of dia.campos) {
      assert.ok(['pendiente', 'referencia', 'confirmado'].includes(campo.estado));
      assert.ok(evento.includes(campo.linea), campo.linea);
    }
    if (dia.campos[0].estado !== 'confirmado') assert.match(evento, /DTSTART;VALUE=DATE:\d{8}\r\n/);
  }
}

test('la app conserva su identidad bilingüe y las páginas privadas quedan fuera del sitemap', async () => {
  const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
  const rutas = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url).pathname));
  assert.ok(rutas.has('/guia/') && rutas.has('/en/guide/'));
  for (const ruta of ['/mi-perfil/', '/mi-carnaval/', '/credencial/', '/en/my-profile/', '/en/my-carnival/', '/en/pass/']) {
    assert.ok(!rutas.has(ruta), ruta);
    assert.match(await readFile(join('dist', ruta, 'index.html'), 'utf8'), /noindex/);
  }
  for (const inicio of ['/', '/en/']) {
    const manifiesto = JSON.parse(await readFile(join('dist', inicio, 'manifest.webmanifest'), 'utf8'));
    assert.equal(manifiesto.id, '/');
    assert.equal(manifiesto.start_url, inicio);
    assert.equal(manifiesto.lang, inicio === '/' ? 'es-PE' : 'en');
    for (const atajo of manifiesto.shortcuts) assert.equal(atajo.url.startsWith('/en/'), inicio === '/en/');
  }
});

test('instalación automática, uso sin señal y actualización completa después de un fallo', { timeout: 360_000 }, async (t) => {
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
  assert.ok(guardados.includes('/patrullas-2026/'));
  assert.ok(guardados.includes('/en/patrullas-2026/'));
  for (const dia of ['entrada', 'velorio', 'entierro']) {
    assert.ok(guardados.includes(`/${dia}-2026/`));
    assert.ok(guardados.includes(`/en/${dia}-2026/`));
  }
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
  const sinScripts = await navegador.newContext({ javaScriptEnabled: false });
  try {
    const entrada = await sinScripts.newPage();
    await entrada.goto(origen + '/mi-perfil/');
    await entrada.getByRole('heading', { name: 'Mi perfil' }).waitFor();
    assert.equal(await entrada.locator('#taller-pase').count(), 0);
    await entrada.goto(origen + '/mi-carnaval/');
    await entrada.getByRole('heading', { name: 'Mi credencial 2027' }).waitFor();
    await entrada.locator('#muestra-inicial').waitFor();
    assert.ok(await entrada.locator('#muestra-inicial').evaluate((imagen) => imagen.naturalWidth > 0));
  } finally {
    await sinScripts.close();
  }
  const primeraVista = await navegador.newContext({ serviceWorkers: 'block' });
  try {
    await primeraVista.route('**/*.js', ruta => ruta.abort());
    const pagina = await primeraVista.newPage();
    await pagina.goto(origen + '/mi-perfil/');
    await pagina.evaluate(() => localStorage.setItem('carnavaloco.credenciales.2027.v1', JSON.stringify({
      alias: 'Richard', barrio: 'san-pedro', general: { serie: 'malla', numero: '000123', barrio: '' },
    })));
    for (const [ruta, ancho, enlace] of [
      ['/mi-perfil/', 390, 'Ya estás participando en el Carnaval 2027'],
      ['/en/my-profile/', 1440, 'You’re taking part in Carnival 2027'],
    ]) {
      await pagina.setViewportSize({ width: ancho, height: 900 });
      await pagina.goto(origen + ruta);
      await pagina.getByRole('heading', { name: 'Richard', exact: true }).waitFor({ timeout: 3000 });
      assert.equal(await pagina.locator('#cabecera-perfil').getAttribute('data-color'), 'turquesa');
      assert.equal(await pagina.locator('#imagen-barrio').getAttribute('src'), '/estampas-barrios/san-pedro.webp');
      assert.equal(await pagina.locator('#invitacion-eleccion').isVisible(), false);
      assert.ok(await pagina.getByRole('heading', { name: enlace }).isVisible());
    }
  } finally {
    await primeraVista.close();
  }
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
  await t.test('Perfil, jornada favorita y credenciales', () => comprobarPerfil(pagina, origen));

  await t.test('Recorridos, archivo y mapas de 2026', () => comprobarJornadas(pagina, origen));

  await t.test('Fuentes, barrios y guía del visitante', () => comprobarGuiaBarrios(pagina, origen));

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
  await comprobarAgendaEnCalendarios(pagina, calendario);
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
  await pagina.locator('[data-dia="lunes"]').click();
  await pagina.locator('footer [data-cambiar-idioma]').click();
  await pagina.locator('[data-dia="lunes"][aria-pressed="true"]').waitFor();
  await pagina.locator('[data-todos]').click();
  await pagina.reload();
  assert.equal(await pagina.locator('[data-todos]').getAttribute('aria-pressed'), 'true');

  t.diagnostic('Mapa plano sin red y bloqueo del mapa 3D verificados.');
  await pagina.goto(origen + '/coplas/');
  const coplaConGlosario = pagina.locator('#copla-patrulla-sale');
  await pagina.locator('[data-filtro="invitación"]').click();
  await coplaConGlosario.locator('[data-palabra]').click();
  await pagina.locator('#palabra-patrulla:target').waitFor();
  await pagina.goBack();
  await pagina.locator('#copla-patrulla-sale:target').waitFor();
  assert.equal(await pagina.locator('[data-filtro="invitación"]').getAttribute('aria-pressed'), 'true');
  await pagina.locator('[data-filtro="todas"]').click();
  const coplaCompartida = pagina.locator('#copla-no-te-vayas');
  const enlaceCopla = await coplaCompartida.locator('[data-compartir-copla]').getAttribute('href');
  await pagina.goto(origen + enlaceCopla);
  assert.equal(await coplaCompartida.evaluate((el) => el.matches(':target')), true);
  await pagina.evaluate(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: async (datos) => { window.coplaCompartida = datos; } });
  });
  await coplaCompartida.locator('[data-compartir-copla]').click();
  const contenido = await pagina.evaluate(() => window.coplaCompartida);
  assert.equal(contenido.url, origen + enlaceCopla);
  assert.ok(contenido.text.trim().split('\n').length >= 4);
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
  await pagina.goto(origen + '/habla/?q=yunza&cat=fiesta#titulo-glosario');
  await pagina.locator('footer [data-cambiar-idioma]').click();
  await pagina.locator('[data-categoria="fiesta"][aria-pressed="true"]').waitFor();
  assert.equal(await pagina.locator('[data-glosario-buscar]').inputValue(), 'yunza');
  await pagina.getByRole('button', { name: 'Clear filters' }).click();
  assert.equal(await pagina.locator('[data-glosario-buscar]').inputValue(), '');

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
  await pagina.getByRole('heading', { level: 2, name: 'What to pack' }).waitFor();

  await pagina.goto(origen + '/en/2027/');
  await pagina.getByText('Ready for offline use.', { exact: true }).waitFor();
  const calendarioEn = await pagina.evaluate(async () => (await fetch('/en/carnaval-2027.ics')).text());
  assert.match(calendarioEn, /BEGIN:VCALENDAR/);
  await comprobarAgendaEnCalendarios(pagina, calendarioEn);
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
  const fechasJornadas = await pagina.locator('.archivo-jornadas time').evaluateAll((fechas) => fechas.map((fecha) => fecha.dateTime));
  assert.equal(fechasJornadas.length, 6);
  assert.deepEqual(fechasJornadas, [...fechasJornadas].sort());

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
