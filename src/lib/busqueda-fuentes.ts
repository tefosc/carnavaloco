import { normalizarBusqueda } from './busqueda';

export function iniciarBusquedaFuentes() {
  const formulario = document.querySelector<HTMLFormElement>('[data-busqueda-fuentes]')!;
  const campo = formulario.querySelector('input')!;
  const limpiar = formulario.querySelector('button')!;
  const estado = formulario.querySelector('output')!;
  const archivo = document.querySelector<HTMLElement>('.archivo')!;
  const en = document.documentElement.lang.startsWith('en');
  const gruposAbiertos = new Set<HTMLDetailsElement>();
  const secciones = Array.from(archivo.querySelectorAll('section'), (seccion) => {
    const titulo = seccion.querySelector('h2')!.textContent;
    const indice = archivo.querySelector<HTMLAnchorElement>(`.indice a[href="#${seccion.id}"]`)!.parentElement!;
    const filas = Array.from(seccion.querySelectorAll<HTMLLIElement>('.referencias li'), (fila) => {
      const grupo = fila.closest('details')?.querySelector('summary')?.textContent ?? '';
      const texto = normalizarBusqueda([titulo, seccion.id, grupo, fila.dataset.temas, fila.textContent].join(' '));
      return { fila, texto };
    });
    return { seccion, indice, filas };
  });

  function filtrar() {
    const consulta = normalizarBusqueda(campo.value);
    const palabras = consulta.split(' ');
    const buscando = Boolean(consulta);
    if (buscando && !archivo.hasAttribute('data-filtrado')) {
      gruposAbiertos.clear();
      archivo.querySelectorAll<HTMLDetailsElement>('details[open]').forEach((grupo) => gruposAbiertos.add(grupo));
    }
    let total = 0;
    for (const { seccion, indice, filas } of secciones) {
      let visibles = 0;
      for (const { fila, texto } of filas) {
        fila.hidden = !palabras.every((palabra) => texto.includes(palabra));
        if (!fila.hidden) visibles++;
      }
      for (const grupo of seccion.querySelectorAll('details')) {
        grupo.hidden = buscando && !grupo.querySelector('li:not([hidden])');
        if (buscando) grupo.open = !grupo.hidden;
        else if (archivo.hasAttribute('data-filtrado')) grupo.open = gruposAbiertos.has(grupo);
      }
      seccion.hidden = buscando && visibles === 0;
      indice.hidden = seccion.hidden;
      total += visibles;
    }
    archivo.toggleAttribute('data-filtrado', buscando);
    limpiar.hidden = !campo.value;
    if (!buscando) estado.value = '';
    else if (total === 0) estado.value = en ? 'No matches. Try another name or year.' : 'Sin coincidencias. Prueba con otro nombre o año.';
    else estado.value = en
      ? `${total} ${total === 1 ? 'match' : 'matches'}`
      : `${total} ${total === 1 ? 'coincidencia' : 'coincidencias'}`;
  }

  function guardarConsulta() {
    const url = new URL(location.href);
    const consulta = campo.value.trim();
    if (consulta) url.searchParams.set('q', consulta);
    else url.searchParams.delete('q');
    url.hash = '';
    history.replaceState(history.state, '', url);
    filtrar();
  }

  function leerUbicacion() {
    campo.value = new URLSearchParams(location.search).get('q') ?? '';
    filtrar();
    const destino = document.getElementById(location.hash.slice(1));
    if (!destino || !archivo.contains(destino)) return;
    if (destino.closest('[hidden]')) {
      campo.value = '';
      const url = new URL(location.href);
      url.searchParams.delete('q');
      history.replaceState(history.state, '', url);
      filtrar();
    }
    const grupo = destino.closest('details');
    if (grupo) grupo.open = true;
    destino.scrollIntoView();
  }

  formulario.hidden = false;
  campo.addEventListener('input', guardarConsulta);
  limpiar.addEventListener('click', () => {
    campo.value = '';
    guardarConsulta();
    campo.focus();
  });
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    archivo.querySelector<HTMLElement>('section:not([hidden]) .referencias li:not([hidden]) a')?.focus();
  });
  addEventListener('popstate', leerUbicacion);
  addEventListener('hashchange', leerUbicacion);
  leerUbicacion();
}
