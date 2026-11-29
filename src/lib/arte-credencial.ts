import { imagenDeBarrio } from '../data/estampas-barrios';
import { encode } from 'uqr';
import { chichaYPan, cucurucho, estampa } from './estampas-carnaval';
import type { Pase } from './credenciales-locales';

type Lienzo = CanvasRenderingContext2D;
export interface BarrioImpreso {
  id: string;
  nombre: string;
  lema?: string;
}

const ancho = 660;
const alto = 860;
const papel = '#fff5d9';
const tinta = '#1c1831';
const dorado = '#ffcd63';
const display = '"Big Shoulders Display Variable", Impact, sans-serif';
const texto = '"Bricolage Grotesque Variable", sans-serif';

function rotulo(
  c: Lienzo,
  valor: string,
  x: number,
  y: number,
  tam: number,
  color: string,
  max: number,
  fuente = display,
  peso = 800,
) {
  c.fillStyle = color;
  c.font = peso + ' ' + tam + 'px ' + fuente;
  const medida = c.measureText(valor).width;
  if (medida > max) c.font = peso + ' ' + (tam * max) / medida + 'px ' + fuente;
  c.fillText(valor, x, y);
}

function figura(c: Lienzo, dibujo: string, color: string) {
  c.fillStyle = color;
  c.fill(new Path2D(dibujo));
}

function estrella(c: Lienzo, x: number, y: number, radio: number, color: string) {
  c.save();
  c.translate(x, y);
  c.scale(radio, radio);
  figura(c, 'M0 -1 Q.12 -.15 1 0 Q.15 .12 0 1 Q-.12 .15 -1 0 Q-.15 -.12 0 -1Z', color);
  c.restore();
}

function iniciales(barrio: string) {
  return barrio
    .split(/\s+/)
    .filter((p) => !['de', 'del', 'la', 'el', 'los', 'las'].includes(p.toLowerCase()))
    .slice(0, 3)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

function escudo(c: Lienzo, barrio: string, color: string, fondo: string) {
  const forma = new Path2D('M-94 -76 Q0 -100 94 -76 V12 Q82 75 0 108 Q-82 75 -94 12Z');
  c.fillStyle = fondo;
  c.fill(forma);
  c.strokeStyle = color;
  c.lineWidth = 6;
  c.stroke(forma);
  c.save();
  c.scale(0.9, 0.9);
  c.lineWidth = 1.8;
  c.stroke(forma);
  c.restore();
  c.textAlign = 'center';
  rotulo(c, iniciales(barrio), 0, 29, 74, color, 148);
  estrella(c, 0, 58, 11, color);
  c.textAlign = 'left';
}

function medallon(
  c: Lienzo,
  mascara: HTMLImageElement | undefined,
  barrio?: BarrioImpreso,
  ilustracion?: HTMLImageElement,
) {
  const fondo = barrio ? '#104d42' : '#302144';
  c.fillStyle = fondo;
  c.fillRect(0, 0, ancho, alto);
  c.save();
  c.translate(330, 379);
  c.strokeStyle = barrio ? '#95bf83' : '#d59087';
  for (let vuelta = 0; vuelta < 11; vuelta++) {
    c.beginPath();
    for (let i = 0; i <= 900; i++) {
      const a = (i * Math.PI) / 450;
      const r = 139 + vuelta * 4.4 + 16 * Math.cos(18 * a + vuelta * 0.18);
      const x = Math.cos(a) * r * 1.22;
      const y = Math.sin(a) * r * 0.91;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.lineWidth = 1.25;
    c.stroke();
  }
  c.fillStyle = barrio ? '#e5bd6d' : '#f2b65c';
  c.beginPath();
  c.ellipse(0, 0, 127, 136, 0, 0, 2 * Math.PI);
  c.fill();
  if (ilustracion) {
    c.save();
    c.beginPath();
    c.arc(0, 0, 132, 0, 2 * Math.PI);
    c.clip();
    c.fillStyle = papel;
    c.fillRect(-135, -135, 270, 270);
    c.drawImage(ilustracion, -109, -109, 218, 218);
    c.restore();
  } else if (barrio?.id === 'san-sebastian') {
    c.scale(1.15, 1.15);
    chichaYPan(c);
  } else if (barrio) escudo(c, barrio.nombre, papel, fondo);
  else if (mascara) c.drawImage(mascara, -102, -176, 204, 342);
  c.restore();
  for (const x of [45, 615]) for (const y of [205, 550]) estrella(c, x, y, 13, dorado);
  return { luz: papel, secundario: dorado };
}

function cintas(
  c: Lienzo,
  mascara: HTMLImageElement | undefined,
  barrio?: BarrioImpreso,
  ilustracion?: HTMLImageElement,
) {
  const fondo = barrio ? '#502149' : '#123e52';
  c.fillStyle = fondo;
  c.fillRect(0, 0, ancho, alto);
  c.save();
  c.beginPath();
  c.rect(0, 188, 660, 370);
  c.clip();
  const colores = barrio
    ? ['#e56079', '#ffbb72', '#f394ab', '#a14b86']
    : ['#ef6546', '#feaa67', '#79d0bc', '#398e9b'];
  for (let i = -5; i < 14; i++) {
    const x = i * 65;
    const senda = new Path2D();
    senda.moveTo(x, -5);
    senda.bezierCurveTo(x + 330, 252, x - 240, 443, x + 70, 670);
    c.lineWidth = 49;
    c.strokeStyle = colores[(i + 8) % 4];
    c.stroke(senda);
    c.lineWidth = 1.3;
    c.strokeStyle = fondo;
    for (const dx of [-18, -12, 12, 18]) {
      c.save();
      c.translate(dx, 0);
      c.stroke(senda);
      c.restore();
    }
  }
  c.translate(330, 370);
  if (barrio) {
    figura(c, 'M-114 -158 H114 V104 L0 165 L-114 104Z', papel);
    figura(c, 'M-102 -158 H102 V96 L0 149 L-102 96Z', fondo);
    if (ilustracion) c.drawImage(ilustracion, -92, -112, 184, 184);
    else if (barrio.id === 'san-sebastian') chichaYPan(c);
    else escudo(c, barrio.nombre, '#ffbb72', fondo);
  } else {
    c.rotate(-0.095);
    c.fillStyle = papel;
    c.fillRect(-98, -144, 196, 288);
    c.strokeStyle = fondo;
    c.lineWidth = 2;
    c.strokeRect(-91, -137, 182, 274);
    if (mascara) c.drawImage(mascara, -88, -142, 176, 286);
  }
  c.restore();
  return { luz: papel, secundario: barrio ? '#ffd091' : '#9ee5ce' };
}

export async function prepararImpresion(plantilla: HTMLTemplateElement) {
  const svg = plantilla.content.querySelector('svg')!.cloneNode(true) as SVGSVGElement;
  const colores = ['tinta', 'amarillo', 'verde', 'fucsia', 'azul', 'turquesa', 'blanco', 'naranja'];
  for (const color of colores)
    svg.style.setProperty(
      '--' + color,
      getComputedStyle(document.documentElement).getPropertyValue('--' + color),
    );
  svg.setAttribute('width', '400');
  svg.setAttribute('height', '670');
  const url = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }),
  );
  const mascara = new Image();
  try {
    mascara.src = url;
    await mascara.decode();
  } finally {
    URL.revokeObjectURL(url);
  }
  return mascara;
}

export function dibujarQR(c: Lienzo, enlace: string, x: number, y: number, limite: number) {
  const { size, data } = encode(enlace, { ecc: 'M', border: 4 });
  const moduloPx = Math.floor(limite / size);
  const margenPx = Math.floor((limite - size * moduloPx) / 2);
  c.fillStyle = '#fff';
  c.fillRect(x, y, limite, limite);
  c.fillStyle = tinta;
  data.forEach((fila, j) =>
    fila.forEach((modulo, i) => {
      if (modulo) c.fillRect(x + margenPx + i * moduloPx, y + margenPx + j * moduloPx, moduloPx, moduloPx);
    }),
  );
}

const imagenesCargadas = new Map<string, HTMLImageElement>();
const cargasPendientes = new Map<string, Promise<HTMLImageElement>>();
const ultimaImpresion = new WeakMap<HTMLCanvasElement, Promise<void>>();

function cargarImagenBarrial(id: string) {
  const pendiente = cargasPendientes.get(id);
  if (pendiente) return pendiente;
  const imagen = new Image();
  imagen.src = imagenDeBarrio(id);
  const carga = imagen
    .decode()
    .then(() => {
      imagenesCargadas.set(id, imagen);
      return imagen;
    })
    .finally(() => cargasPendientes.delete(id));
  cargasPendientes.set(id, carga);
  return carga;
}

export function imprimirPase(
  canvas: HTMLCanvasElement,
  mascara: HTMLImageElement | undefined,
  pase: Pase,
  alias: string,
  barrio: BarrioImpreso | undefined,
  enlace: string,
  en: boolean,
) {
  const dibujar = (imagen?: HTMLImageElement) =>
    dibujarPase(canvas, mascara, pase, alias, barrio, enlace, en, imagen);
  const imagen = barrio && imagenesCargadas.get(barrio.id);
  ultimaImpresion.delete(canvas);
  dibujar(imagen);
  if (!barrio?.id || imagen) return Promise.resolve();
  const trabajo = cargarImagenBarrial(barrio.id)
    .then((lista) => {
      if (ultimaImpresion.get(canvas) === trabajo) dibujar(lista);
    })
    .catch(() => {});
  ultimaImpresion.set(canvas, trabajo);
  return trabajo;
}

export function esperarImpresion(canvas: HTMLCanvasElement) {
  return ultimaImpresion.get(canvas);
}

function dibujarPase(
  canvas: HTMLCanvasElement,
  mascara: HTMLImageElement | undefined,
  pase: Pase,
  alias: string,
  barrio: BarrioImpreso | undefined,
  enlace: string,
  en: boolean,
  ilustracion?: HTMLImageElement,
) {
  canvas.width = ancho;
  canvas.height = alto;
  const c = canvas.getContext('2d')!;
  const { serie } = pase;
  function dibujarEstampa() {
    if (serie === 'malla') return medallon(c, mascara, barrio, ilustracion);
    if (serie === 'raso') return cintas(c, mascara, barrio, ilustracion);
    if (serie === 'cucurucho') return cucurucho(c, mascara);
    return estampa(c, serie, barrio?.id === 'san-sebastian', ilustracion);
  }
  const { luz, secundario } = dibujarEstampa();
  c.strokeStyle = secundario;
  c.lineWidth = 1.25;
  c.strokeRect(13, 13, 634, 627);
  rotulo(c, en ? 'CAJAMARCA  /  PERU' : 'CAJAMARCA  /  PERÚ', 34, 51, 20, secundario, 380, texto, 650);
  c.textAlign = 'right';
  rotulo(c, '2027', 625, 54, 34, luz, 150);
  c.textAlign = 'left';
  rotulo(c, barrio ? barrio.nombre : 'Carnaval', 32, 155, 100, luz, 595);
  rotulo(
    c,
    barrio
      ? en
        ? 'Neighborhood pass'
        : 'Credencial de barrio'
      : en
        ? 'General edition pass'
        : 'Credencial general',
    34,
    608,
    36,
    luz,
    345,
  );
  c.textAlign = 'right';
  rotulo(c, en ? '1st edition' : '1.ª edición', 625, 604, 24, secundario, 200, texto, 600);
  c.textAlign = 'left';
  if (barrio?.lema) rotulo(c, barrio.lema, 34, 632, 18, secundario, 592, texto, 620);
  c.fillStyle = papel;
  c.fillRect(0, 653, ancho, 207);
  c.strokeStyle = tinta;
  c.setLineDash([7, 7]);
  c.beginPath();
  c.moveTo(0, 656);
  c.lineTo(ancho, 656);
  c.stroke();
  c.setLineDash([]);
  rotulo(c, en ? 'PASS HOLDER' : 'TITULAR', 34, 704, 18, '#705446', 255, texto);
  rotulo(c, alias, 32, 757, 51, tinta, 408);
  rotulo(
    c,
    'Nº ' + pase.numero + '   /   ' + (en ? '2027 COLLECTION' : 'COLECCIÓN 2027'),
    34,
    811,
    17,
    tinta,
    408,
    texto,
    700,
  );
  if (enlace) dibujarQR(c, enlace, 455, 661, 196);
  else {
    c.textAlign = 'right';
    rotulo(c, '2027', 627, 774, 67, '#9a846c', 144);
    c.textAlign = 'left';
  }
  canvas.setAttribute('aria-label', [barrio?.nombre || 'Carnaval', 2027, alias, pase.numero].join(' · '));
}

export function historiaPNG(pase: HTMLCanvasElement, en: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#eee4d4';
  c.fillRect(0, 0, 1080, 1920);
  rotulo(c, 'CARNAVAL DE CAJAMARCA', 86, 200, 52, tinta, 900);
  c.drawImage(pase, 84, 350, 912, 1188);
  rotulo(c, en ? 'My Carnival  /  2027' : 'Mi Carnaval  /  2027', 86, 1725, 42, tinta, 900);
  return canvas;
}
