/**
 * Texto y color de la imagen para compartir de cada página.
 * La clave es el nombre del archivo: /og/<clave>.png
 */
import type { DatosOg } from '../lib/og';
import { mapaBando } from '../lib/mapa-bando';
import { mapaCorso } from '../lib/mapa-corso';
import type { PlanoDesfile } from '../lib/mapa-desfile';
import { mapaPatrullas } from '../lib/mapa-patrullas';
import { claveJornada, diasConFicha, jornadas2026 } from './jornadas2026';
import type { Idioma } from '../i18n';

const paradas = mapaBando.paradas.map(({ x, y, hex }) =>
  `<circle cx="${x}" cy="${y}" r="4.6" fill="${hex}" stroke="#13185a" stroke-width="1.3"/>`,
).join('');
const imagenBando = `<svg xmlns="http://www.w3.org/2000/svg" width="417" height="265" viewBox="${mapaBando.vista}">
  <rect x="${mapaBando.marco.izquierda}" y="${mapaBando.marco.arriba}" width="${mapaBando.marco.ancho}" height="${mapaBando.marco.alto}" fill="#f1ead8"/>
  <path d="${mapaBando.calles}" fill="none" stroke="#c6b99c" stroke-width=".6"/>
  <path d="${mapaBando.avenidas}" fill="none" stroke="#b3a385" stroke-width="1"/>
  <path d="${mapaBando.plaza}" fill="#cadab9"/>
  <polyline points="${mapaBando.linea}" fill="none" stroke="#fbf2db" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="${mapaBando.linea}" fill="none" stroke="#302c91" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  ${paradas}
</svg>`;

function imagenDesfile(mapa: PlanoDesfile, color: string) {
  const { izquierda, arriba, ancho, alto } = mapa.marco;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="465" height="${Math.round(465 * alto / ancho)}" viewBox="${mapa.vista}">
    <rect x="${izquierda}" y="${arriba}" width="${ancho}" height="${alto}" fill="#f1ead8"/>
    <path d="${mapa.calles}" fill="none" stroke="#cdc1a7" stroke-width=".65"/>
    <path d="${mapa.avenidas}" fill="none" stroke="#b5a489" stroke-width="1.1"/>
    ${mapa.tramos.map((tramo) => `<polyline points="${tramo}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    ${mapa.paradas.map(({ x, y, color }) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${color}" stroke="#13185a" stroke-width="1.3"/>`).join('')}
  </svg>`;
}

const imagenCorso = imagenDesfile(mapaCorso, '#714322');
const imagenPatrullas = imagenDesfile(mapaPatrullas, '#276249');
const ogJornadas = Object.fromEntries(diasConFicha.flatMap((dia) => {
  const jornada = jornadas2026[dia];
  const idiomas: Idioma[] = ['es', 'en'];
  return idiomas.map((idioma) => [
    `${idioma === 'en' ? 'en-' : ''}${claveJornada(dia)}`,
    { titulo: jornada.titulo[idioma], bajada: jornada.descripcion[idioma], fondo: 'tinta' } satisfies DatosOg,
  ] as const);
}));

export const ogPaginas: Record<string, DatosOg> = {
  ...ogJornadas,
  inicio: {
    titulo: 'Carnaval',
    bajada: 'Cinco días de agua, pintura y coplas. Aquí nadie se salva.',
    fondo: 'fucsia',
    sello: '6 al 10 de febrero 2027',
  },
  '2027': {
    titulo: '2027',
    bajada: 'Del sábado 6 al miércoles 10 de febrero: el programa día por día.',
    fondo: 'tinta',
    sello: '¡Se viene!',
  },
  'bando-2026': {
    titulo: 'Gran Bando 2026',
    bajada: 'De la Casona Espinach a La Recoleta',
    fondo: 'tinta',
    ilustracion: { svg: imagenBando, credito: 'Recorrido orientativo · © OpenStreetMap' },
  },
  'corso-2026': {
    titulo: 'Gran Corso 2026',
    bajada: 'Los cinco sectores y dónde ver el desfile',
    fondo: 'tinta',
    ilustracion: { svg: imagenCorso, credito: 'Recorrido orientativo · © OpenStreetMap' },
  },
  'patrullas-2026': {
    titulo: 'Patrullas y Comparsas 2026',
    bajada: 'Del estadio a la Plaza de Armas y Del Comercio',
    fondo: 'tinta',
    ilustracion: { svg: imagenPatrullas, credito: 'Recorrido orientativo · © OpenStreetMap' },
  },
  'la-fiesta': {
    titulo: 'La fiesta',
    bajada: 'Ño Carnavalón, clones, viudas, música y comida.',
    fondo: 'azul',
  },
  ediciones: {
    titulo: 'Ediciones',
    bajada: 'Los carnavales desde 2017: reinas, cifras y lo que pasó cada año.',
    fondo: 'naranja',
    relleno: 'blanco',
  },
  coplas: {
    titulo: 'Coplas',
    bajada: 'Cuatro versos y mucha lengua. Tradicionales, nuevas y el contrapunto.',
    fondo: 'amarillo',
  },
  habla: {
    titulo: 'Habla',
    bajada: 'Shulca, misho, ¡alalau!: el castellano que canta.',
    fondo: 'verde',
  },
  historia: {
    titulo: 'Historia',
    bajada: 'De la copla española del siglo XVI al carnaval de barrio.',
    fondo: 'tinta',
    relleno: 'fucsia',
  },
  guia: {
    titulo: 'Guía',
    bajada: 'Cómo llegar, dónde quedarse, la altura, qué llevar y a quién llamar. Con fuentes.',
    fondo: 'azul',
    relleno: 'amarillo',
  },
  barrios: {
    titulo: 'Barrios',
    bajada: 'Cumbemayo, San Sebastián, San Pedro, La Merced y los demás.',
    fondo: 'turquesa',
  },
  fuentes: {
    titulo: 'Fuentes',
    bajada: 'Documentos, crónicas y créditos fotográficos del Carnaval de Cajamarca.',
    fondo: 'tinta',
    relleno: 'amarillo',
  },
  // Versión en inglés (/en/)
  'en-inicio': {
    titulo: 'Carnival',
    bajada: 'Five days of water, paint, and coplas. Nobody stays dry.',
    fondo: 'fucsia',
    sello: 'Feb 6–10 2027',
  },
  'en-2027': {
    titulo: '2027',
    bajada: 'Saturday Feb 6 to Wednesday Feb 10: the day-by-day schedule.',
    fondo: 'tinta',
    sello: 'Coming up!',
  },
  'en-bando-2026': {
    titulo: 'Gran Bando 2026',
    bajada: 'From Casona Espinach to La Recoleta',
    fondo: 'tinta',
    ilustracion: { svg: imagenBando, credito: 'Approximate route · © OpenStreetMap' },
  },
  'en-corso-2026': {
    titulo: 'Gran Corso 2026',
    bajada: 'The five sections and where to watch the parade',
    fondo: 'tinta',
    ilustracion: { svg: imagenCorso, credito: 'Approximate route · © OpenStreetMap' },
  },
  'en-patrullas-2026': {
    titulo: 'Patrullas and Comparsas 2026',
    bajada: 'From the stadium to Plaza de Armas and Del Comercio',
    fondo: 'tinta',
    ilustracion: { svg: imagenPatrullas, credito: 'Approximate route · © OpenStreetMap' },
  },
  'en-la-fiesta': {
    titulo: 'The Festival',
    bajada: 'Ño Carnavalón, clones, widows, music, and local food.',
    fondo: 'azul',
  },
  'en-ediciones': {
    titulo: 'Editions',
    bajada: 'Carnivals since 2017: queens, numbers, and what happened each year.',
    fondo: 'naranja',
    relleno: 'blanco',
  },
  'en-coplas': {
    titulo: 'Coplas',
    bajada: 'Four sharp lines and plenty of wit. Traditional, new, and contrapunto.',
    fondo: 'amarillo',
  },
  'en-habla': {
    titulo: 'Slang',
    bajada: 'Shulca, misho, ¡alalau!: the Cajamarca Spanish that sings.',
    fondo: 'verde',
  },
  'en-historia': {
    titulo: 'History',
    bajada: 'From 16th-century Spanish verse to a neighborhood carnival.',
    fondo: 'tinta',
    relleno: 'fucsia',
  },
  'en-guia': {
    titulo: 'Guide',
    bajada: 'Getting there, where to stay, altitude, what to pack, and emergencies.',
    fondo: 'azul',
    relleno: 'amarillo',
  },
  'en-barrios': {
    titulo: 'Neighborhoods',
    bajada: 'Cumbemayo, San Sebastián, San Pedro, La Merced, and the rest.',
    fondo: 'turquesa',
  },
  'en-fuentes': {
    titulo: 'Sources',
    bajada: 'Documents, chronicles, and photo credits for Carnaval de Cajamarca.',
    fondo: 'tinta',
    relleno: 'amarillo',
  },
};
