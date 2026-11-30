const claveJornada = 'carnavaloco.jornada-favorita.2027';
const cambios = new EventTarget();
let eleccionTemporal: string | undefined;

function leerJornada() {
  if (eleccionTemporal !== undefined) return eleccionTemporal;
  try {
    return localStorage.getItem(claveJornada) ?? '';
  } catch {
    return '';
  }
}

export function guardarJornada(id: string) {
  try {
    if (id) localStorage.setItem(claveJornada, id);
    else localStorage.removeItem(claveJornada);
    eleccionTemporal = undefined;
  } catch {
    eleccionTemporal = id;
  }
  cambios.dispatchEvent(new Event('change'));
  return eleccionTemporal === undefined;
}

export function seguirJornada(actualizar: (id: string) => void) {
  const recuperar = () => actualizar(leerJornada());
  recuperar();
  cambios.addEventListener('change', recuperar);
  window.addEventListener('pageshow', recuperar);
  window.addEventListener('storage', (evento) => {
    if (evento.key !== null && evento.key !== claveJornada) return;
    eleccionTemporal = undefined;
    recuperar();
  });
}
