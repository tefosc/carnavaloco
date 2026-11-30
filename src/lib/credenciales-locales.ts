import { idiomaDeRuta, rutaDe } from '../i18n/rutas';
import { series, type Serie } from '../data/series-credencial';
export type { Serie } from '../data/series-credencial';

export interface Pase {
  serie: Serie;
  numero: string;
  barrio: string;
}

export interface Perfil {
  alias: string;
  barrio: string;
  unidoEl?: string;
  general?: Pase;
  barrial?: Pase;
}

export const clavePerfil = 'carnavaloco.credenciales.2027.v1';

export function aliasValido(valor: unknown): valor is string {
  return typeof valor === 'string' && valor.trim().length > 0 && valor.length <= 32;
}

export function paseValido(valor: unknown, barrios: Set<string>): valor is Pase {
  if (!valor || typeof valor !== 'object') return false;
  const { serie, numero, barrio } = valor as Pase;
  return (
    series.includes(serie) &&
    typeof numero === 'string' &&
    /^[0-9A-F]{6}$/.test(numero) &&
    (barrio === '' || barrios.has(barrio))
  );
}

export function cargarPerfil(barrios: Set<string>): Perfil | undefined {
  let perfil;
  try {
    const guardado = localStorage.getItem(clavePerfil);
    if (!guardado) return;
    perfil = JSON.parse(guardado);
  } catch {
    return;
  }
  if (!perfil || !aliasValido(perfil.alias)) return;
  if (perfil.general && (!paseValido(perfil.general, barrios) || perfil.general.barrio)) return;
  if (perfil.barrial && (!paseValido(perfil.barrial, barrios) || !perfil.barrial.barrio)) return;
  const barrio = perfil.barrio ?? perfil.barrial?.barrio ?? '';
  if (barrio !== '' && !barrios.has(barrio)) return;
  const unidoEl =
    typeof perfil.unidoEl === 'string' && Number.isFinite(Date.parse(perfil.unidoEl))
      ? perfil.unidoEl
      : undefined;
  return { alias: perfil.alias, barrio, unidoEl, general: perfil.general, barrial: perfil.barrial };
}

export function seguirPerfil(barrios: Set<string>, actualizar: (perfil?: Perfil) => void) {
  const leer = () => actualizar(cargarPerfil(barrios));
  leer();
  window.addEventListener('pageshow', leer);
  window.addEventListener('storage', (evento) => {
    if (evento.key === null || evento.key === clavePerfil) leer();
  });
}

export function numeroDeMuestra() {
  return Array.from(crypto.getRandomValues(new Uint8Array(3)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  )
    .join('')
    .toUpperCase();
}

export function enlacePublico(alias: string, pase: Pase, sello?: { clave: string; firma: string }) {
  const url = new URL(rutaDe('credencial', idiomaDeRuta(location.pathname)), location.origin);
  const params = new URLSearchParams({ p: pase.numero, a: alias, s: pase.serie, b: pase.barrio });
  if (sello) {
    params.set('k', sello.clave);
    params.set('f', sello.firma);
  }
  url.hash = params.toString();
  return url.href;
}

export function leerPasePublico(hash: string, barrios: Set<string>) {
  const params = new URLSearchParams(hash.slice(1));
  if (Array.from(params.keys()).some(k => params.getAll(k).length !== 1 || !['p','a','s','b','k','f'].includes(k))) return;
  const alias = params.get('a');
  const pase = { numero: params.get('p'), serie: params.get('s'), barrio: params.get('b') };
  if (aliasValido(alias) && paseValido(pase, barrios)) return { alias, pase };
}
