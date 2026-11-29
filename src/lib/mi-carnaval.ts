import { rutaDe } from '../i18n/rutas';
import { catalogo, series, seriesBarriales } from '../data/series-credencial';
import { imprimirPase, prepararImpresion, type BarrioImpreso } from './arte-credencial';
import {
  aliasValido,
  cargarPerfil,
  clavePerfil,
  numeroDeMuestra,
  type Pase,
  type Perfil,
  type Serie,
} from './credenciales-locales';

function iniciarColeccion() {
  const raiz = document.querySelector<HTMLElement>('[data-mi-carnaval]');
  if (!raiz) return;
  const porId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const en = document.documentElement.lang.startsWith('en');
  const t = (es: string, ingles: string) => (en ? ingles : es);
  const barrios: BarrioImpreso[] = JSON.parse(raiz.dataset.barrios!);
  const porBarrio = new Map(barrios.map((b) => [b.id, b]));
  const ids = new Set(porBarrio.keys());
  const alias = porId<HTMLInputElement>('alias-pase');
  const barrio = porId<HTMLSelectElement>('barrio-pase');
  const formulario = porId<HTMLFormElement>('form-pase');
  const aviso = porId('aviso-pases');
  const taller = porId('taller-pase');
  const lienzoPrueba = porId<HTMLCanvasElement>('prueba-pase');
  let perfil: Perfil | undefined;
  let tipo: 'general' | 'barrio' = 'general';
  let mascara: HTMLImageElement | undefined;
  let numeroPrueba = '';
  let revisionPrueba = 0;
  let falloMascara = false;
  let barrioMiniaturas: string | undefined;

  function recuperar() {
    try {
      perfil = cargarPerfil(ids);
    } catch {
      aviso.textContent = t(
        'Este navegador no permite recuperar la colección local.',
        'Your local collection could not be loaded in this browser.',
      );
    }
  }

  function borrador(): Pase {
    return {
      serie: new FormData(formulario).get('serie') as Serie,
      barrio: tipo === 'barrio' ? barrio.value : '',
      numero: numeroPrueba,
    };
  }

  function actualizarMiniaturas(elegido?: BarrioImpreso) {
    const idBarrio = elegido?.id ?? '';
    if (barrioMiniaturas === idBarrio) return;
    barrioMiniaturas = idBarrio;
    for (const serie of seriesBarriales) {
      const miniatura = porId<HTMLImageElement>('muestra-' + serie);
      const prefijo = idBarrio === 'san-sebastian' ? 'san-sebastian-' : '';
      miniatura.src = '/credenciales/estampas/' + prefijo + serie + '.webp';
      if (!elegido) continue;
      const lienzo = document.createElement('canvas');
      const muestra = { barrio: idBarrio, serie, numero: '' };
      imprimirPase(lienzo, mascara, muestra, '', elegido, '', en).then(() => {
        if (barrioMiniaturas !== idBarrio) return;
        const recorte = document.createElement('canvas');
        recorte.width = 240;
        recorte.height = 108;
        recorte.getContext('2d')!.drawImage(lienzo, 30, 205, 600, 330, 0, 0, 240, 108);
        miniatura.src = recorte.toDataURL('image/webp');
      });
    }
  }

  function actualizarPrueba() {
    const pase = borrador();
    const elegido = porBarrio.get(pase.barrio);
    const barrioDePrueba =
      tipo === 'barrio'
        ? (elegido ?? { id: '', nombre: t('Tu barrio', 'Your neighborhood') })
        : undefined;
    const impresion = imprimirPase(
      lienzoPrueba,
      mascara,
      pase,
      alias.value.trim() || t('Tu nombre', 'Your name'),
      barrioDePrueba,
      '',
      en,
    );
    const ficha = catalogo[pase.serie];
    porId('serie-activa').textContent = ficha[en ? 1 : 0];
    const sanSebastian = elegido?.id === 'san-sebastian';
    porId('detalle-serie').textContent = sanSebastian
      ? t('Chicha y pan de San Sebastián', 'Chicha and bread of San Sebastián')
      : ficha[en ? 3 : 2];
    actualizarMiniaturas(elegido);
    const revision = ++revisionPrueba;
    if (pase.barrio || (!mascara && !barrioDePrueba && pase.serie === 'malla')) lienzoPrueba.style.visibility = 'hidden';
    impresion.then(() => {
      if (revision === revisionPrueba && (mascara || barrioDePrueba || pase.serie !== 'malla' || falloMascara)) lienzoPrueba.style.visibility = '';
    });
    porId('lema-barrio').hidden = !elegido?.lema;
    porId('lema-barrio').textContent = elegido?.lema ?? '';
  }

  function mostrarTaller() {
    taller.hidden = false;
    const deBarrio = tipo === 'barrio';
    const anterior = deBarrio ? perfil?.barrial : perfil?.general;
    numeroPrueba = anterior?.numero ?? numeroDeMuestra();
    alias.value = perfil?.alias ?? '';
    barrio.value = deBarrio ? (anterior?.barrio ?? perfil?.barrio ?? '') : '';
    alias.disabled = deBarrio;
    barrio.disabled = !deBarrio;
    barrio.required = deBarrio;
    porId('campo-barrio').hidden = !deBarrio;
    porId('campo-alias').hidden = deBarrio;
    porId('cancelar-pase').hidden = !perfil;
    for (const opcion of formulario.querySelectorAll<HTMLInputElement>('input[name="serie"]')) {
      const disponible = !deBarrio || seriesBarriales.includes(opcion.value as Serie);
      opcion.disabled = !disponible;
      opcion.closest('label')!.hidden = !disponible;
    }
    const solicitado = new URLSearchParams(location.search).get('diseno') as Serie;
    const inicial = !deBarrio && series.includes(solicitado) ? solicitado : anterior?.serie;
    formulario.querySelector<HTMLInputElement>('input[value="' + (inicial ?? 'malla') + '"]')!.checked =
      true;
    porId('titulo-taller').textContent = deBarrio
      ? t('Mi barrio', 'My neighborhood')
      : t('Mi credencial 2027', 'My 2027 pass');
    porId('intro-taller').textContent = deBarrio
      ? t(
          'Elige el barrio que te representa y dale su propio diseño.',
          'Choose the neighborhood you represent and give it its own design.',
        )
      : t(
          'Doce estampas de Cajamarca. Elige la tuya y fírmala con tu nombre.',
          'Twelve Cajamarca prints. Choose yours and sign it with your name.',
        );
    porId('guardar-pase').textContent = anterior
      ? t('Guardar cambios', 'Save changes')
      : deBarrio
        ? t('Guardar mi credencial de barrio', 'Save my neighborhood pass')
        : t('Crear mi credencial 2027', 'Create my 2027 pass');
    actualizarPrueba();
  }

  function abrirVista(enfocar: boolean) {
    const hash = location.hash;
    const idioma = en ? 'en' : 'es';
    if (new URLSearchParams(hash.slice(1)).has('p')) {
      location.replace(rutaDe('credencial', idioma) + hash);
      return;
    }
    if (['#perfil', '#mis-pases', '#mis-ediciones', '#mis-compras'].includes(hash) || (perfil && !hash && !location.search)) {
      location.replace(rutaDe('mi-perfil', idioma) + (hash.startsWith('#mis-') ? hash : ''));
      return;
    }
    tipo = hash === '#barrio' && perfil ? 'barrio' : 'general';
    mostrarTaller();
    raiz!.hidden = false;
    if (enfocar) porId('titulo-taller').focus({ preventScroll: true });
  }

  formulario.addEventListener('input', () => {
    alias.setCustomValidity('');
    actualizarPrueba();
  });
  porId('ver-prueba').addEventListener('click', () => lienzoPrueba.scrollIntoView({ block: 'center' }));
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const titular = alias.value.trim();
    if (!aliasValido(titular)) {
      alias.setCustomValidity(t('Escribe tu nombre o alias.', 'Enter your name or alias.'));
      alias.reportValidity();
      return;
    }
    const pase = borrador();
    try {
      const ultimo = cargarPerfil(ids);
      if (tipo === 'barrio' && !ultimo) {
        perfil = undefined;
        abrirVista(true);
        return;
      }
      const actual: Perfil =
        tipo === 'barrio' && ultimo
          ? {
              ...ultimo,
              barrio: ultimo.barrio || (!ultimo.barrial ? pase.barrio : ''),
              barrial: { ...pase, numero: ultimo.barrial?.numero ?? pase.numero },
            }
          : {
              ...(ultimo ?? { barrio: '', unidoEl: new Date().toISOString() }),
              alias: titular,
              general: { ...pase, numero: ultimo?.general?.numero ?? pase.numero },
            };
      localStorage.setItem(clavePerfil, JSON.stringify(actual));
      perfil = actual;
      aviso.textContent = '';
      location.assign(rutaDe('mi-perfil', en ? 'en' : 'es'));
    } catch {
      aviso.textContent = t(
        'No se pudo guardar. Habilita el almacenamiento de este navegador y vuelve a intentarlo.',
        'Could not save. Allow storage in this browser and try again.',
      );
      aviso.scrollIntoView({ block: 'center' });
    }
  });

  window.addEventListener('hashchange', () => abrirVista(true));
  window.addEventListener('storage', (evento) => {
    if (evento.key !== clavePerfil && evento.key !== null) return;
    recuperar();
    if (!perfil) abrirVista(false);
  });
  recuperar();
  abrirVista(false);
  porId<HTMLButtonElement>('guardar-pase').disabled = false;

  function repintar() {
    if (!raiz!.hidden) actualizarPrueba();
  }

  prepararImpresion(porId<HTMLTemplateElement>('modelo-mascara'))
    .then((imagen) => {
      mascara = imagen;
      repintar();
    })
    .catch(() => {
      falloMascara = true;
      repintar();
      aviso.textContent = t(
        'No se pudo cargar la máscara de esta estampa.',
        'The mask artwork could not load.',
      );
    });
  document.fonts.ready.then(repintar);
}

iniciarColeccion();
