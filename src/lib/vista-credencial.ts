import { catalogo } from '../data/series-credencial';
import { rutaDe } from '../i18n/rutas';
import { dibujarQR, imprimirPase, prepararImpresion, type BarrioImpreso } from './arte-credencial';
import { leerPasePublico } from './credenciales-locales';
import { verificarSello } from './firma-credencial';

const raiz = document.querySelector<HTMLElement>('[data-ficha-credencial]')!;
const porId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const en = document.documentElement.lang.startsWith('en');
const t = (es: string, ingles: string) => en ? ingles : es;
const barrios: BarrioImpreso[] = JSON.parse(raiz.dataset.barrios!);
const porBarrio = new Map(barrios.map(b => [b.id, b]));
const ids = new Set(porBarrio.keys());
const tarjeta = porId<HTMLCanvasElement>('pase-publico');
const qr = porId<HTMLCanvasElement>('qr-publico');
const regresoAlPerfil = porId('regreso-al-perfil');
const origenDeVisita = document.referrer ? new URL(document.referrer) : undefined;
const rutaPerfil = rutaDe('mi-perfil', en ? 'en' : 'es');
const desdePerfil = origenDeVisita?.origin === location.origin &&
  origenDeVisita.pathname.replace(/\/?$/, '/') === rutaPerfil;
const credencialInicial = location.hash;
const mascaraLista = prepararImpresion(porId<HTMLTemplateElement>('modelo-mascara')).catch(() => undefined);

function conservarEnlaceDeIdioma() {
  for (const acceso of document.querySelectorAll<HTMLAnchorElement>('[data-cambiar-idioma]')) {
    acceso.hash = location.hash;
  }
}

async function mostrar() {
  const enlace = location.href;
  conservarEnlaceDeIdioma();
  const params = new URLSearchParams(location.hash.slice(1));
  const muestra = enlace.length <= 1600 ? leerPasePublico(location.hash, ids) : undefined;
  const ficha = porId('ficha-valida');
  ficha.hidden = true;
  regresoAlPerfil.hidden = true;
  porId('ficha-invalida').hidden = true;
  porId('aviso-enlace').textContent = '';
  const estado = muestra ? await verificarSello(muestra.alias, muestra.pase, params) : 'invalida';
  if (location.href !== enlace) return;
  if (!muestra || estado === 'invalida') {
    porId('ficha-invalida').hidden = false;
    return;
  }
  const { alias, pase } = muestra;
  const barrio = porBarrio.get(pase.barrio);
  porId('titular-publico').textContent = alias;
  porId('tipo-publico').textContent = barrio ? t('Credencial de ', 'Pass for ') + barrio.nombre : t('Credencial general', 'General pass');
  porId('serie-publica').textContent = catalogo[pase.serie][en ? 1 : 0];
  porId('numero-publico').textContent = 'Nº ' + pase.numero;
  porId('estado-firma').dataset.estado = estado;
  const mensajes = {
    valida: [t('Firma verificada', 'Signature verified'), t('Los datos coinciden con lo que firmó el dispositivo emisor. La firma no acredita la identidad del titular.', 'The details match what the issuing device signed. The signature does not certify the holder’s identity.')],
    'sin-firma': [t('Credencial sin firma', 'Unsigned pass'), t('Este enlace permite ver el diseño. El titular puede obtener su QR firmado desde Mi perfil en un navegador compatible.', 'This link displays the design. The holder can get a signed QR from My profile in a supported browser.')],
    'sin-soporte': [t('Firma pendiente de comprobar', 'Signature not checked'), t('Abre la ficha mediante HTTPS o en localhost para comprobar la firma.', 'Open this pass over HTTPS or on localhost to check its signature.')],
  };
  const [titulo, detalle] = mensajes[estado];
  porId('titulo-firma').textContent = titulo;
  porId('detalle-firma').textContent = detalle;
  dibujarQR(qr.getContext('2d')!, enlace, 0, 0, qr.width);
  porId<HTMLAnchorElement>('guardar-qr').href = qr.toDataURL('image/png');
  tarjeta.style.visibility = 'hidden';
  regresoAlPerfil.hidden = !(desdePerfil && location.hash === credencialInicial);
  ficha.hidden = false;
  const mascara = await mascaraLista;
  if (location.href !== enlace) return;
  await imprimirPase(tarjeta, mascara, pase, alias, barrio, enlace, en);
  if (location.href !== enlace) return;
  tarjeta.style.visibility = '';
  if (document.fonts.status === 'loading') {
    await document.fonts.ready;
    if (location.href === enlace) await imprimirPase(tarjeta, mascara, pase, alias, barrio, enlace, en);
  }
}

porId('ir-al-qr').addEventListener('click', () => porId('titulo-qr').focus());

porId('copiar-ficha').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    porId('aviso-enlace').textContent = t('Enlace copiado.', 'Link copied.');
  } catch {
    porId('aviso-enlace').textContent = location.href;
  }
});
window.addEventListener('hashchange', mostrar);
document.addEventListener('DOMContentLoaded', conservarEnlaceDeIdioma, { once: true });
mostrar();
