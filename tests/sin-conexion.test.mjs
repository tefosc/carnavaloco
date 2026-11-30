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
  await pagina.goto(origen);
  await pagina.getByRole('link', {name: /Crear mi perfil/}).click();
  const editorPerfil = pagina.getByRole('dialog');
  await editorPerfil.getByRole('heading', {name: 'Crea tu perfil'}).waitFor();
  const radios = editorPerfil.locator('#lista-estampas input');
  assert.equal(await radios.count(), 26);
  await editorPerfil.getByLabel('Buscar barrio').fill('sebast');
  assert.equal(await editorPerfil.locator('#lista-estampas label:visible').count(), 1);
  await editorPerfil.getByLabel('Buscar barrio').fill('xyz');
  assert.ok(await editorPerfil.getByText('Ningún barrio con ese nombre.').isVisible());
  await editorPerfil.getByLabel('Buscar barrio').fill('');
  for (const opcion of await radios.all()) {
    await opcion.check();
    const id = await opcion.inputValue();
    await editorPerfil.locator('#arte-borrador img[src="/estampas-barrios/' + id + '.webp"]').waitFor();
    await editorPerfil.getByRole('button', { name: 'La historia de esta estampa' }).click();
    const historia = pagina.locator('#historia-estampa');
    assert.ok(await historia.isVisible());
    assert.equal(await historia.locator('h2').textContent(), await pagina.locator('#barrio-borrador').textContent());
    assert.ok(await historia.locator('.historia-estampa__paleta + p').textContent());
    assert.ok((await historia.getByRole('link', { name: 'Ver fuentes' }).getAttribute('href')).endsWith('#estampa-' + id));
    await pagina.keyboard.press('Escape');
    assert.equal(await historia.isVisible(), false);
    assert.ok(await editorPerfil.isVisible());
  }
  await editorPerfil.getByLabel('Tu nombre o alias').fill('Borrador');
  await pagina.keyboard.press('Escape');
  assert.equal(await pagina.locator('#alias-perfil').innerText(), 'Mi perfil carnavalero');
  await pagina.getByRole('heading', {name: 'Sé parte del Carnaval 2027'}).waitFor();
  assert.equal(await pagina.locator('.pieza-pendiente:visible').count(), 2);
  await pagina.getByRole('button', {name: 'En otro momento'}).click();
  const postal = pagina.locator('#postal-carnaval');
  assert.ok(await postal.isVisible());
  // El clon ilustrado también se imprime en las credenciales: tiene que salir del precache.
  assert.equal(await postal.locator('img').evaluate(async (imagen) => { await imagen.decode(); return imagen.naturalWidth; }), 360);
  assert.equal(await pagina.locator('#referencia-barrio').isVisible(), false);
  await pagina.getByRole('heading', {name: 'Mis credenciales'}).waitFor();
  assert.equal(await pagina.evaluate(() => localStorage.getItem('carnavaloco.credenciales.2027.v1')), null);
  await pagina.reload();
  await pagina.getByRole('heading', {name: 'Mis credenciales'}).waitFor();
  await pagina.getByRole('button', {name: 'Elegir mi barrio'}).click();
  await pagina.getByLabel('Tu nombre o alias').fill('Richard');
  await editorPerfil.getByRole('radio', {name: 'Elegir barrio más adelante'}).check();
  await editorPerfil.getByRole('button', {name: 'Crear mi perfil'}).click();
  await pagina.goto(origen);
  await pagina.getByRole('link', {name: /Abrir mi perfil/}).click();
  await pagina.getByRole('heading', {name: 'Richard', exact: true}).waitFor();
  assert.equal(await editorPerfil.isVisible(), false);
  assert.ok(await postal.isVisible());
  await postal.click();
  assert.ok(new URL(pagina.url()).pathname.replace(/\/$/, '') === '/2027');
  await pagina.goBack();
  await pagina.getByRole('button', {name: 'Elegir mi barrio'}).click();
  await editorPerfil.getByRole('radio', {name: 'San Pedro', exact: true}).check();
  assert.equal(await pagina.locator('#barrio-borrador').textContent(), 'San Pedro');
  await editorPerfil.getByRole('radio', {name: 'San Sebastián', exact: true}).check();
  await pagina.getByRole('button', {name: 'Guardar cambios'}).click();
  assert.equal(await postal.isVisible(), false);
  assert.ok(await pagina.locator('#referencia-barrio').isVisible());
  await pagina.getByText('Tus ediciones aparecerán al crear una credencial.').waitFor();
  const fechaIngreso = await pagina.locator('#fecha-perfil').getAttribute('datetime');
  assert.ok(fechaIngreso);
  await pagina.reload();
  await pagina.getByRole('link', {name: 'Crear mi primera credencial'}).click();
  await pagina.waitForFunction(() => document.getElementById('guardar-pase')?.disabled === false);
  assert.equal(await pagina.getByLabel('Nombre en tu credencial').inputValue(), 'Richard');
  const estilos = pagina.getByRole('radio');
  assert.equal(await estilos.count(), 12);
  const impresiones = new Set();
  for (const estilo of await estilos.all()) {
    await estilo.check();
    impresiones.add(await pagina.locator('#prueba-pase').evaluate((canvas) => canvas.toDataURL()));
  }
  assert.equal(impresiones.size, 12);
  await pagina.getByRole('radio', { name: 'Aguacero' }).check();
  await pagina.getByRole('button', { name: 'Crear mi credencial 2027' }).click();
  await pagina.getByRole('heading', { name: 'Richard', exact: true }).waitFor();
  await pagina.getByRole('heading', {name: 'Ya estás participando en el Carnaval 2027'}).waitFor();
  assert.equal(await pagina.locator('.pieza-pendiente:visible').count(), 1);
  await pagina.getByRole('link', { name: 'Crear mi credencial de barrio' }).click();
  await pagina.getByRole('heading', {name: 'Mi barrio', exact: true}).waitFor();
  assert.equal(await pagina.getByLabel('Elige tu barrio').inputValue(), 'san-sebastian');
  assert.equal(await pagina.getByRole('radio').count(), 3);
  await pagina.waitForFunction(() => document.getElementById('muestra-malla').src.startsWith('data:image/'));
  await pagina.locator('#muestra-malla').evaluate(imagen => imagen.decode());
  await pagina.getByRole('radio', { name: /Medallón/ }).check();
  await pagina.getByRole('button', { name: 'Guardar mi credencial de barrio' }).click();
  await pagina.getByText('2 credenciales', { exact: true }).waitFor();
  await pagina.reload();
  await pagina.getByText('Todavía no tienes compras.').waitFor();
  await pagina.getByRole('button', { name: 'Editar perfil' }).click();
  await editorPerfil.getByRole('radio', {name: 'San Pedro', exact: true}).check();
  await pagina.getByRole('button', { name: 'Guardar cambios' }).click();
  assert.equal(await pagina.locator('#cabecera-perfil').getAttribute('data-color'), 'turquesa');
  assert.equal(await pagina.locator('#fecha-perfil').getAttribute('datetime'), fechaIngreso);
  const piezaBarrio = pagina.locator('[data-pieza="barrio"]');
  const urlMuestra = await piezaBarrio.getByRole('link', { name: 'Ver QR' }).getAttribute('href');
  await piezaBarrio.getByRole('link', { name: 'Ver QR' }).click();
  await pagina.getByText('Firma verificada', { exact: true }).waitFor();
  assert.equal(new URL(urlMuestra).pathname, '/credencial/');
  assert.equal(await pagina.locator('#taller-pase').count(), 0);
  assert.equal(await pagina.locator('#titular-publico').textContent(), 'Richard');
  const volverAlPerfil = pagina.getByRole('link', { name: 'Volver a mi perfil' });
  await volverAlPerfil.click();
  await pagina.getByText('2 credenciales', { exact: true }).waitFor();
  await piezaBarrio.getByRole('link', { name: 'Ver QR' }).click();
  await volverAlPerfil.waitFor();
  const compartida = await pagina.context().newPage();
  await compartida.goto(urlMuestra);
  await compartida.getByText('Firma verificada', { exact: true }).waitFor();
  assert.equal(await compartida.locator('#regreso-al-perfil').isVisible(), false);
  await compartida.close();
  const alterada = new URL(urlMuestra);
  const datosAlterados = new URLSearchParams(alterada.hash.slice(1));
  datosAlterados.set('a', 'Otro nombre');
  alterada.hash = datosAlterados.toString();
  await pagina.goto(alterada.href);
  await pagina.locator('#ficha-invalida').waitFor();
  assert.equal(await pagina.locator('#qr-publico').isVisible(), false);
  await pagina.goto(origen + '/mi-carnaval/#p=123456&a=Ana&s=malla&b=');
  await pagina.getByText('Credencial sin firma', { exact: true }).waitFor();
  assert.equal(new URL(pagina.url()).pathname, '/credencial/');
  await pagina.goto(origen + '/en/my-carnival/');
  await pagina.getByText('2 passes', { exact: true }).waitFor();
  await pagina.getByRole('link', { name: 'Edit my pass' }).click();
  await pagina.getByRole('radio', { name: /Medallion/ }).check();
  await pagina.getByRole('button', { name: 'Save changes' }).click();
  await pagina.getByText('2 passes', { exact: true }).waitFor();
  await pagina.evaluate(() => localStorage.removeItem('carnavaloco.credenciales.2027.v1'));
  await pagina.goto(urlMuestra);
  await pagina.getByText('Richard', { exact: true }).waitFor();
  assert.equal(await volverAlPerfil.isVisible(), false);
  await pagina.goto(origen + '/mi-perfil/');
  await pagina.getByRole('button', {name: 'Elegir mi barrio'}).waitFor();
  await pagina.goto(origen + '/?fecha=2027-02-05');
  const carnaval = pagina.locator('[data-evento="carnaval"]');
  await carnaval.getByRole('timer').getByText('día', { exact: true }).waitFor();
  assert.equal(await carnaval.locator('[data-unidad="dias"]').textContent(), '1');
  await pagina.getByRole('link', { name: 'Así fue el Bando 2026' }).click();
  await pagina.getByRole('heading', { level: 1, name: 'Gran Bando 2026' }).waitFor();
  assert.equal(await pagina.locator('.portada time').getAttribute('datetime'), '2026-01-24');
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
  assert.ok(ilustracion.y + ilustracion.height <= ficha.y);
  const abrirEstampa = pagina.getByRole('link', { name: 'Ampliar ilustración de Casona Espinach' });
  await abrirEstampa.click();
  const detalleEstampa = pagina.getByRole('dialog', { name: 'Casona Espinach' });
  await detalleEstampa.locator('img').evaluate((imagen) => imagen.decode());
  await detalleEstampa.getByRole('button', { name: 'Cerrar' }).click();
  assert.equal(await abrirEstampa.evaluate((enlace) => enlace === document.activeElement), true);
  assert.equal(await pagina.locator('#paradas .parada__detalle:visible').count(), 4);
  assert.equal(await pagina.locator('#paradas details').count(), 0);
  await recorrido.getByRole('link', { name: 'Casona Espinach' }).focus();
  await pagina.keyboard.press('Enter');
  await pagina.locator('#espinach:target h3').waitFor();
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
  assert.equal(await pagina.locator('#paradas .parada__detalle:visible').count(), 4);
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
  await pagina.getByRole('link', { name: 'Cómo se vivió', exact: true }).click();
  assert.equal(new URL(pagina.url()).hash, '#historia-jornada');
  await pagina.getByRole('heading', { name: 'El desfile que duró toda la tarde' }).waitFor();
  const corso = pagina.getByRole('figure', { name: 'Recorrido del Corso' });
  const planoCorso = corso.locator('[data-corso-plano]');
  await corso.getByRole('status').getByText('El mapa 3D necesita internet. Aquí tienes el mapa plano.').waitFor();
  await planoCorso.waitFor();
  await corso.locator('[data-corso-3d]').waitFor({ state: 'hidden' });
  assert.equal(await corso.getByRole('list', { name: 'Los cinco sectores' }).getByRole('listitem').count(), 5);
  const lugaresCorso = pagina.getByRole('region', { name: 'Dónde ver el Corso' }).getByRole('listitem');
  assert.deepEqual(await lugaresCorso.evaluateAll((lugares) => lugares.map((lugar) => lugar.value)), [1, 2, 3, 4, 5]);
  assert.equal(await lugaresCorso.locator('p:visible').count(), 10);
  assert.equal(await lugaresCorso.locator('details').count(), 0);
  assert.equal(await planoCorso.locator('[data-abrir-parada]').count(), 5);
  assert.equal(await pagina.evaluate(() => document.documentElement.scrollWidth), 390);
  await planoCorso.getByRole('link', { name: 'Qhapaq Ñan' }).click();
  await pagina.locator('#qhapaq-nan:target h3').waitFor();
  await corso.locator('[data-sector-activo="2"] a[aria-current="location"]').waitFor();
  await planoCorso.locator('a[href="#la-cantuta"]').focus();
  await pagina.keyboard.press('Enter');
  await pagina.locator('#la-cantuta:target h3').waitFor();
  assert.equal(await lugaresCorso.locator('p:visible').count(), 10);
  await corso.locator('[data-sector-activo="4"] a[href="#la-cantuta"][aria-current="location"]').waitFor();
  await planoCorso.getByRole('link', { name: 'Jr. El Inca' }).click();
  await pagina.locator('#jiron-el-inca:target h3').waitFor();
  await corso.locator('svg [data-sector="3"][data-activo]').waitFor();
  await planoCorso.getByRole('link', { name: 'Av. Atahualpa' }).click();
  await pagina.locator('#atahualpa:target h3').waitFor();
  await corso.locator('svg [data-sector="5"][data-activo]').waitFor();
  await pagina.getByRole('link', { name: 'Fuentes del Corso 2026' }).click();
  await pagina.getByRole('heading', { level: 2, name: 'Fuentes del Corso 2026' }).waitFor();
  await pagina.goto(origen + '/en/corso-2026/');
  await pagina.getByRole('heading', { name: 'Where to watch the parade' }).waitFor();
  await pagina.getByRole('link', { name: 'Turn onto La Cantuta' }).click();
  await pagina.locator('#la-cantuta:target h3').waitFor();
  await pagina.goto(origen + '/');
  await pagina.getByRole('link', { name: 'Así fue el concurso de 2026' }).click();
  await pagina.getByRole('heading', { level: 1, name: 'Patrullas y Comparsas 2026' }).waitFor();
  await pagina.getByRole('heading', { name: 'Los barrios toman la calle' }).waitFor();
  const patrullas = pagina.getByRole('figure', { name: 'Recorrido del domingo' });
  assert.equal(await pagina.locator('#donde-ver [data-parada] p:visible').count(), 8);
  assert.equal(await pagina.locator('#donde-ver details').count(), 0);
  await patrullas.locator('[data-patrullas-plano]').waitFor();
  await patrullas.locator('[data-patrullas-3d]').waitFor({ state: 'hidden' });
  assert.equal(await patrullas.locator('[data-patrullas-plano] [data-abrir-parada]').count(), 4);
  assert.equal(await patrullas.getByRole('list', { name: 'Los cuatro tramos' }).getByRole('listitem').count(), 4);
  await patrullas.getByRole('link', { name: 'Plaza de Armas, por Dos de Mayo' }).click();
  await pagina.locator('#plaza-de-armas:target h3').waitFor();
  await patrullas.locator('svg [data-sector="3"][data-activo]').waitFor();
  await pagina.getByRole('link', { name: 'Fuentes de Patrullas y Comparsas 2026' }).click();
  await pagina.getByRole('heading', { level: 2, name: 'Fuentes de Patrullas y Comparsas 2026' }).waitFor();
  await pagina.goto(origen + '/en/patrullas-2026/');
  await pagina.getByRole('heading', { name: 'Where to watch the contest' }).waitFor();
  for (const [dia, titulo, lectura, nombre, cantidad, aproximados] of [
    ['entrada', 'Recorrido de la Entrada', 'Qué llevar a la Entrada', 'Santa Elena', 3, 3],
    ['velorio', 'Cómo llegar al Velorio', 'Quiénes ganaron en 2026', 'Complejo Qhapaq Ñan', 1, 0],
    ['entierro', 'Recorrido del Entierro', 'El último adiós', 'Los Baños del Inca', 5, 1],
  ]) {
    await pagina.goto(origen + '/');
    await pagina.locator(`[data-banderolas] a[href="/${dia}-2026/"]`).click();
    await pagina.getByRole('heading', { name: lectura }).waitFor();
    await pagina.locator('a[href="#mapa-jornada"]').click();
    assert.equal(new URL(pagina.url()).hash, '#mapa-jornada');
    const mapaJornada = pagina.getByRole('figure', { name: titulo });
    const planoJornada = mapaJornada.locator(`[data-${dia}-plano]`);
    await planoJornada.waitFor();
    await mapaJornada.locator(`[data-${dia}-3d]`).waitFor({ state: 'hidden' });
    assert.equal(await mapaJornada.locator('.plano [data-abrir-parada]').count(), cantidad);
    assert.equal(await mapaJornada.locator('svg polyline[data-sector]').count(), cantidad);
    assert.equal(await mapaJornada.locator('svg polyline[data-aproximado]').count(), aproximados);
    if (dia !== 'velorio') {
      const puntos = pagina.getByRole('region', { name: 'Puntos del recorrido' });
      assert.equal(await puntos.locator('li p:visible').count(), cantidad);
      assert.equal(await puntos.locator('details').count(), 0);
    }
    if (dia === 'entrada') {
      const { features } = JSON.parse(await mapaJornada.getAttribute('data-geojson'));
      const ultimoTramo = features.find(({ properties }) => properties.sector === 3);
      const llegada = features.find(({ properties }) => properties.extremo === 'fin');
      assert.deepEqual(ultimoTramo.geometry.coordinates.at(-1), [-78.4981, -7.16348]);
      assert.deepEqual(llegada.geometry.coordinates, ultimoTramo.geometry.coordinates.at(-1));
      await mapaJornada.getByRole('link', { name: 'Av. La Cantuta hasta la entrada a la explanada' }).click();
      await pagina.locator('#qhapaq-nan:target p').waitFor();
    }
    const marcador = planoJornada.getByRole('link', { name: nombre, exact: true });
    await marcador.click();
    await pagina.locator('[data-parada]:target').getByRole('heading', { name: nombre }).waitFor();
    if (dia === 'velorio') {
      const sede = pagina.getByRole('region', { name: nombre });
      await sede.getByText('Av. Pachacútec y Alameda de los Incas').waitFor();
      assert.deepEqual(await sede.locator('time').allTextContents(), ['7 p. m.', '9 p. m.']);
    }
    await marcador.and(mapaJornada.locator('[aria-current="location"]')).waitFor();
    await pagina.getByRole('link', { name: 'Fuentes de esta jornada' }).click();
    await pagina.locator(`#${dia}-2026 .referencias a`).first().waitFor();
  }
  await pagina.goto(origen + '/bando-2026/');
  const jornadas = pagina.getByRole('navigation', { name: 'Jornadas del Carnaval 2026' });
  for (const siguiente of ['entrada', 'patrullas', 'corso', 'velorio', 'entierro']) {
    await jornadas.locator('a[rel="next"]').click();
    assert.equal(pagina.url(), `${origen}/${siguiente}-2026/`);
  }
  assert.equal(await jornadas.locator('a[rel="next"]').count(), 0);
  await jornadas.locator('a[rel="prev"]').click();
  assert.equal(pagina.url(), origen + '/velorio-2026/');
  await pagina.goto(origen + '/en/entrada-2026/');
  await pagina.getByRole('navigation', { name: 'Carnival 2026 events' }).getByRole('link', { name: /Next event/ }).click();
  assert.equal(pagina.url(), origen + '/en/patrullas-2026/');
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
  const consulta = pagina.locator('#preparar-viaje');
  const vuelo = consulta.locator('[data-pieza="vuelo"]');
  await vuelo.getByText('Poco más de', { exact: true }).waitFor();
  assert.equal(await vuelo.locator('.medida strong').innerText(), '1 hora');
  assert.deepEqual(await vuelo.locator('figcaption small').allTextContents(), ['LIM', 'CJA']);
  assert.ok(await vuelo.getByText('Nota del MTC', { exact: true }).isVisible());
  assert.match(await vuelo.getByRole('link', { name: 'MTC' }).getAttribute('href'), /gob\.pe\/institucion\/mtc/);
  assert.equal(await consulta.locator('.tema:visible').count(), 6);
  assert.equal(await consulta.locator('.guia__dato:visible .consejo:visible').count(), 25);
  assert.equal(await consulta.locator('details, [hidden]').count(), 0);
  for (const ilustracion of await consulta.locator('.guia__dato header img').all()) {
    assert.ok(await ilustracion.evaluate((imagen) => imagen.complete && imagen.naturalWidth > 0));
  }
  await pagina.getByRole('link', { name: 'Emergencias', exact: true }).click();
  await pagina.locator('#emergencias .guia__verificar').first().waitFor();
  await pagina.reload();
  await pagina.locator('#emergencias .guia__fuente a').first().waitFor();
  await consulta.getByRole('link', { name: 'Qué llevar' }).focus();
  await pagina.keyboard.press('Enter');
  await pagina.locator('#llevar .guia__dato:visible').first().waitFor();
  await pagina.locator('footer [data-cambiar-idioma]').click();
  await pagina.locator('#llevar .guia__dato:visible').first().waitFor();
  assert.equal(new URL(pagina.url()).pathname, '/en/guide/');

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
