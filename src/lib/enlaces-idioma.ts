export function actualizarEnlacesIdioma() {
  const consulta = new URLSearchParams(location.search);
  for (const enlace of document.querySelectorAll<HTMLAnchorElement>('[data-idioma-equivalente]')) {
    const destino = new URL(enlace.pathname, location.origin);
    for (const clave of ['dia', 'fecha', 'diseno', 'q', 'cat', 'tema']) {
      const valor = consulta.get(clave);
      if (valor) destino.searchParams.set(clave, valor);
    }
    destino.hash = location.hash;
    enlace.href = destino.href;
  }
}
