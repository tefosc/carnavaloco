import { bando2026, callesBando2026 } from '../data/bando2026';
import mapa from '../data/mapa.json';
import { aLonLat } from '../data/recorridos';
import type { ColeccionMapa3D } from './mapa3d';

export const rutaBando3d = 'bando-2026';
const marco = { izquierda: 242, arriba: 270, ancho: 189, alto: 120 };
const { lon0, lat0, cos, escala } = mapa.proyeccion;
const colores = { amarillo: '#ffe15c', turquesa: '#8ef0df', lila: '#cec2ff', rosa: '#ffb1da' };

function recortar(calles: string) {
  const trazos = calles.match(/M[^M]+/g) ?? [];
  return trazos.filter((trazo) => {
    const pares = trazo.matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g);
    const x = [];
    const y = [];
    for (const [, horizontal, vertical] of pares) {
      x.push(Number(horizontal));
      y.push(Number(vertical));
    }
    return Math.max(...x) >= marco.izquierda && Math.min(...x) <= marco.izquierda + marco.ancho
      && Math.max(...y) >= marco.arriba && Math.min(...y) <= marco.arriba + marco.alto;
  }).join('');
}

export const mapaBando = {
  marco,
  vista: `${marco.izquierda} ${marco.arriba} ${marco.ancho} ${marco.alto}`,
  calles: recortar(mapa.menores),
  avenidas: recortar(mapa.mayores),
  plaza: mapa.plaza,
  linea: callesBando2026.flatMap(({ puntos }, indice) => indice === 0 ? puntos : puntos.slice(1))
    .map(([x, y]) => `${x},${y}`).join(' '),
  paradas: bando2026.puntos.map((punto) => ({
    ...punto,
    hex: colores[punto.color],
    x: (punto.longitud - lon0) * cos * escala,
    y: (lat0 - punto.latitud) * escala,
  })),
};

export const recorridos3dBando = {
  type: 'FeatureCollection',
  features: [
    ...callesBando2026.map(({ puntos }, orden) => ({
      type: 'Feature' as const,
      properties: { dia: rutaBando3d, tipo: 'aprox' as const, color: '#ffe15c', orden },
      geometry: { type: 'LineString' as const, coordinates: puntos.map(([x, y]) => aLonLat([x, y])) },
    })),
    ...mapaBando.paradas.map(({ id, nombre, etiqueta, lado, hex, latitud, longitud }, indice) => ({
      type: 'Feature' as const,
      properties: { dia: rutaBando3d, corto: String(indice + 1), color: hex, titulo: nombre, etiqueta, lado, enlace: '#' + id },
      geometry: { type: 'Point' as const, coordinates: [longitud, latitud] },
    })),
  ],
} satisfies ColeccionMapa3D;
