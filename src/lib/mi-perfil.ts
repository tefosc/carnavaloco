import { normalizarBusqueda } from './busqueda';
import { catalogo } from '../data/series-credencial';
import type { BarrioImpreso } from './arte-credencial';
import {
  aliasValido,
  cargarPerfil,
  clavePerfil,
  enlacePublico,
  type Perfil,
} from './credenciales-locales';
import { imagenDeBarrio } from '../data/estampas-barrios';
import { sellarCredencial } from './firma-credencial';

interface BarrioPerfil extends BarrioImpreso {
  color: string;
  apodo?: string;
  estampa: string;
}

function iniciarPerfil() {
  const raiz = document.querySelector<HTMLElement>('[data-mi-perfil]');
  if (!raiz) return;
  const porId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const en = document.documentElement.lang.startsWith('en');
  const t = (es: string, ingles: string) => (en ? ingles : es);
  const directorio: BarrioPerfil[] = JSON.parse(raiz.dataset.barrios!);
  const porBarrio = new Map(directorio.map((b) => [b.id, b]));
  const ids = new Set(porBarrio.keys());
  const formulario = porId<HTMLFormElement>('datos-perfil');
  const nombre = porId<HTMLInputElement>('nombre-perfil');
  const editor = porId<HTMLDialogElement>('editor-perfil');
  const opcionesBarrio = formulario.querySelectorAll<HTMLInputElement>('input[name=barrio]');
  const buscarBarrio = porId<HTMLInputElement>('buscar-barrio');
  const aviso = porId('aviso-pases');
  const cabecera = porId('cabecera-perfil');
  let perfil: Perfil | undefined;
  let mascara: HTMLImageElement | undefined;
  type Impresion = typeof import('./arte-credencial');
  let impresion: Impresion | undefined;
  const impresionLista = new Promise<Impresion>((resolver) => {
    document.addEventListener('perfil:impresion', (evento) => {
      resolver((evento as CustomEvent<Impresion>).detail);
    }, { once: true });
  });

  const claveAplazado = 'carnavaloco.barrio.aplazado';
  let aplazado = false;
  let destinoTrasGuardar: string | undefined;
  const historia = porId('historia-estampa');
  const leerBorrador = editor.querySelector<HTMLButtonElement>('.leer-borrador')!;
  let arteSolicitado = '';
  const versionesPieza = new WeakMap<HTMLElement, symbol>();

  try {
    aplazado = sessionStorage.getItem(claveAplazado) === '1';
  } catch {}

  function recordarAplazamiento(valor: boolean) {
    aplazado = valor;
    try {
      if (valor) sessionStorage.setItem(claveAplazado, '1');
      else sessionStorage.removeItem(claveAplazado);
    } catch {}
  }

  function identificar(id: string) {
    const elegido = porBarrio.get(id);
    const muestra = porId('referencia-barrio');
    cabecera.dataset.color = elegido?.color ?? 'carnaval';
    muestra.hidden = !elegido;
    porId('postal-carnaval').hidden = Boolean(elegido);
    if (historia.matches(':popover-open')) historia.hidePopover();
    if (!elegido) return;
    if (!editor.open) historia.dataset.barrio = id;
    porId('nombre-muestra').textContent = elegido.nombre;
    const imagen = porId<HTMLImageElement>('imagen-barrio');
    imagen.src = imagenDeBarrio(id);
    imagen.alt = elegido.estampa;
    const lema = porId('lema-perfil');
    lema.lang = elegido.lema || elegido.apodo ? 'es' : document.documentElement.lang;
    lema.textContent = elegido.lema || elegido.apodo || elegido.estampa;
  }

  historia.addEventListener('beforetoggle', (evento) => {
    if ((evento as ToggleEvent).newState !== 'open') return;
    const plantilla = porId<HTMLTemplateElement>('historia-' + historia.dataset.barrio);
    porId('lectura-estampa').replaceChildren(plantilla.content.cloneNode(true));
  });

  function mostrarPases(actual: Perfil) {
    const cantidad = Number(Boolean(actual.general)) + Number(Boolean(actual.barrial));
    porId('mis-pases').classList.toggle('cartera--activa', cantidad > 0);
    porId('estado-edicion').textContent = cantidad
      ? t('Ya estás participando en el Carnaval 2027', 'You’re taking part in Carnival 2027')
      : t('Sé parte del Carnaval 2027', 'Join Carnival 2027');
    porId('total-cartera').textContent = cantidad + t(' de 2', ' of 2');
    const crearGeneral = porId('invita-general').querySelector('a')!;
    crearGeneral.textContent = cantidad
      ? t('Crear mi credencial general', 'Create my general pass')
      : t('Crear mi primera credencial', 'Create my first pass');
    const propio = porBarrio.get(actual.barrio);
    porId('detalle-barrio').textContent = propio
      ? propio.nombre + ' · ' + t('Edición 2027', '2027 edition')
      : t('Lleva tu barrio en la edición 2027.', 'Represent your neighborhood in the 2027 edition.');
    porId('cuenta-pases').textContent =
      cantidad === 1 ? t('1 credencial', '1 pass') : cantidad + t(' credenciales', ' passes');
    porId('edicion-activa').hidden = cantidad === 0;
    porId('edicion-vacia').hidden = cantidad > 0;
    porId('invita-general').hidden = Boolean(actual.general);
    porId('invita-barrio').hidden = Boolean(actual.barrial);
    for (const pieza of raiz!.querySelectorAll<HTMLElement>('[data-pieza]')) {
      const version = Symbol();
      versionesPieza.set(pieza, version);
      const pase = pieza.dataset.pieza === 'general' ? actual.general : actual.barrial;
      pieza.hidden = !pase;
      if (!pase) continue;
      const elegido = porBarrio.get(pase.barrio);
      const accesos = pieza.querySelectorAll<HTMLAnchorElement>('[data-vista], [data-abrir]');
      const descargar = pieza.querySelector<HTMLButtonElement>('[data-historia]')!;
      descargar.disabled = true;
      for (const acceso of accesos) acceso.removeAttribute('href');
      sellarCredencial(actual.alias, pase).catch(() => undefined).then(sello => {
        if (versionesPieza.get(pieza) !== version) return;
        const enlace = enlacePublico(actual.alias, pase, sello);
        impresion?.imprimirPase(pieza.querySelector('canvas')!, mascara, pase, actual.alias, elegido, enlace, en);
        for (const acceso of accesos) acceso.href = enlace;
        descargar.disabled = !impresion;
      });
      const diseno = catalogo[pase.serie][en ? 1 : 0];
      pieza.querySelector('[data-estampa]')!.textContent = elegido
        ? elegido.nombre + ' · ' + diseno
        : t('Diseño · ', 'Design · ') + diseno;
    }
  }

  function pintarBorrador(id: string) {
    const elegido = porBarrio.get(id);
    editor.dataset.color = elegido?.color ?? '';
    historia.dataset.barrio = id;
    leerBorrador.hidden = !elegido;
    porId('barrio-borrador').textContent = elegido?.nombre ?? t('Carnaval de Cajamarca', 'Cajamarca Carnival');
    const ruta = elegido ? imagenDeBarrio(id) : '/credenciales/serpentinas.png';
    if (arteSolicitado === ruta) return;
    arteSolicitado = ruta;
    const arte = porId('arte-borrador');
    const nueva = new Image();
    nueva.alt = '';
    nueva.src = ruta;
    nueva.decode().then(() => {
      if (arteSolicitado !== ruta) return;
      const anterior = arte.lastElementChild;
      arte.replaceChildren(nueva);
      if (!anterior || !editor.open || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      arte.prepend(anterior);
      const fundido = nueva.animate([{ opacity: 0 }, { opacity: 1 }], {duration: 160, easing: 'ease-out'});
      fundido.onfinish = () => anterior.remove();
    }).catch(() => {
      if (arteSolicitado === ruta) arte.replaceChildren();
    });
  }

  function pintarNombre() {
    porId('alias-borrador').textContent = nombre.value.trim() || t('Tu nombre', 'Your name');
  }

  function filtrarBarrios() {
    const consulta = normalizarBusqueda(buscarBarrio.value);
    let visibles = 0;
    for (const opcion of opcionesBarrio) {
      if (!opcion.value) continue;
      const fila = opcion.closest('label')!;
      fila.hidden = !normalizarBusqueda(porBarrio.get(opcion.value)!.nombre).includes(consulta);
      if (!fila.hidden) visibles++;
    }
    porId('sin-coincidencias').hidden = visibles > 0;
    porId('lista-estampas').scrollTop = 0;
  }

  function abrirFormulario() {
    const id = perfil?.barrio ?? '';
    nombre.value = perfil?.alias ?? '';
    nombre.setCustomValidity('');
    buscarBarrio.value = '';
    filtrarBarrios();
    const elegida = Array.from(opcionesBarrio).find(opcion => opcion.value === id)!;
    elegida.checked = true;
    porId('error-editor').hidden = true;
    porId('titulo-datos').textContent = perfil ? t('Edita tu perfil', 'Edit your profile') : t('Crea tu perfil', 'Create your profile');
    porId('guardar-datos').textContent = perfil ? t('Guardar cambios', 'Save changes') : t('Crear mi perfil', 'Create my profile');
    editor.append(historia);
    pintarNombre();
    pintarBorrador(id);
    editor.showModal();
    if (id) porId('lista-estampas').scrollTop = elegida.parentElement!.offsetTop;
  }

  function mostrarPerfil() {
    const invita = !perfil?.barrio && !aplazado;
    cabecera.dataset.modo = invita ? 'bienvenida' : 'perfil';
    porId('alias-perfil').textContent =
      perfil?.alias ?? t('Mi perfil carnavalero', 'My Carnival profile');
    porId('nombre-pagina').hidden = !perfil;
    porId('atajos-perfil').hidden = !perfil;
    porId('procedencia-perfil').hidden = !perfil;
    porId('procedencia-perfil').textContent = perfil?.barrio
      ? (porBarrio.get(perfil.barrio)?.nombre ?? '') + ' · Cajamarca'
      : t('Carnaval de Cajamarca', 'Cajamarca Carnival');
    identificar(perfil?.barrio ?? '');
    porId('invitacion-eleccion').hidden = Boolean(perfil?.barrio);
    porId('barrio-luego').hidden = !invita;
    porId('titulo-invitacion').hidden = !invita;
    const fecha = porId<HTMLTimeElement>('fecha-perfil');
    fecha.hidden = !perfil?.unidoEl;
    if (perfil?.unidoEl) {
      fecha.dateTime = perfil.unidoEl;
      const formato = new Intl.DateTimeFormat(en ? 'en-US' : 'es-PE', {
        dateStyle: 'long',
        timeZone: 'America/Lima',
      });
      fecha.textContent = t('Te uniste el ', 'Joined ') + formato.format(new Date(perfil.unidoEl));
    }
    porId('coleccion-perfil').hidden = false;
    porId('editar-datos').hidden = !perfil || invita;
    mostrarPases(perfil ?? { alias: '', barrio: '' });
  }

  function recuperar() {
    try {
      perfil = cargarPerfil(ids);
    } catch {
      aviso.textContent = t(
        'No se pudo leer el perfil de este navegador.',
        'Your local profile could not be read.',
      );
    }
    mostrarPerfil();
  }
  porId('elegir-barrio').addEventListener('click', abrirFormulario);
  porId('barrio-luego').addEventListener('click', () => {
    recordarAplazamiento(true);
    mostrarPerfil();
    porId('alias-perfil').focus({ preventScroll: true });
  });
  for (const enlace of raiz.querySelectorAll<HTMLAnchorElement>('.crear-pieza')) {
    enlace.addEventListener('click', (evento) => {
      if (perfil || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      destinoTrasGuardar = enlace.href;
      abrirFormulario();
    });
  }
  porId('editar-datos').addEventListener('click', abrirFormulario);
  for (const id of ['cerrar-editor', 'cancelar-editor']) {
    porId(id).addEventListener('click', () => editor.close());
  }
  editor.addEventListener('click', evento => {
    if (evento.target === editor) editor.close();
  });
  editor.addEventListener('close', () => {
    if (editor.open) return;
    destinoTrasGuardar = undefined;
    cabecera.append(historia);
    mostrarPerfil();
  });
  nombre.addEventListener('input', () => {
    nombre.setCustomValidity('');
    pintarNombre();
  });
  buscarBarrio.addEventListener('input', filtrarBarrios);
  buscarBarrio.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') evento.preventDefault();
  });
  formulario.addEventListener('change', evento => {
    const control = evento.target;
    if (control instanceof HTMLInputElement && control.name === 'barrio') pintarBorrador(control.value);
  });
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const alias = nombre.value.trim();
    if (!aliasValido(alias)) {
      nombre.setCustomValidity(t('Escribe tu nombre o alias.', 'Enter your name or nickname.'));
      nombre.reportValidity();
      return;
    }
    try {
      const anterior = cargarPerfil(ids);
      const actual: Perfil = {
        ...(anterior ?? { unidoEl: new Date().toISOString() }),
        alias,
        barrio: String(new FormData(formulario).get('barrio') ?? ''),
      };
      localStorage.setItem(clavePerfil, JSON.stringify(actual));
      perfil = actual;
      recordarAplazamiento(!actual.barrio);
      if (destinoTrasGuardar) {
        location.assign(destinoTrasGuardar);
        return;
      }
      aviso.textContent = '';
      editor.close();
      mostrarPerfil();
      porId('alias-perfil').focus({ preventScroll: true });
    } catch {
      const error = porId('error-editor');
      error.hidden = false;
      error.textContent = t(
        'No se pudo guardar tu perfil en este navegador.',
        'Your profile could not be saved in this browser.',
      );
    }
  });
  for (const pieza of raiz.querySelectorAll<HTMLElement>('[data-pieza]')) {
    pieza.querySelector('[data-historia]')!.addEventListener('click', async () => {
      const canvas = pieza.querySelector('canvas')!;
      const arte = await impresionLista;
      await arte.esperarImpresion(canvas);
      const imagen = arte.historiaPNG(canvas, en);
      imagen.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = 'carnaval-2027-' + pieza.dataset.pieza + '.png';
        enlace.click();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      }, 'image/png');
    });
  }
  window.addEventListener('storage', (evento) => {
    if (!evento.key || evento.key === clavePerfil) recuperar();
  });
  window.addEventListener('pageshow', (evento) => {
    if (evento.persisted) recuperar();
  });
  recuperar();
  porId('perfil-pases').hidden = false;
  if (location.hash === '#crear') {
    history.replaceState(history.state, '', location.pathname + location.search);
    if (!perfil) abrirFormulario();
  }
  impresionLista.then(async (arte) => {
    impresion = arte;
    if (perfil) mostrarPases(perfil);
    try {
      mascara = await arte.prepararImpresion();
      await document.fonts.ready;
      if (perfil) mostrarPases(perfil);
    } catch {
      aviso.textContent = t('No se pudo cargar la máscara.', 'The mask could not load.');
    }
  });
}

iniciarPerfil();
