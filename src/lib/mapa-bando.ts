import { bando2026, callesBando2026 } from '../data/bando2026';
import mapa from '../data/mapa.json';

const marco = { izquierda: 242, arriba: 270, ancho: 189, alto: 120 };
const { lon0, lat0, cos, escala } = mapa.proyeccion;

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
    x: (punto.longitud - lon0) * cos * escala,
    y: (lat0 - punto.latitud) * escala,
  })),
};
