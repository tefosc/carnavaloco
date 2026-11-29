import mapa from '../data/mapa.json';
import { lineasDeTrazo, type Punto } from '../data/recorridos';
import type { ColeccionMapa3D } from './mapa3d';

interface Marco {
  izquierda: number;
  arriba: number;
  ancho: number;
  alto: number;
}

interface Lugar<Id extends string> {
  id: Id;
  sector: number;
  punto: readonly [number, number];
  lado: 'izquierda' | 'derecha';
  color: string;
}

interface OpcionesMapaDesfile<Id extends string> {
  ruta: string;
  color: string;
  marco: Marco;
  sectores: Punto[][];
  lugares: readonly Lugar<Id>[];
  sectoresAproximados?: number[];
}

const { lon0, lat0, cos, escala } = mapa.proyeccion;

function proyectar([longitud, latitud]: readonly [number, number]): Punto {
  return [(longitud - lon0) * cos * escala, (lat0 - latitud) * escala];
}

function recortar(trazo: string, marco: Marco) {
  return lineasDeTrazo(trazo).filter((puntos) => {
    const x = puntos.map(([horizontal]) => horizontal);
    const y = puntos.map(([, vertical]) => vertical);
    return Math.max(...x) >= marco.izquierda && Math.min(...x) <= marco.izquierda + marco.ancho
      && Math.max(...y) >= marco.arriba && Math.min(...y) <= marco.arriba + marco.alto;
  }).map((puntos) => 'M' + puntos.map((punto) => punto.join(' ')).join('L')).join('');
}

export function crearMapaDesfile<Id extends string>({ ruta, color, marco, sectores, lugares, sectoresAproximados = [] }: OpcionesMapaDesfile<Id>) {
  const extremos = sectores.length ? [sectores[0][0], sectores[sectores.length - 1].at(-1)!] : [];
  const conParada = (punto: Punto) => lugares.some((lugar) => lugar.punto[0] === punto[0] && lugar.punto[1] === punto[1]);
  const posicion = ([x, y]: Punto) => ({
    izquierda: `${(x - marco.izquierda) / marco.ancho * 100}%`,
    arriba: `${(y - marco.arriba) / marco.alto * 100}%`,
  });

  function coleccion3d(nombres: Record<Id, { titulo: string }>, rotulos: { inicio: string; fin: string }): ColeccionMapa3D {
    return {
      type: 'FeatureCollection',
      features: [
        ...sectores.map((coordinates, orden) => ({
          type: 'Feature' as const,
          properties: { dia: ruta, tipo: sectoresAproximados.includes(orden + 1) ? 'aprox' as const : 'exacta' as const, color, orden, sector: orden + 1 },
          geometry: { type: 'LineString' as const, coordinates },
        })),
        ...lugares.map(({ id, punto, color, sector, lado }) => ({
          type: 'Feature' as const,
          properties: { dia: ruta, corto: String(sector), color, titulo: nombres[id].titulo, etiqueta: nombres[id].titulo, lado, enlace: '#' + id },
          geometry: { type: 'Point' as const, coordinates: [...punto] },
        })),
        ...extremos.map((coordinates, indice) => ({
          type: 'Feature' as const,
          properties: { dia: ruta, nombre: indice === 0 ? rotulos.inicio : rotulos.fin, extremo: indice === 0 ? 'inicio' as const : 'fin' as const, conParada: conParada(coordinates) },
          geometry: { type: 'Point' as const, coordinates },
        })),
      ],
    };
  }

  return {
    ruta,
    marco,
    vista: `${marco.izquierda} ${marco.arriba} ${marco.ancho} ${marco.alto}`,
    calles: recortar(mapa.menores, marco),
    avenidas: recortar(mapa.mayores, marco),
    rios: recortar(mapa.rios, marco),
    tramos: sectores.map((puntos) => puntos.map(proyectar).map((punto) => punto.join(',')).join(' ')),
    extremos: extremos.map((punto) => ({ ...posicion(proyectar(punto)), conParada: conParada(punto) })),
    sectoresAproximados,
    paradas: lugares.map((lugar) => {
      const [x, y] = proyectar(lugar.punto);
      return { ...lugar, x, y, ...posicion([x, y]) };
    }),
    coleccion3d,
  };
}

export type PlanoDesfile = Omit<ReturnType<typeof crearMapaDesfile>, 'coleccion3d'>;
