import type { Idioma } from '../i18n';

type Texto = Record<Idioma, string>;
const texto = (es: string, en: string): Texto => ({ es, en });

interface PuntoJornada {
  id: string;
  nombre: Texto;
  calles: Texto;
  motivo: Texto;
  descripcion: Texto;
  punto: readonly [number, number];
}

interface Jornada {
  fecha: string;
  offset: number;
  titulo: Texto;
  enlace: Texto;
  descripcion: Texto;
  notaMapa: Texto;
  mapa: Texto;
  inicio: Texto;
  fin: Texto;
  aproximados: number[];
  marco: { izquierda: number; arriba: number; ancho: number; alto: number };
  color: string;
  fondo: string;
  acento: string;
  lugares: PuntoJornada[];
  fuentes: { medio: string; titulo: string; url: string }[];
}

const qhapaq = [-78.49475, -7.16485] as const;
export const accesoExplanadaCantuta = [-78.4981, -7.16348] as const;
const programa2026 = { medio: 'Municipalidad Provincial de Cajamarca', titulo: 'Programa Oficial del Carnaval 2026', url: 'https://www.gob.pe/institucion/municajamarca/noticias/1334566-programa-oficial-del-carnaval-2026' };
const cronicaCorso = 'https://andina.pe/agencia/noticia-carnaval-cajamarca-multitudinario-corso-deslumbro-mas-siete-horas-qhapaq-nan-1063364.aspx';
const cronicaVelorio = 'https://andina.pe/agencia/noticia-carnaval-cajamarca-eligen-a-las-tres-viudas-acompanaran-funeral-del-rey-momo-1063518.aspx';

export const jornadas2026 = {
  entrada: {
    fecha: '2026-02-14',
    offset: -4,
    titulo: texto('Entrada del Ño Carnavalón', 'Arrival of Ño Carnavalón'),
    enlace: texto('Así fue la Entrada de 2026', 'Explore the 2026 Arrival'),
    descripcion: texto('El Rey Momo salió de Santa Elena a las 10 a. m. Entre agua, pintura y coplas, la fiesta llegó al Qhapaq Ñan.', 'King Momo left Santa Elena at 10 a.m. The celebration reached Qhapaq Ñan amid water, paint, and coplas.'),
    mapa: texto('Recorrido de la Entrada', 'Arrival route'),
    inicio: texto('Santa Elena', 'Santa Elena'),
    fin: texto('Acceso por La Cantuta', 'La Cantuta entrance'),
    aproximados: [1, 2, 3],
    notaMapa: texto('En 2026 se confirmó la salida en la av. Independencia y la llegada al Qhapaq Ñan. El mapa termina en el acceso de La Cantuta. Las calles intermedias son de referencia, según el programa de 2024.', 'In 2026, the event started on Av. Independencia and ended at Qhapaq Ñan. The map ends at the La Cantuta entrance. The streets in between are based on the 2024 program.'),
    marco: { izquierda: 330, arriba: 360, ancho: 310, alto: 320 },
    color: '#f6b5d1', fondo: '#f8ecf0', acento: '#8e315a',
    lugares: [
      {
        id: 'santa-elena', nombre: texto('Santa Elena', 'Santa Elena'), motivo: texto('La salida', 'The start'),
        calles: texto('Av. Independencia', 'Av. Independencia'),
        descripcion: texto('El barrio recibió al Ño Carnavalón entre agua y pintura. La av. Independencia sirve como referencia para ubicar la salida.', 'The neighborhood welcomed Ño Carnavalón amid water and paint. Av. Independencia is a landmark for the departure area.'),
        punto: [-78.51179, -7.17868],
      },
      {
        id: 'bolognesi', nombre: texto('Plazuela Bolognesi', 'Plazuela Bolognesi'), motivo: texto('Tramo de referencia', 'Approximate section'),
        calles: texto('Plazuela Bolognesi y av. Atahualpa', 'Plazuela Bolognesi and Av. Atahualpa'),
        descripcion: texto('El recorrido de referencia une Independencia con la av. Atahualpa frente a la Universidad Nacional de Cajamarca.', 'The reference route joins Independencia to Av. Atahualpa by Universidad Nacional de Cajamarca.'),
        punto: [-78.51097, -7.16361],
      },
      {
        id: 'qhapaq-nan', nombre: texto('Explanada Qhapaq Ñan', 'Qhapaq Ñan esplanade'), motivo: texto('La llegada', 'The finish'),
        calles: texto('Av. La Cantuta hasta la entrada a la explanada', 'Av. La Cantuta to the esplanade entrance'),
        descripcion: texto('El acceso a la explanada está en la av. La Cantuta, junto a la rotonda y la zona triangular. Allí terminó la Entrada y se instaló el escenario para la música en vivo.', 'The esplanade entrance is on Av. La Cantuta, by the roundabout and the triangular area. This is where the procession ended and a stage hosted live music.'),
        punto: accesoExplanadaCantuta,
      },
    ],
    fuentes: [
      programa2026,
      { medio: 'Municipalidad Provincial de Cajamarca, vía Perú Travel', titulo: 'Programa oficial de 2024 usado como referencia para las calles intermedias', url: 'https://www.ytuqueplanes.com/imagenes/images/files/Programa-CarnavaldeCajamarca-2024.pdf' },
      { medio: 'Agencia Andina', titulo: 'Crónica del ingreso desde Santa Elena al Qhapaq Ñan', url: 'https://andina.pe/agencia/noticia-carnaval-cajamarca-2026-se-engalana-con-concurso-patrullas-y-comparsas-1063181.aspx' },
      { medio: 'Cajamarca de Fiesta', titulo: 'Registro de la Entrada del Ño Carnavalón', url: 'https://www.youtube.com/watch?v=4iOH7qCSwj8' },
    ],
  },
  velorio: {
    fecha: '2026-02-17',
    offset: -1,
    titulo: texto('Velorio del Ño Carnavalón', 'Wake of Ño Carnavalón'),
    enlace: texto('Así fue el Velorio de 2026', 'Explore the 2026 Wake'),
    descripcion: texto('El Qhapaq Ñan recibió el velorio. Las viudas de los barrios interpretaron su despedida del Rey Momo con humor.', 'The wake took place at Qhapaq Ñan. The neighborhood widows performed a humorous farewell to King Momo.'),
    mapa: texto('Cómo llegar al Velorio', 'How to reach the wake'),
    inicio: texto('Acceso', 'Access'),
    fin: texto('Qhapaq Ñan', 'Qhapaq Ñan'),
    aproximados: [],
    notaMapa: texto('El trazo indica un acceso de referencia al complejo desde la av. Pachacútec.', 'The line shows a suggested approach to the complex from Av. Pachacútec.'),
    marco: { izquierda: 584, arriba: 364, ancho: 74, alto: 78 },
    color: '#a3e2d5', fondo: '#e9f2ef', acento: '#285c60',
    lugares: [
      {
        id: 'qhapaq-nan', nombre: texto('Complejo Qhapaq Ñan', 'Qhapaq Ñan complex'), motivo: texto('Velorio y concurso de viudas', 'Wake and widows’ contest'),
        calles: texto('Av. Pachacútec y Alameda de los Incas', 'Av. Pachacútec and Alameda de los Incas'),
        descripcion: texto('El público se reunió en el complejo para acompañar al Ño. Tanto el velorio como el concurso de viudas se celebraron allí esa noche.', 'People gathered at the complex to say goodbye to Ño. The wake and the widows’ contest both took place here that night.'),
        punto: qhapaq,
      },
    ],
    fuentes: [
      programa2026,
      { medio: 'Agencia Andina', titulo: 'Horario anunciado del velorio en el Qhapaq Ñan', url: cronicaCorso },
      { medio: 'Agencia Andina', titulo: 'Crónica y resultados del concurso de viudas', url: cronicaVelorio },
    ],
  },
  entierro: {
    fecha: '2026-02-18',
    offset: 0,
    titulo: texto('Entierro del Ño Carnavalón', 'Burial of Ño Carnavalón'),
    enlace: texto('Así fue el Entierro de 2026', 'Explore the 2026 Burial'),
    descripcion: texto('El cortejo se anunció desde Chontapaccha hacia Los Baños del Inca, donde se leyó el testamento y se despidió al Rey Momo.', 'The procession was announced from Chontapaccha to Los Baños del Inca, where King Momo’s will was read as part of the farewell.'),
    mapa: texto('Recorrido del Entierro', 'Burial procession route'),
    inicio: texto('Chontapaccha', 'Chontapaccha'),
    fin: texto('Los Baños del Inca', 'Los Baños del Inca'),
    aproximados: [5],
    notaMapa: texto('El trazado sigue las calles del programa municipal. La línea discontinua señala el acceso aproximado a la explanada de Los Baños del Inca.', 'The route follows the streets in the municipal program. The dashed stretch indicates the approximate approach to the Los Baños del Inca esplanade.'),
    marco: { izquierda: 150, arriba: 146, ancho: 990, alto: 350 },
    color: '#f8c78e', fondo: '#faf0df', acento: '#8c491f',
    lugares: [
      {
        id: 'chontapaccha', nombre: texto('Chontapaccha', 'Chontapaccha'), motivo: texto('El inicio del cortejo', 'Procession start'),
        calles: texto('Jr. Santa Rosa y av. 13 de Julio', 'Jr. Santa Rosa and Av. 13 de Julio'),
        descripcion: texto('La salida del féretro se anunció para las 10 a. m. desde el barrio, acompañado por las viudas elegidas la noche anterior.', 'The procession was scheduled to leave the neighborhood at 10 a.m., accompanied by the widows chosen the night before.'),
        punto: [-78.52486, -7.15012],
      },
      {
        id: 'plaza-de-armas', nombre: texto('Plaza de Armas', 'Plaza de Armas'), motivo: texto('Por el centro histórico', 'Through the historic center'),
        calles: texto('Jr. del Comercio, Plaza de Armas y jr. Dos de Mayo', 'Jr. del Comercio, Plaza de Armas and Jr. Dos de Mayo'),
        descripcion: texto('La plaza fue uno de los puntos de paso anunciados para quienes querían despedir al Ño Carnavalón en Cajamarca.', 'The square was an announced viewpoint for the public to bid Ño Carnavalón farewell in Cajamarca.'),
        punto: [-78.51702, -7.15738],
      },
      {
        id: 'los-heroes', nombre: texto('Amalia Puga y Los Héroes', 'Amalia Puga and Los Héroes'), motivo: texto('La salida del centro', 'Leaving the historic center'),
        calles: texto('Jr. Amalia Puga y av. de Los Héroes', 'Jr. Amalia Puga and Av. de Los Héroes'),
        descripcion: texto('Tras la plaza, el cortejo siguió hacia la plazuela Bolognesi para tomar la av. Atahualpa.', 'After the square, the route continued toward Plazuela Bolognesi to join Av. Atahualpa.'),
        punto: [-78.51258, -7.16169],
      },
      {
        id: 'atahualpa', nombre: texto('Av. Atahualpa', 'Av. Atahualpa'), motivo: texto('Camino a Los Baños', 'Toward Los Baños'),
        calles: texto('Av. Atahualpa y carretera a Los Baños del Inca', 'Av. Atahualpa and the road to Los Baños del Inca'),
        descripcion: texto('El tramo más largo conectó Cajamarca con el distrito de Los Baños del Inca, rumbo al acto de despedida.', 'This was the longest section from Cajamarca to the district of Los Baños del Inca, where the farewell took place.'),
        punto: [-78.48917, -7.16537],
      },
      {
        id: 'banos-del-inca', nombre: texto('Los Baños del Inca', 'Los Baños del Inca'), motivo: texto('El testamento y la despedida', 'The will and farewell'),
        calles: texto('Av. Manco Cápac y acceso a la explanada', 'Av. Manco Cápac and approach to the esplanade'),
        descripcion: texto('En el distrito se celebró el acto final, con la lectura satírica del testamento y la despedida del personaje.', 'The closing ceremony was held in the district, with a satirical reading of the will and a farewell to the carnival figure.'),
        punto: [-78.46479, -7.1622],
      },
    ],
    fuentes: [
      programa2026,
      { medio: 'Municipalidad Provincial de Cajamarca, vía Perú Travel', titulo: 'Referencia de acceso por la av. Manco Cápac en el programa de 2023', url: 'https://www.ytuqueplanes.com/imagenes/images/files/Programa-Carnavales-Cajamarca-2023.pdf' },
      { medio: 'Agencia Andina', titulo: 'Salida desde Chontapaccha y lectura del testamento en Los Baños del Inca', url: cronicaVelorio },
      { medio: 'Agencia Andina', titulo: 'Paso anunciado por la Plaza de Armas', url: cronicaCorso },
      { medio: 'Catequil Televisión', titulo: 'Transmisión del acto de despedida en Los Baños del Inca', url: 'https://www.youtube.com/watch?v=jNu7WAY4Vko' },
    ],
  },
} satisfies Record<string, Jornada>;

export type Jornada2026 = keyof typeof jornadas2026;
export const diasConFicha = Object.keys(jornadas2026) as Jornada2026[];
export const claveJornada = (dia: Jornada2026): `${Jornada2026}-2026` => `${dia}-2026`;
