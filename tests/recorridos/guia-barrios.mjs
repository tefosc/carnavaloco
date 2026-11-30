import { strict as assert } from 'node:assert';

export async function comprobarGuiaBarrios(pagina, origen) {
  await pagina.goto(origen + '/barrios/san-sebastian?fecha=2027-07-14');
  await pagina.getByRole('heading', { level: 1, name: /San Sebasti/i }).waitFor();
  await pagina.locator('a[href^="https://wa.me/"]:visible').first().click();
  assert.match(await pagina.locator('[data-sin-red]').textContent(), /Borrador guardado/);

  await pagina.goto(origen + '/barrios/#titulo-pared');
  const buscadorBarrio = pagina.locator('[data-buscador]');
  await buscadorBarrio.fill('  sebastian  ');
  assert.equal(await pagina.locator('[data-buscar]:visible').count(), 1);
  await buscadorBarrio.press('Enter');
  assert.equal(await pagina.locator('#titulo-directorio').evaluate((titulo) => titulo === document.activeElement), true);
  await pagina.locator('[data-buscar]:visible a').click();
  await pagina.getByRole('link', { name: 'Qué hacer en el Carnaval', exact: true }).click();
  const planes = pagina.locator('#que-hacer');
  assert.equal(await planes.getByRole('link').count(), 5);
  await planes.getByRole('link', { name: /Gran Corso/ }).click();
  await pagina.locator('#jornada-lunes:target').waitFor();
  await pagina.goto(origen + '/barrios/');
  await buscadorBarrio.fill('manantial');
  assert.equal(await pagina.locator('[data-buscar]:visible').count(), 1);
  await buscadorBarrio.fill('sector 1');
  assert.equal(await pagina.locator('[data-buscar]:visible').count(), 1);
  await pagina.reload();
  assert.equal(await buscadorBarrio.inputValue(), 'sector 1');
  await pagina.locator('footer [data-cambiar-idioma]').click();
  await pagina.waitForURL((url) => url.pathname === '/en/neighborhoods/' && url.searchParams.get('q') === 'sector 1');
  await pagina.getByRole('button', { name: 'Clear search' }).waitFor();
  assert.equal(await buscadorBarrio.inputValue(), 'sector 1');
  await pagina.getByRole('button', { name: 'Clear search' }).click();
  assert.ok(await pagina.locator('[data-buscar]:visible').count() > 1);
  assert.equal(new URL(pagina.url()).searchParams.has('q'), false);

  for (const ruta of ['/fuentes/', '/en/sources/']) {
    await pagina.goto(origen + ruta);
    const consulta = pagina.locator('#consulta-fuentes');
    await consulta.fill('sebastian');
    await pagina.locator('#estampa-san-sebastian:visible').waitFor();
    await consulta.fill('xyzxyz');
    await pagina.locator('[data-busqueda-fuentes] output').getByText(/Sin coincidencias|No matches/).waitFor();
    await consulta.fill('2025');
    await pagina.locator('#edicion-2025[open]').waitFor();
    await pagina.locator('[data-busqueda-fuentes] [data-limpiar]').click();
    assert.equal(await consulta.inputValue(), '');
  }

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
  await pagina.locator('#emergencias a[href="tel:105"]').first().waitFor();
  await pagina.reload();
  await pagina.locator('#emergencias .guia__fuente a').first().waitFor();
  await consulta.getByRole('link', { name: 'Qué llevar' }).focus();
  await pagina.keyboard.press('Enter');
  await pagina.locator('#llevar .guia__dato:visible').first().waitFor();
  await pagina.locator('footer [data-cambiar-idioma]').click();
  await pagina.locator('#llevar .guia__dato:visible').first().waitFor();
  assert.equal(new URL(pagina.url()).pathname, '/en/guide/');
}
