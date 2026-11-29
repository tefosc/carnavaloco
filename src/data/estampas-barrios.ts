import type { Idioma } from '../i18n/rutas';

export const referenciasEstampas = {
  municipal: {
    medio: 'Municipalidad Provincial de Cajamarca',
    url: 'https://www.gob.pe/institucion/municajamarca/noticias/829736-ectores-rbanos-onforman-omisiones-el',
  },
  fiestas: {
    medio: 'Andina · Fiestas de los barrios',
    url: 'https://andina.pe/agencia/noticia-asi-vivio-cajamarca-inicio-su-tradicional-carnaval-742741.aspx',
  },
  lemas: {
    medio: 'Andina · Lemas y comparsas',
    url: 'https://andina.pe/agencia/noticia-que-claves-hacen-cajamarca-emblema-del-carnaval-peruano-y-elementos-destacan-1059896.aspx',
  },
  merced: {
    medio: 'Andina · Reinado 2026',
    url: 'https://andina.pe/agencia/noticia-cajamarca-coronan-a-daniela-reano-como-reina-del-tradicional-carnaval-cajamarquino-2026-1061543.aspx',
  },
  sanvicente: {
    medio: 'Andina · Reinado 2024',
    url: 'https://andina.pe/ingles/noticia-en-renida-competencia-cajamarca-eligio-a-su-reina-los-carnavales-2024-972196.aspx',
  },
  musica: {
    medio: 'Andina · Música del carnaval',
    url: 'https://andina.pe/agencia/noticia-carnaval-cajamarca-conoce-los-personajes-y-musica-protagonistas-esta-festividad-973754.aspx',
  },
  mirador: {
    medio: 'MINCETUR · Mirador de Santa Apolonia',
    url: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=637',
  },
  puquio: {
    medio: 'Wilson Izquierdo González · Entre gradientes y travesías, p. 26',
    url: 'https://www.cajamarca-sucesos.com/literatura/Libros%20virtuales/wilson_izquierdo_entre_gradientes_y_travesias.pdf',
  },
  sanjose: {
    medio: 'Barrio San José de Cajamarca',
    url: 'https://sanjose1683.wixsite.com/website',
  },
};

interface Estampa {
  titulo: Record<Idioma, string>;
  origen: Record<Idioma, string>;
  paleta: Record<Idioma, string>;
  relato?: Record<Idioma, string> & { fuente: keyof typeof referenciasEstampas };
  fuente: keyof typeof referenciasEstampas;
}

export const estampasBarrios: Record<string, Estampa> = {
  'san-sebastian': {
    titulo: { es: 'Jarra de chicha y panes', en: 'Chicha jug and bread' },
    origen: {
      es: 'El barrio celebra el Festival de la Chicha y el Pan. Por eso la estampa reúne una jarra servida y dos panes dorados, los mismos protagonistas de su lema',
      en: 'The neighborhood celebrates the Chicha and Bread Festival. The filled jug and two golden loaves bring its motto to the page',
    },
    paleta: {
      es: 'Elegimos verde por las hojas pintadas en la jarra y ámbar por la corteza del pan.',
      en: 'We chose green for the leaves painted on the jug and amber for the bread crust.',
    },
    fuente: 'fiestas',
  },
  'san-jose': {
    relato: {
      es: 'El barrio cuenta que sus caminantes se ganaron fama de valientes cuando San José aún era pequeño. «Cuna de artistas» recuerda a sus músicos, poetas y pintores.',
      en: 'The neighborhood recalls that its marchers earned a reputation for bravery when San José was still small. “Cradle of artists” honors its musicians, poets and painters.',
      fuente: 'sanjose',
    },
    titulo: { es: 'Guitarra con cintas', en: 'Guitar with ribbons' },
    origen: {
      es: 'La guitarra interpreta la «cuna de artistas» de su lema. Las cintas la visten para salir en comparsa',
      en: 'The guitar takes its cue from the “cradle of artists” in the neighborhood motto. Ribbons dress it for the parade',
    },
    paleta: {
      es: 'El naranja recoge la madera de la guitarra y el coral acompaña sus cintas.',
      en: 'Orange picks up the wood of the guitar and coral echoes its ribbons.',
    },
    fuente: 'lemas',
  },
  'san-pedro': {
    titulo: { es: 'Ramo de San Pedro', en: 'Bouquet of San Pedro' },
    origen: {
      es: 'El ramo nace de las flores que el barrio canta en su lema. Las reunimos como un regalo de carnaval',
      en: 'The bouquet comes from the flowers celebrated in the neighborhood motto, gathered here as a Carnival gift',
    },
    paleta: {
      es: 'El turquesa deja respirar las hojas y el coral recoge las flores del ramo.',
      en: 'Turquoise gives the foliage room and coral picks up the blossoms.',
    },
    fuente: 'lemas',
  },
  cumbemayo: {
    titulo: { es: 'Tarola en flor', en: 'Flowering snare drum' },
    origen: {
      es: 'La flor recuerda el lema «la flor del Cumbe». La tarola acompaña las coplas del carnaval',
      en: 'The flower recalls the motto “flower of the Cumbe.” The snare drum accompanies Carnival verses',
    },
    paleta: {
      es: 'El rosa prolonga la flor más allá del marco y la tinta oscura perfila la tarola.',
      en: 'Pink carries the flower beyond the frame and dark ink outlines the drum.',
    },
    fuente: 'lemas',
  },
  'pueblo-nuevo': {
    titulo: { es: 'Carro de flores', en: 'Flower-covered float' },
    origen: {
      es: 'Pueblo Nuevo integró la comisión del Corso en 2024. Lo dibujamos como un carro vestido de flores',
      en: 'Pueblo Nuevo served on the 2024 Grand Parade committee. We pictured a parade float dressed in flowers',
    },
    paleta: {
      es: 'El fondo naranja claro recoge los pétalos dorados y deja destacar el follaje.',
      en: 'Pale orange echoes the golden petals and sets off the foliage.',
    },
    fuente: 'municipal',
  },
  chontapaccha: {
    relato: {
      es: 'Wilson Izquierdo recuerda que, con el paso de los carnavales, los vecinos empezaron a llamar así al puquio, el manantial del barrio.',
      en: 'Wilson Izquierdo recalls that, over many Carnivals, locals gave this name to the puquio, the neighborhood’s spring.',
      fuente: 'puquio',
    },
    titulo: { es: 'El manantial', en: 'The spring' },
    origen: {
      es: 'El agua que brota entre las piedras representa el puquio de Chontapaccha. En carnaval se celebra allí el baile del Manantial del Amor',
      en: 'The water flowing between the rocks represents Chontapaccha’s spring. The Spring of Love dance is held here at Carnival',
    },
    paleta: {
      es: 'Elegimos el azul del agua y un toque de ámbar para las flores de la orilla.',
      en: 'We chose water blue with a touch of amber for the flowers on the bank.',
    },
    fuente: 'fiestas',
  },
  'la-colmena': {
    titulo: { es: 'El testamento', en: 'The last will' },
    origen: {
      es: 'La Colmena integró la comisión del Entierro en 2024. El papel y la pluma evocan el testamento del Ño Carnavalón',
      en: 'La Colmena served on the 2024 burial committee. The paper and quill evoke Ño Carnavalón’s will',
    },
    paleta: {
      es: 'El amarillo recuerda el papel del testamento. El rosa hace resaltar la pluma.',
      en: 'Yellow recalls the paper of the will. Pink brings out the quill.',
    },
    fuente: 'municipal',
  },
  'la-merced': {
    titulo: { es: 'Corona en raso', en: 'Crown on satin' },
    origen: {
      es: 'La corona sobre raso recoge un orgullo del barrio. En 2026 su representante, Daniela Reaño, fue coronada reina del carnaval',
      en: 'The crown on satin recalls a point of local pride. In 2026 the neighborhood’s representative, Daniela Reaño, became Carnival Queen',
    },
    paleta: {
      es: 'El amarillo toma el dorado de la corona y el rosa recoge el raso que la sostiene.',
      en: 'Yellow echoes the gold of the crown and pink picks up the satin beneath it.',
    },
    fuente: 'merced',
  },
  'pueblo-libre': {
    titulo: { es: 'Campana y pregón', en: 'Bell and proclamation' },
    origen: {
      es: 'Pueblo Libre participó en la comisión del Bando de 2024. Una campana y un pregón enrollado anuncian la fiesta en la estampa',
      en: 'Pueblo Libre helped organize the 2024 Bando. A bell and a rolled proclamation announce the festivities in the print',
    },
    paleta: {
      es: 'El turquesa contrasta con el metal de la campana y el coral recoge su cinta.',
      en: 'Turquoise sets off the metal bell and coral echoes its ribbon.',
    },
    fuente: 'municipal',
  },
  'san-antonio': {
    titulo: { es: 'Velas de la vigilia', en: 'Vigil candles' },
    origen: {
      es: 'San Antonio integró la comisión del Velorio de 2024. Las velas encendidas representan la vigilia por el Ño',
      en: 'San Antonio served on the 2024 wake committee. The burning candles represent the vigil for Ño Carnavalón',
    },
    paleta: {
      es: 'El fondo rosa recoge las flores al pie de las velas y el violeta acompaña la cera.',
      en: 'Pink picks up the flowers at the foot of the candles and violet echoes the wax.',
    },
    fuente: 'municipal',
  },
  'las-torrecitas': {
    titulo: { es: 'Corneta del Bando', en: 'Proclamation horn' },
    origen: {
      es: 'Las Torrecitas integró la comisión del Bando en 2024. La corneta ilustra la llamada a la fiesta',
      en: 'Las Torrecitas served on the 2024 Bando committee. The horn illustrates the call to Carnival',
    },
    paleta: {
      es: 'El verde separa la silueta de la corneta del fondo y el ámbar repite el latón.',
      en: 'Green sets off the horn’s outline and amber echoes its brass.',
    },
    fuente: 'municipal',
  },
  'santa-elena': {
    titulo: { es: 'Huellas de pintura', en: 'Painted handprints' },
    origen: {
      es: 'Santa Elena recibe al Ño Carnavalón. Para recordar la Entrada, dibujamos dos manos que dejaron pintura en el papel',
      en: 'Santa Elena welcomes Ño Carnavalón. Two painted handprints recall the opening day',
    },
    paleta: {
      es: 'El rosa del fondo prolonga las manchas de pintura de la estampa.',
      en: 'Pink carries the painted handprints into the background.',
    },
    fuente: 'municipal',
  },
  'san-martin': {
    titulo: { es: 'Cuaderno de coplas', en: 'Carnival songbook' },
    origen: {
      es: 'San Martín participó en la comisión de Coplas en 2024. El cuaderno abierto imagina dónde un coplero apuntaría sus versos',
      en: 'San Martín served on the 2024 Carnival verse committee. The open notebook imagines where a singer might jot down verses',
    },
    paleta: {
      es: 'El azul enfría el fondo para que destaque el papel cálido del cuaderno.',
      en: 'Blue cools the background so the warm paper stands out.',
    },
    fuente: 'municipal',
  },
  mollepampa: {
    titulo: { es: 'Cintas del Landaruto', en: 'Landaruto ribbons' },
    origen: {
      es: 'En Mollepampa se celebra el Landaruto, el primer corte de cabello. Las tijeras y las cintas cuentan ese momento',
      en: 'Mollepampa celebrates the Landaruto, a child’s first haircut. The scissors and ribbons depict that moment',
    },
    paleta: {
      es: 'El naranja claro recoge el brillo cálido de las tijeras y el coral, sus cintas.',
      en: 'Pale orange echoes the warm sheen of the scissors and coral their ribbons.',
    },
    fuente: 'fiestas',
  },
  'san-vicente': {
    titulo: { es: 'Banda de la reina', en: 'Queen’s sash' },
    origen: {
      es: 'La representante de San Vicente ganó el reinado de 2024. La banda bordada recuerda esa edición del carnaval',
      en: 'San Vicente’s representative won the 2024 Carnival crown. The embroidered sash recalls that edition',
    },
    paleta: {
      es: 'El azul hace resaltar la banda roja y el ámbar recoge su bordado dorado.',
      en: 'Blue brings out the red sash and amber picks up the gold embroidery.',
    },
    fuente: 'sanvicente',
  },
  'el-estanco': {
    titulo: { es: 'Afiche del carnaval', en: 'Carnival poster' },
    origen: {
      es: 'El Estanco participó en la comisión de Promoción de 2024. La estampa imagina un afiche para anunciar el carnaval',
      en: 'El Estanco helped promote the 2024 Carnival. The print imagines a poster announcing the festivities',
    },
    paleta: {
      es: 'El turquesa hace destacar el sol naranja del afiche y el coral recoge sus rayos.',
      en: 'Turquoise sets off the orange sun on the poster and coral echoes its rays.',
    },
    fuente: 'municipal',
  },
  lucmacucho: {
    titulo: { es: 'El taller del carro', en: 'Float maker’s workshop' },
    origen: {
      es: 'Lucmacucho integró la comisión del Corso en 2024. La estampa mira al taller y a las manos que dan forma al carro',
      en: 'Lucmacucho served on the 2024 Grand Parade committee. The print looks inside the workshop where a float takes shape',
    },
    paleta: {
      es: 'El verde prolonga los tonos de la pieza que pinta el artesano en el taller.',
      en: 'Green echoes the piece the maker is painting in the workshop.',
    },
    fuente: 'municipal',
  },
  'la-florida': {
    titulo: { es: 'Bienvenida al Ño', en: 'Welcoming Ño Carnavalón' },
    origen: {
      es: 'La Florida integró la comisión de la Entrada en 2024. El rostro sonriente del Ño recuerda al personaje que llega ese sábado',
      en: 'La Florida served on the 2024 opening parade committee. Ño Carnavalón’s smiling face recalls his Saturday arrival',
    },
    paleta: {
      es: 'El amarillo del perfil recoge la luz del sombrero y destaca la cara del Ño.',
      en: 'Yellow picks up the light on the hat and brings out Ño Carnavalón’s face.',
    },
    fuente: 'municipal',
  },
  'nuevo-cajamarca': {
    titulo: { es: 'Globos de agua', en: 'Water balloons' },
    origen: {
      es: 'Nuevo Cajamarca participó en la comisión de Globeadas de 2024. Los globos llenos de agua están a punto de salir volando',
      en: 'Nuevo Cajamarca served on the 2024 water-balloon festivities committee. The filled balloons are ready to fly',
    },
    paleta: {
      es: 'El rosa toma uno de los globos y deja que el azul del agua destaque.',
      en: 'Pink picks up one balloon and sets off the blue of the water.',
    },
    fuente: 'municipal',
  },
  urubamba: {
    titulo: { es: 'La coronación', en: 'The coronation' },
    origen: {
      es: 'Urubamba integró la comisión del Reinado de 2024. Dos manos levantan la corona en el momento de la coronación',
      en: 'Urubamba served on the 2024 Carnival queen committee. Two hands lift the crown at the moment of coronation',
    },
    paleta: {
      es: 'El naranja cálido acompaña el oro de la corona y el coral recoge las cintas.',
      en: 'Warm orange complements the golden crown and coral echoes the ribbons.',
    },
    fuente: 'municipal',
  },
  'la-tulpuna': {
    titulo: { es: 'Caja y flauta', en: 'Drum and flute' },
    origen: {
      es: 'La caja y la flauta son una interpretación de la música del carnaval cajamarquino para esta colección',
      en: 'The drum and flute are an interpretation of Cajamarca Carnival music made for this collection',
    },
    paleta: {
      es: 'El azul contrasta con los tonos de madera y cuero de los instrumentos.',
      en: 'Blue contrasts with the wood and hide of the instruments.',
    },
    fuente: 'musica',
  },
  'samana-cruz': {
    titulo: { es: 'La voz de la fiesta', en: 'Spreading the word' },
    origen: {
      es: 'Samana Cruz participó en la comisión de Promoción de 2024. El megáfono representa el trabajo de hacer llegar la invitación',
      en: 'Samana Cruz helped promote the 2024 Carnival. The megaphone represents getting the invitation out',
    },
    paleta: {
      es: 'El verde claro deja destacar la boca roja del megáfono sobre el papel.',
      en: 'Pale green sets off the red mouth of the megaphone.',
    },
    fuente: 'municipal',
  },
  'la-paccha': {
    titulo: { es: 'Sombrero de viuda', en: 'Mourner’s hat' },
    origen: {
      es: 'La Paccha participó en la comisión del Velorio de 2024. El sombrero con velo y la vela representan a una viuda del Ño',
      en: 'La Paccha served on the 2024 wake committee. A veiled hat and candle represent one of Ño Carnavalón’s mourners',
    },
    paleta: {
      es: 'Elegimos un turquesa suave para distinguir el encaje oscuro sin perder su detalle.',
      en: 'Soft turquoise reveals the detail of the dark lace.',
    },
    fuente: 'municipal',
  },
  'villa-huacariz': {
    titulo: { es: 'Umsha de colores', en: 'The decorated umsha tree' },
    origen: {
      es: 'Villa Huacariz integró la comisión de Tradiciones en 2024. Elegimos una umsha cargada de regalos para ilustrar esa labor',
      en: 'Villa Huacariz served on the 2024 traditions committee. We chose a gift-laden umsha tree to illustrate that role',
    },
    paleta: {
      es: 'El amarillo ilumina la copa verde y el rosa recoge los regalos de las ramas.',
      en: 'Yellow brightens the green canopy and pink picks up the gifts in its branches.',
    },
    fuente: 'municipal',
  },
  'dos-de-mayo': {
    titulo: { es: 'Máscara de patrulla', en: 'Patrol mask' },
    origen: {
      es: 'Dos de Mayo participa con patrullas y comparsas. El cucurucho largo y la máscara de la estampa recuerdan ese desfile',
      en: 'Dos de Mayo takes part in the patrol and troupe parade. The tall pointed hat and mask recall the procession',
    },
    paleta: {
      es: 'El verde hace resaltar el cucurucho y el ámbar repite sus franjas.',
      en: 'Green sets off the pointed hat and amber repeats its stripes.',
    },
    fuente: 'lemas',
  },
  'santa-apolonia': {
    titulo: { es: 'Escalinata del cerro', en: 'Hillside steps' },
    origen: {
      es: 'La escalinata lleva la mirada hacia el mirador de Santa Apolonia. El dibujo interpreta el cerro que da nombre al barrio',
      en: 'The steps lead the eye up to the Santa Apolonia viewpoint. The print depicts the hill that gives the neighborhood its name',
    },
    paleta: {
      es: 'El verde recoge la vegetación de la ladera y el ámbar acompaña la piedra de los peldaños.',
      en: 'Green picks up the hillside foliage and amber complements the stone steps.',
    },
    fuente: 'mirador',
  },
};

export function imagenDeBarrio(id: string) {
  return '/estampas-barrios/' + id + '.webp';
}
