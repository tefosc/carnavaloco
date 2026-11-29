import type { Pase } from './credenciales-locales';

interface Sello {
  clave: string;
  firma: string;
}

const algoritmo = { name: 'ECDSA', namedCurve: 'P-256' };
const firmaECDSA = { name: 'ECDSA', hash: 'SHA-256' };
const pendientes = new Map<string, Promise<Sello>>();
let almacen: Promise<IDBDatabase> | undefined;
let emisor: Promise<CryptoKeyPair> | undefined;

function base64url(bytes: ArrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

function bytesDe(valor: string) {
  return Uint8Array.from(atob(valor.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
}

function contenido(alias: string, pase: Pase) {
  return JSON.stringify(['carnaval-cajamarca', 2027, 1, alias, pase.numero, pase.serie, pase.barrio]);
}

function abrirAlmacen() {
  almacen ??= new Promise<IDBDatabase>((resolve, reject) => {
    const solicitud = indexedDB.open('carnavaloco.firmas', 1);
    solicitud.onupgradeneeded = () => solicitud.result.createObjectStore('sellos');
    solicitud.onsuccess = () => resolve(solicitud.result);
    solicitud.onerror = () => reject(solicitud.error);
  });
  return almacen;
}

async function leer<T>(id: string): Promise<T | undefined> {
  const db = await abrirAlmacen();
  return new Promise((resolve, reject) => {
    const solicitud = db.transaction('sellos').objectStore('sellos').get(id);
    solicitud.onsuccess = () => resolve(solicitud.result);
    solicitud.onerror = () => reject(solicitud.error);
  });
}

async function guardarPrimero<T>(id: string, nuevo: T): Promise<T> {
  const db = await abrirAlmacen();
  return new Promise((resolve, reject) => {
    const transaccion = db.transaction('sellos', 'readwrite');
    const tabla = transaccion.objectStore('sellos');
    const anterior = tabla.get(id);
    let resultado = nuevo;
    anterior.onsuccess = () => {
      if (anterior.result) resultado = anterior.result;
      else tabla.add(nuevo, id);
    };
    transaccion.oncomplete = () => resolve(resultado);
    transaccion.onabort = () => reject(transaccion.error);
  });
}

async function claveEmisora() {
  const anterior = await leer<CryptoKeyPair>('emisor');
  if (anterior) return anterior;
  const nueva = await crypto.subtle.generateKey(algoritmo, false, ['sign', 'verify']) as CryptoKeyPair;
  return guardarPrimero('emisor', nueva);
}

async function emitir(datos: string) {
  const anterior = await leer<Sello>(datos);
  if (anterior) return anterior;
  emisor ??= claveEmisora();
  const claves = await emisor;
  const firma = await crypto.subtle.sign(firmaECDSA, claves.privateKey, new TextEncoder().encode(datos));
  const clave = await crypto.subtle.exportKey('raw', claves.publicKey);
  return guardarPrimero(datos, { clave: base64url(clave), firma: base64url(firma) });
}

export function sellarCredencial(alias: string, pase: Pase) {
  const datos = contenido(alias, pase);
  let trabajo = pendientes.get(datos);
  if (!trabajo) {
    trabajo = emitir(datos).catch(error => {
      pendientes.delete(datos);
      throw error;
    });
    pendientes.set(datos, trabajo);
  }
  return trabajo;
}

export async function verificarSello(alias: string, pase: Pase, params: URLSearchParams) {
  if (!params.has('f') && !params.has('k')) return 'sin-firma';
  if (!globalThis.crypto?.subtle) return 'sin-soporte';
  const firma = params.get('f') ?? '';
  const clave = params.get('k') ?? '';
  if (!/^[\w-]{86}$/.test(firma) || !/^[\w-]{87}$/.test(clave)) return 'invalida';
  try {
    const publica = await crypto.subtle.importKey('raw', bytesDe(clave), algoritmo, false, ['verify']);
    const datos = new TextEncoder().encode(contenido(alias, pase));
    return await crypto.subtle.verify(firmaECDSA, publica, bytesDe(firma), datos) ? 'valida' : 'invalida';
  } catch {
    return 'invalida';
  }
}
