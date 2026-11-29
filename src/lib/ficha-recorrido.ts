import { idiomaEnNavegador, t } from '../i18n';
import type { BucleMapa3D, ColeccionMapa3D, Mapa3D } from './mapa3d';

interface OpcionesFicha {
  bucle?: BucleMapa3D;
  destacarSectores?: boolean;
  inclinacion?: number;
}

function abrirParada(hash: string) {
  const parada = document.getElementById(hash.slice(1));
  const detalle = parada?.querySelector<HTMLDetailsElement>(':scope > [data-detalle-parada]');
  if (detalle) detalle.open = true;
}

export function iniciarFichaRecorrido(nombre: string, { bucle, destacarSectores, inclinacion = 49 }: OpcionesFicha = {}) {
  const recorrido = document.querySelector<HTMLElement>(`[data-recorrido-${nombre}]`);
  if (!recorrido) return;

  const elemento = (parte: string) => recorrido.querySelector<HTMLElement>(`[data-${nombre}-${parte}]`)!;
  const visor = elemento('visor');
  const plano = elemento('plano');
  const contenedor = elemento('3d');
  const estado = elemento('estado');
  const creditos = elemento('creditos-3d');
  const idioma = idiomaEnNavegador();
  const textos = t(idioma).mapa;
  const idRuta = recorrido.dataset.ruta!;
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  const selectorMarcadores = '[data-abrir-parada], .marca3d--enlace';
  let mapa: Mapa3D | undefined;
  let detener: (() => void) | undefined;
  let aLaVista = !('IntersectionObserver' in window);
  let cargando = false;
  let fallo = false;

  function destacarParada() {
    const abierta = document.querySelector<HTMLElement>('[data-detalle-parada][open]')?.parentElement;
    recorrido.querySelectorAll<HTMLAnchorElement>(selectorMarcadores).forEach((marca) => {
      if (abierta && marca.hash === '#' + abierta.id) marca.setAttribute('aria-current', 'location');
      else marca.removeAttribute('aria-current');
    });
    if (destacarSectores) {
      const sector = abierta?.dataset.sector;
      if (sector) plano.dataset.sectorActivo = sector;
      else delete plano.dataset.sectorActivo;
      plano.querySelectorAll<SVGElement>('[data-sector]').forEach((tramo) => {
        tramo.toggleAttribute('data-activo', tramo.dataset.sector === sector);
      });
      mapa?.destacarSector(sector ? Number(sector) : null);
    }
  }

  function actualizarAnimacion() {
    const reproducir = aLaVista && !document.hidden && !reducir.matches;
    plano.toggleAttribute('data-animando', reproducir && visor.dataset.modo === 'plano');
    if (reproducir && mapa) {
      detener ??= mapa.repetir(idRuta);
    } else {
      detener?.();
      detener = undefined;
    }
  }

  function mostrarPlano() {
    mapa?.cerrar();
    mapa = undefined;
    detener = undefined;
    contenedor.replaceChildren();
    contenedor.hidden = true;
    contenedor.inert = true;
    delete contenedor.dataset.cargando;
    visor.dataset.modo = 'plano';
    creditos.hidden = true;
    actualizarAnimacion();
  }

  async function cargarMapa() {
    if (!aLaVista || document.hidden || !navigator.onLine || mapa || cargando || fallo) return;
    cargando = true;
    try {
      const { abrirMapa3D } = await import('./mapa3d');
      if (!navigator.onLine) return;
      const rutas: ColeccionMapa3D = JSON.parse(recorrido.dataset.geojson!);
      contenedor.dataset.cargando = '';
      contenedor.hidden = false;
      mapa = await abrirMapa3D(contenedor, rutas, false, idioma, {
        controles: false,
        bucle,
        encuadre: { padding: contenedor.clientWidth < 400 ? 22 : 40, pitch: inclinacion, bearing: -16 },
      });
      if (!navigator.onLine) {
        mostrarPlano();
        return;
      }
      delete contenedor.dataset.cargando;
      contenedor.inert = false;
      visor.dataset.modo = '3d';
      creditos.hidden = false;
      estado.textContent = '';
      destacarParada();
      actualizarAnimacion();
    } catch {
      fallo = navigator.onLine;
      mostrarPlano();
      estado.textContent = fallo ? textos.error3d : textos.necesitaInternet;
    } finally {
      cargando = false;
    }
  }

  function actualizarMapa() {
    actualizarAnimacion();
    void cargarMapa();
  }

  abrirParada(window.location.hash);
  if (window.location.hash && window.scrollY === 0) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }
  window.addEventListener('hashchange', () => abrirParada(window.location.hash));
  document.querySelectorAll('[data-detalle-parada]').forEach((detalle) => detalle.addEventListener('toggle', destacarParada));
  recorrido.addEventListener('click', (evento) => {
    if (!(evento.target instanceof Element)) return;
    const enlace = evento.target.closest<HTMLAnchorElement>(selectorMarcadores);
    if (enlace) abrirParada(enlace.hash);
  });
  destacarParada();

  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(([entrada]) => {
      aLaVista = entrada.intersectionRatio >= 0.15;
      actualizarMapa();
    }, { threshold: 0.15 });
    observador.observe(visor);
  }

  reducir.addEventListener('change', actualizarAnimacion);
  document.addEventListener('visibilitychange', actualizarMapa);
  window.addEventListener('online', () => {
    fallo = false;
    estado.textContent = '';
    actualizarMapa();
  });
  window.addEventListener('offline', () => {
    if (mapa || !cargando) mostrarPlano();
    else {
      visor.dataset.modo = 'plano';
      actualizarAnimacion();
    }
    estado.textContent = textos.necesitaInternet;
  });
  if (!navigator.onLine) {
    mostrarPlano();
    estado.textContent = textos.necesitaInternet;
  }
  actualizarMapa();
}
