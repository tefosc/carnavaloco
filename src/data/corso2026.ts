const croquis = 'https://elcomercio.pe/somos/viajes/carnaval-de-cajamarca-2026-fechas-y-espacios-clave-para-disfrutar-la-fiesta-mas-alegre-del-peru-noticia/';
const cronica = 'https://andina.pe/agencia/noticia-carnaval-cajamarca-multitudinario-corso-deslumbro-mas-siete-horas-qhapaq-nan-1063364.aspx';
const video = 'https://www.youtube.com/watch?v=vqu0Y7j3RMk';

export const fuentesCorso2026 = [
  { medio: 'Municipalidad Provincial de Cajamarca, vía El Comercio', titulo: 'Croquis municipal del Gran Corso', url: croquis },
  { medio: 'Agencia Andina', titulo: 'Crónica del Gran Corso en el Qhapaq Ñan', url: cronica },
  { medio: 'Panorama Cajamarquino', titulo: 'Anuncio del recorrido y referencia del Cruce del Higo', url: 'https://www.diariogrupopanorama.com/wp-content/uploads/2026/02/CM_05-02-26_24PAG-comprimido.pdf' },
  { medio: 'Cajamarca de Fiesta', titulo: 'Registro del desfile de carros alegóricos y reinas', url: video },
];

export const corso2026 = {
  fecha: '2026-02-16',
  titulo: 'Gran Corso 2026',
  es: {
    fechaVisible: 'Lunes 16 de febrero de 2026',
    descripcion: 'El día en que los carros alegóricos, las reinas y las comparsas recorrieron Cajamarca.',
    enlace: 'Así fue el Corso 2026',
    mapa: 'Recorrido del Corso',
    ruta: 'Los cinco sectores',
    inicio: 'Inicio',
    fin: 'Fin',
    sectores: ['Carretera a Baños del Inca', 'Av. de Los Incas', 'Jr. El Inca', 'Av. La Cantuta', 'Av. Atahualpa'],
    notaMapa: 'Trazado orientativo basado en el croquis municipal de 2026. El último tramo pasó por la av. Atahualpa, en la zona del Cruce del Higo y el Óvalo Musical.',
    dondeVer: 'Dónde ver el Corso',
    paradas: {
      'qhapaq-nan': {
        titulo: 'Qhapaq Ñan',
        motivo: 'Para ir en familia',
        resumen: 'En esta zona se instalaron graderías para el público en 2026.',
        detalle: 'La av. de Los Incas pasa junto al complejo y al coliseo. Si buscas asiento para otra edición, comprueba primero qué graderías están habilitadas y cómo se accede.',
      },
      'jiron-el-inca': {
        titulo: 'Jr. El Inca',
        motivo: 'Para ver pasar las comparsas',
        resumen: 'El desfile cruzó el tramo entre la av. de Los Incas y La Cantuta.',
        detalle: 'En este tramo recto, busca un punto habilitado para ver de cerca el vestuario y las formaciones de las comparsas.',
      },
      'la-cantuta': {
        titulo: 'Giro hacia La Cantuta',
        motivo: 'Para fotos y video',
        resumen: 'Desde unos metros después del giro puedes ver los carros de frente y de perfil.',
        detalle: 'Busca un punto habilitado para el público en la av. La Cantuta, al salir del jirón El Inca. Desde ese ángulo puedes encuadrar el carro completo y a la reina al pasar.',
      },
      'el-tecnologico': {
        titulo: 'Carretera a Baños del Inca',
        motivo: 'Para ver a los primeros en pasar',
        resumen: 'El Tecnológico sirve de referencia en el primer sector.',
        detalle: 'Busca un punto habilitado después del arranque, en el tramo de la carretera cercano al Tecnológico. Desde allí puedes ver a las primeras delegaciones antes de que lleguen al Qhapaq Ñan.',
      },
      'atahualpa': {
        titulo: 'Av. Atahualpa',
        motivo: 'Para ver el tramo final',
        resumen: 'Después de La Cantuta, los carros volvieron a la av. Atahualpa.',
        detalle: 'Si quieres ver las últimas delegaciones, busca un lugar habilitado antes de la zona del Cruce del Higo y el Óvalo Musical, donde terminó el desfile.',
      },
    },
    notaEdicion: 'Estos lugares corresponden a 2026. Los accesos y las graderías pueden cambiar en cada edición.',
    archivo: 'Ver la edición 2026',
    fuentes: 'Fuentes del Corso 2026',
  },
  en: {
    fechaVisible: 'Monday, February 16, 2026',
    descripcion: 'The day floats, carnival queens, and dance troupes paraded through Cajamarca.',
    enlace: 'Explore the 2026 Gran Corso',
    mapa: 'Gran Corso route',
    ruta: 'The five sections',
    inicio: 'Start',
    fin: 'Finish',
    sectores: ['Road to Baños del Inca', 'Av. de Los Incas', 'Jr. El Inca', 'Av. La Cantuta', 'Av. Atahualpa'],
    notaMapa: 'Approximate route based on the 2026 municipal map. The final section followed Av. Atahualpa, in the area around Cruce del Higo and Óvalo Musical.',
    dondeVer: 'Where to watch the parade',
    paradas: {
      'qhapaq-nan': {
        titulo: 'Qhapaq Ñan',
        motivo: 'For families',
        resumen: 'Temporary spectator stands were set up here in 2026.',
        detalle: 'Av. de Los Incas passes the complex and its arena. If you want a seat at a future parade, check which stands are open and how to get in.',
      },
      'jiron-el-inca': {
        titulo: 'Jr. El Inca',
        motivo: 'To watch the dance troupes',
        resumen: 'The parade followed this stretch between Av. de Los Incas and La Cantuta.',
        detalle: 'Look for a designated viewing spot along this straight stretch for a closer look at the costumes and dance formations.',
      },
      'la-cantuta': {
        titulo: 'Turn onto La Cantuta',
        motivo: 'For photos and video',
        resumen: 'Just past the turn, you can see the floats head-on and then from the side.',
        detalle: 'Look for a designated viewing spot on Av. La Cantuta after the turn from Jr. El Inca. That angle lets you frame the whole float and its queen as they pass.',
      },
      'el-tecnologico': {
        titulo: 'Road to Baños del Inca',
        motivo: 'To catch the first groups',
        resumen: 'The technical institute is a landmark in the first section.',
        detalle: 'Look for a designated viewing spot past the start, on the stretch near the technical institute. You can see the first groups before they reach Qhapaq Ñan.',
      },
      'atahualpa': {
        titulo: 'Av. Atahualpa',
        motivo: 'To see the final stretch',
        resumen: 'After La Cantuta, the floats returned to Av. Atahualpa.',
        detalle: 'To see the last groups, look for a designated viewing spot before Cruce del Higo and Óvalo Musical, the area where the parade ended.',
      },
    },
    notaEdicion: 'These locations are from 2026. Access and spectator stands may change for future parades.',
    archivo: 'Explore the 2026 edition',
    fuentes: 'Sources for the 2026 Gran Corso',
  },
};
