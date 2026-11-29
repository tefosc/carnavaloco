export const fuentesBando2026 = [
  {
    titulo: 'El Bando Carnavalesco de 2026 en imágenes',
    medio: 'CaxaPe',
    url: 'https://caxa.pe/eventos/cajamarca-bando-carnavalesco-carnavales-2026/',
  },
  {
    titulo: 'El Bando de 2026 en el centro histórico',
    medio: 'Agencia Andina',
    url: 'https://andina.pe/agencia/noticia-cajamarca-inicio-tradicional-carnaval-multitudinario-y-colorido-bando-las-calles-1060621.aspx',
  },
  {
    titulo: 'Brigadas de salud en el Bando 2026',
    medio: 'Red Integrada de Salud Cajamarca',
    url: 'https://www.gob.pe/institucion/uescajamarca/noticias/1341663-brigadas-de-salud-presentes-en-las-activldades-carnestolendas-2026',
  },
  {
    titulo: 'Cajamarca inició el Carnaval 2026',
    medio: 'Gobierno Regional de Cajamarca',
    url: 'https://www.regioncajamarca.gob.pe/portal/noticias/det/11618',
  },
  {
    titulo: 'Descubre el centro histórico de Cajamarca',
    medio: 'Municipalidad Provincial de Cajamarca',
    url: 'https://www.gob.pe/25839-descubre-cajamarca-centro-historico-arquitectura-arqueologia-y-cultura',
  },
  {
    titulo: 'Casona Miguel Espinach',
    medio: 'Inventario de Recursos Turísticos, MINCETUR',
    url: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=12544',
  },
  {
    titulo: 'Plaza de Armas de Cajamarca',
    medio: 'Inventario de Recursos Turísticos, MINCETUR',
    url: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=2432',
  },
  {
    titulo: 'Plazuelas y alamedas de Cajamarca',
    medio: 'Cajamarca Sucesos',
    url: 'https://www.cajamarca-sucesos.com/cajamarca/plazuelas_y_alamaedas.htm',
  },
  {
    titulo: 'Iglesia y Convento de La Recoleta',
    medio: 'Inventario de Recursos Turísticos, MINCETUR',
    url: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=2427',
  },
];

const puntos = [
  { id: 'espinach', nombre: 'Casona Espinach', etiqueta: 'Espinach', lado: 'izquierda', color: 'amarillo', latitud: -7.15761, longitud: -78.51914 },
  { id: 'plaza', nombre: 'Plaza de Armas', etiqueta: 'Plaza de Armas', lado: 'derecha', color: 'turquesa', latitud: -7.15703, longitud: -78.51748 },
  { id: 'ovalo', nombre: 'Óvalo El Inca', etiqueta: 'El Inca', lado: 'izquierda', color: 'lila', latitud: -7.1585, longitud: -78.51085 },
  { id: 'recoleta', nombre: 'Plazuela La Recoleta', etiqueta: 'La Recoleta', lado: 'izquierda', color: 'rosa', latitud: -7.16122, longitud: -78.51313 },
] as const;

export const callesBando2026 = [
  { nombre: 'Jr. Junín', puntos: [[294, 325.6], [289.1, 322.3], [283.3, 318.3], [256.8, 300.8]] },
  { nombre: 'Jr. José Gálvez', puntos: [[256.8, 300.8], [270, 286]] },
  { nombre: 'Jr. del Comercio', puntos: [[270, 286], [282.7, 296.7], [294, 306.1], [299.6, 310.3], [318.8, 326]] },
  { nombre: 'Jr. Dos de Mayo', puntos: [[318.8, 326], [330, 311.9], [335.5, 305.8], [345.6, 294]] },
  { nombre: 'Jr. José Sabogal', puntos: [[345.6, 294], [357.5, 305.2], [367.5, 313.9], [382.1, 325.9], [391, 333.4]] },
  { nombre: 'Jr. El Inca', puntos: [[391, 333.4], [397.4, 333.6], [409.9, 335.5]] },
  { nombre: 'Av. El Maestro', puntos: [[409.9, 335.5], [401.7, 342.1], [390.9, 353.7], [378.4, 367.2], [375.1, 370.7]] },
] as const;

export const bando2026 = {
  fecha: '2026-01-24',
  puntos,
  es: {
    descripcion: 'Sigue a los barrios desde la Casona Espinach hasta La Recoleta. Elige dónde ver el desfile y qué hacer al llegar.',
    fechaVisible: 'Sábado 24 de enero de 2026',
    detalleFecha: 'Los horarios y el recorrido pueden cambiar en cada edición.',
    portada: 'Ver las paradas',
    preparar: 'Qué llevar',
    tituloMapa: 'Recorrido del Bando',
    notaMapa: 'Trazado orientativo de la edición 2026, reconstruido sobre las calles del centro.',
    norte: 'Norte',
    osm: '© OpenStreetMap y sus colaboradores',
    tituloParadas: 'Así fue el recorrido',
    tituloExperiencia: 'Cómo se vive el Bando',
    experiencia: 'El heraldo leyó el edicto que abrió el Carnaval. Las delegaciones de los barrios recorrieron el centro durante más de tres horas, acompañadas por bandas de músicos.',
    puntos: [
      {
        etapa: 'Salida',
        hora: 'Hacia las 10 a. m.',
        resumen: 'Para ver salir a los barrios.',
        historia: 'Las delegaciones salieron hacia José Gálvez y el jirón del Comercio. Llega temprano para escuchar a las bandas antes de la partida.',
      },
      {
        etapa: 'Paso por el centro',
        hora: null,
        resumen: 'Si tienes poco tiempo.',
        historia: 'Espera aquí para escuchar las trompetas y los bombos al paso de las delegaciones. El desfile sigue por Dos de Mayo y gira hacia José Sabogal.',
      },
      {
        etapa: 'Último giro',
        hora: null,
        resumen: 'Si llegas para el tramo final.',
        historia: 'Desde José Sabogal, el desfile toma el jirón El Inca y la avenida El Maestro. Puedes verlo desde un costado del óvalo.',
      },
      {
        etapa: 'Llegada',
        hora: 'Pasada la 1 p. m.',
        resumen: 'Para almorzar y escuchar música.',
        historia: 'San Sebastián recibió al desfile con el Festival de la Chicha y el Pan. Hubo frito cajamarquino y música en vivo.',
      },
    ],
    planes: [
      { icono: 'grupo', titulo: 'En familia', texto: 'Elijan una parada y acuerden un punto de encuentro.' },
      { icono: 'zapatilla', titulo: 'A pie', texto: 'Sal desde la Casona y guarda la mañana para el recorrido.' },
    ],
    tituloMochila: 'Qué llevar al Bando',
    mochila: [
      { icono: 'zapatilla', titulo: 'Zapatillas con agarre', texto: 'Para caminar por calles mojadas.' },
      { icono: 'paraguas', titulo: 'Poncho y muda seca', texto: 'Por la lluvia y el agua del carnaval.' },
      { icono: 'celular', titulo: 'Bolsa con cierre y batería', texto: 'Protege y carga el celular.' },
      { icono: 'agua', titulo: 'Agua, gorra y efectivo', texto: 'Protector solar y sencillo para los puestos.' },
    ],
    tituloCentro: 'Qué hacer en el centro',
    centro: [
      { titulo: 'Plaza de Armas', texto: 'Mira las fachadas de la Catedral y San Francisco.' },
      { titulo: 'Complejo Belén', texto: 'Combina el templo y los antiguos hospitales con el Cuarto del Rescate.' },
      { titulo: 'La Recoleta', texto: 'Visita la iglesia y el convento junto a la plazuela.' },
    ],
    barrio: 'Conoce el barrio San Sebastián',
    fuentes: 'Fuentes del Bando 2026',
    archivo: 'Ver la edición 2026',
    enlace: 'Así fue el Bando 2026',
  },
  en: {
    descripcion: 'Follow the neighborhood groups from Casona Espinach to La Recoleta. Pick where to watch and what to do afterward.',
    fechaVisible: 'Saturday, January 24, 2026',
    detalleFecha: 'The route and times can change each year.',
    portada: 'See the stops',
    preparar: 'What to bring',
    tituloMapa: 'Bando parade route',
    notaMapa: 'Approximate route for the 2026 edition, reconstructed on the streets of the city center.',
    norte: 'North',
    osm: '© OpenStreetMap contributors',
    tituloParadas: 'How the parade unfolded',
    tituloExperiencia: 'What the Bando is like',
    experiencia: 'A herald read the edict that opened Carnival. Neighborhood delegations then marched through the center for over three hours with local bands.',
    puntos: [
      {
        etapa: 'Start',
        hora: 'Around 10 a.m.',
        resumen: 'To watch the groups set off.',
        historia: 'Groups set off toward José Gálvez and Del Comercio streets. Arrive early to hear the bands before they set off.',
      },
      {
        etapa: 'Through the center',
        hora: null,
        resumen: 'If you’re short on time.',
        historia: 'Wait here for music and dancing. The parade continues along Dos de Mayo and turns onto José Sabogal.',
      },
      {
        etapa: 'Final turn',
        hora: null,
        resumen: 'If you’re catching the last stretch.',
        historia: 'From José Sabogal, the parade takes El Inca Street and El Maestro Avenue. Watch from the side of the roundabout.',
      },
      {
        etapa: 'Finish',
        hora: 'After 1 p.m.',
        resumen: 'For lunch and live music.',
        historia: 'San Sebastián welcomed the parade with the Chicha and Bread Festival. There was Cajamarca-style frito and live music.',
      },
    ],
    planes: [
      { icono: 'grupo', titulo: 'With family', texto: 'Pick one stop and agree on a meeting point.' },
      { icono: 'zapatilla', titulo: 'On foot', texto: 'Start at the Casona and set aside the morning.' },
    ],
    tituloMochila: 'What to bring to the Bando',
    mochila: [
      { icono: 'zapatilla', titulo: 'Shoes with grip', texto: 'For walking on wet streets.' },
      { icono: 'paraguas', titulo: 'Poncho and spare clothes', texto: 'For rain and carnival splashes.' },
      { icono: 'celular', titulo: 'Sealable bag and battery', texto: 'Keep your phone dry and charged.' },
      { icono: 'agua', titulo: 'Water, a hat and cash', texto: 'Pack sunscreen and change for stalls.' },
    ],
    tituloCentro: 'What to do downtown',
    centro: [
      { titulo: 'Plaza de Armas', texto: 'Look up at the cathedral and San Francisco church.' },
      { titulo: 'Belén complex', texto: 'Pair its church and former hospitals with the Ransom Room.' },
      { titulo: 'La Recoleta', texto: 'Visit the church and convent next to the square.' },
    ],
    barrio: 'Explore the San Sebastián neighborhood',
    fuentes: 'Sources for the 2026 Bando',
    archivo: 'Explore the 2026 edition',
    enlace: 'See how the 2026 Bando went',
  },
} as const;
