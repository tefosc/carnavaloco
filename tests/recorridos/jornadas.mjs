import { strict as assert } from 'node:assert';

export async function comprobarJornadas(pagina, origen) {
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
}
