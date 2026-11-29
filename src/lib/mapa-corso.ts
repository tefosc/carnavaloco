import mapa from '../data/mapa.json';
import { lineasDeTrazo, type Punto } from '../data/recorridos';
import type { ColeccionMapa3D } from './mapa3d';

export const rutaCorso3d = 'corso-2026';
const dorado = '#ffdd73';
const marco = { izquierda: 520, arriba: 330, ancho: 310, alto: 145 };
const { lon0, lat0, cos, escala } = mapa.proyeccion;

const sectores: Punto[][] = [
  [[-78.4837, -7.1652], [-78.48695, -7.16524], [-78.48945, -7.16532], [-78.49247, -7.16538], [-78.49456, -7.16541], [-78.49499, -7.16532]],
  [[-78.49499, -7.16532], [-78.49503, -7.16519], [-78.49488, -7.16485], [-78.49473, -7.16415], [-78.49452, -7.16298], [-78.49455, -7.16242], [-78.49448, -7.16204], [-78.49441, -7.16163]],
  [[-78.49441, -7.16163], [-78.49549, -7.1614], [-78.49655, -7.16113], [-78.4976, -7.16087], [-78.49817, -7.16076], [-78.49918, -7.16066], [-78.50058, -7.16049]],
  [[-78.50058, -7.16049], [-78.50047, -7.16071], [-78.5002, -7.16088], [-78.50014, -7.16114], [-78.50001, -7.16153], [-78.49976, -7.162], [-78.49946, -7.16227], [-78.49812, -7.16341], [-78.49668, -7.16439], [-78.49628, -7.16499], [-78.49604, -7.16542]],
  [[-78.49604, -7.16542], [-78.49646, -7.16547], [-78.49734, -7.16548], [-78.49876, -7.16552], [-78.50023, -7.16555], [-78.50075, -7.16557]],
];

const extremos = [sectores[0][0], sectores[sectores.length - 1].at(-1)!];

const lugares = [
  { id: 'el-tecnologico', sector: 1, punto: [-78.48945, -7.16532], lado: 'izquierda', color: dorado },
  { id: 'qhapaq-nan', sector: 2, punto: [-78.49465, -7.16368], lado: 'derecha', color: '#a0e5d3' },
  { id: 'jiron-el-inca', sector: 3, punto: [-78.49706, -7.16102], lado: 'derecha', color: '#d8cbff' },
  { id: 'la-cantuta', sector: 4, punto: [-78.50013, -7.16118], lado: 'izquierda', color: '#ffc1d3' },
  { id: 'atahualpa', sector: 5, punto: [-78.4984, -7.16551], lado: 'izquierda', color: '#ffc99b' },
] as const;

function proyectar([longitud, latitud]: readonly [number, number]): Punto {
  return [(longitud - lon0) * cos * escala, (lat0 - latitud) * escala];
}

function recortar(trazo: string) {
  return lineasDeTrazo(trazo).filter((puntos) => {
    const x = puntos.map(([horizontal]) => horizontal);
    const y = puntos.map(([, vertical]) => vertical);
    return Math.max(...x) >= marco.izquierda && Math.min(...x) <= marco.izquierda + marco.ancho
      && Math.max(...y) >= marco.arriba && Math.min(...y) <= marco.arriba + marco.alto;
  }).map((puntos) => 'M' + puntos.map((punto) => punto.join(' ')).join('L')).join('');
}

export const mapaCorso = {
  marco,
  vista: `${marco.izquierda} ${marco.arriba} ${marco.ancho} ${marco.alto}`,
  calles: recortar(mapa.menores),
  avenidas: recortar(mapa.mayores),
  rios: recortar(mapa.rios),
  tramos: sectores.map((puntos) => puntos.map(proyectar).map((punto) => punto.join(',')).join(' ')),
  extremos: extremos.map(proyectar),
  paradas: lugares.map((lugar) => {
    const [x, y] = proyectar(lugar.punto);
    return { ...lugar, x, y, izquierda: `${(x - marco.izquierda) / marco.ancho * 100}%`, arriba: `${(y - marco.arriba) / marco.alto * 100}%` };
  }),
};

export function recorridos3dCorso(
  nombres: Record<typeof lugares[number]['id'], { titulo: string }>,
  rotulos: { inicio: string; fin: string },
): ColeccionMapa3D {
  return {
    type: 'FeatureCollection',
    features: [
      ...sectores.map((coordinates, orden) => ({
        type: 'Feature' as const,
        properties: { dia: rutaCorso3d, tipo: 'exacta' as const, color: dorado, orden, sector: orden + 1 },
        geometry: { type: 'LineString' as const, coordinates },
      })),
      ...lugares.map(({ id, punto, color, sector, lado }) => ({
        type: 'Feature' as const,
        properties: { dia: rutaCorso3d, corto: String(sector), color, titulo: nombres[id].titulo, etiqueta: nombres[id].titulo, lado, enlace: '#' + id },
        geometry: { type: 'Point' as const, coordinates: [...punto] },
      })),
      ...extremos.map((coordinates, indice) => ({
        type: 'Feature' as const,
        properties: { dia: rutaCorso3d, nombre: indice === 0 ? rotulos.inicio : rotulos.fin, extremo: true },
        geometry: { type: 'Point' as const, coordinates },
      })),
    ],
  };
}
