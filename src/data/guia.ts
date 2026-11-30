/**
 * Guía para quien viene de fuera: cómo llegar, altura y clima, qué llevar, reglas y
 * emergencias. Cada dato lleva su fuente. Los que salen de agregadores o de páginas
 * que no se pudieron leer completas van con `verificar: true`: la página los marca
 * para que el visitante los confirme.
 *
 * Revisado: 25 de noviembre de 2026. Los horarios, las aerolíneas y los precios
 * cambian cada año: revisar antes de cada carnaval.
 */
import type { Color } from './carnaval';
import type { Idioma } from '../i18n';

export const revisadoEn = '25 de noviembre de 2026';
export const revisadoEnEn = 'November 25, 2026';

export interface Fuente {
  medio: string;
  titulo: string;
  url: string;
  /** Fecha de la fuente, si la trae. */
  fecha?: string;
}

interface TextoConsejo {
  titulo: string;
  apuntes: [etiqueta: string, texto: string][];
  destacado?: { valor: string; prefijo?: string };
}

export interface Dato extends TextoConsejo {
  pieza: { id: string; es: string; en: string };
  en: TextoConsejo;
  fuenteDuracion?: Fuente;
  fuente?: Fuente;
  /** Fuente débil o no leída completa: el visitante debe confirmarlo. */
  verificar?: boolean;
}

export interface Seccion {
  id: string;
  titulo: string;
  intro: string;
  en: {
    titulo: string;
    intro: string;
  };
  color: Color;
  datos: Dato[];
}

const andina = (titulo: string, url: string, fecha?: string): Fuente => ({ medio: 'Andina', titulo, url, fecha });

export const secciones: Seccion[] = [
  {
    id: 'llegar',
    titulo: 'Cómo llegar',
    intro:
      'Cajamarca está en la sierra norte. Desde Lima se llega en avión o en bus; desde la costa norte, por carretera de montaña.',
    en: {
      titulo: 'Getting there',
      intro:
        'Cajamarca sits in Peru’s northern highlands. From Lima you can fly or take a bus; from the northern coast, you travel up a mountain highway.',
    },
    color: 'fucsia',
    datos: [
      {
        pieza: { id: 'vuelo', es: 'Vuelo desde Lima', en: 'Fly from Lima' },
        titulo: 'De Lima a Cajamarca en avión',
        destacado: { prefijo: 'Poco más de', valor: '1 hora' },
        apuntes: [
          ["Llegada", "El aeropuerto Mayor General FAP Armando Revoredo Iglesias queda en Baños del Inca, cerca de la ciudad."],
          ["Nota del MTC", "En julio de 2026, el Ministerio de Transportes y Comunicaciones declaró internacional este aeropuerto."],
        ],
        en: {
          titulo: 'Lima to Cajamarca by plane',
          destacado: { prefijo: 'Just over', valor: '1 hour' },
          apuntes: [
            ["Arrival", "Land at Mayor General FAP Armando Revoredo Iglesias Airport in Baños del Inca, near the city."],
            ["MTC notice", "In July 2026, Peru’s Ministry of Transport and Communications designated it an international airport."],
          ],
        },
        fuenteDuracion: {
          medio: 'SKY',
          titulo: 'Duración del vuelo directo de Lima a Cajamarca',
          url: 'https://www.skyairline.com/flights/es-pe/vuelos-desde-lima-a-cajamarca',
        },
        fuente: {
          medio: 'MTC',
          titulo: 'MTC declara al aeropuerto de Cajamarca como Aeropuerto Internacional del Perú',
          url: 'https://www.gob.pe/institucion/mtc/noticias/1419939-mtc-declara-al-aeropuerto-de-cajamarca-como-aeropuerto-internacional-del-peru',
          fecha: '16 de julio de 2026',
        },
      },
      {
        pieza: { id: 'aerolineas', es: 'Aerolíneas', en: 'Airlines' },
        titulo: 'Confirma tu vuelo con la aerolínea',
        apuntes: [
          ["Ruta Lima–Cajamarca", "LATAM, JetSMART y Star Perú operaban la ruta antes del regreso anunciado por SKY."],
          ["Anuncio de 2026", "SKY preveía siete vuelos semanales desde el 1 de septiembre. Consulta la oferta actual con la aerolínea."],
        ],
        en: {
          titulo: 'Check your flight with the airline',
          apuntes: [
            ["Lima–Cajamarca route", "LATAM, JetSMART and Star Perú operated this route before SKY announced its return."],
            ["2026 announcement", "SKY planned seven weekly flights starting September 1. Check current service directly with the airline."],
          ],
        },
        fuente: {
          medio: 'El Peruano',
          titulo: 'Aeropuerto de Cajamarca es declarado por el MTC Aeropuerto Internacional del Perú',
          url: 'https://elperuano.pe/noticia/300456-aeropuerto-de-cajamarca-es-declarado-por-el-mtc-aeropuerto-internacional-del-peru',
          fecha: '16 de julio de 2026',
        },
        verificar: true,
      },
      {
        pieza: { id: 'costa', es: 'Trujillo y Chiclayo', en: 'Trujillo & Chiclayo' },
        titulo: 'De Trujillo a Cajamarca en bus',
        destacado: { valor: '6 h 30 min a 8 h' },
        apuntes: [
          ["Desde Chiclayo", "Pregunta la duración a la empresa de bus. La guía no cuenta con un tiempo publicado."],
          ["Si vuelas", "Desde Trujillo o Chiclayo, la conexión que recoge la guía pasa por Lima."],
        ],
        en: {
          titulo: 'Trujillo to Cajamarca by bus',
          destacado: { valor: '6 hr 30 min to 8 hr' },
          apuntes: [
            ["From Chiclayo", "Ask the bus operator for the journey time. The guide has no published estimate."],
            ["If you fly", "The connection listed in the guide from either city goes via Lima."],
          ],
        },
        fuente: {
          medio: 'Bookaway',
          titulo: 'Bus de Trujillo a Cajamarca',
          url: 'https://www.bookaway.com/routes/peru/trujillo-to-cajamarca',
        },
        verificar: true,
      },
      {
        pieza: { id: 'bus', es: 'Bus desde Lima', en: 'Bus from Lima' },
        titulo: 'De Lima a Cajamarca en bus',
        destacado: { valor: '14 a 16 horas' },
        apuntes: [
          ["Empresas", "Civa, Móvil Bus y Transportes Línea cubren esta ruta."],
          ["Antes de salir", "Compra con tiempo. En carnaval se agotan los pasajes."],
        ],
        en: {
          titulo: 'Lima to Cajamarca by bus',
          destacado: { valor: '14 to 16 hours' },
          apuntes: [
            ["Operators", "Civa, Móvil Bus and Transportes Línea serve this route."],
            ["Before you leave", "Book ahead. Tickets sell out during carnival."],
          ],
        },
        fuente: {
          medio: 'Busbud',
          titulo: 'Buses de Lima a Cajamarca',
          url: 'https://www.busbud.com/en-gb/bus-lima-cajamarca/r/6mc5rp-6q8pjx',
        },
        verificar: true,
      },
      {
        pieza: { id: 'carretera', es: 'Estado de la vía', en: 'Road conditions' },
        titulo: 'Revisa la vía el día del viaje',
        apuntes: [
          ["Febrero", "Las lluvias pueden cortar la carretera. Sal con margen."],
          ["Antecedente de 2025", "Un derrumbe en la vía Cajamarca–Ciudad de Dios dejó decenas de vehículos varados. Ese día, el Gobierno Regional recomendó ir por Chilete, San Pablo y Porcón."],
        ],
        en: {
          titulo: 'Check the road on your travel day',
          apuntes: [
            ["February", "Rain can block the highway. Allow extra time."],
            ["In 2025", "A landslide on the Cajamarca–Ciudad de Dios road stranded dozens of vehicles. That day, regional authorities recommended going via Chilete, San Pablo and Porcón."],
          ],
        },
        fuente: andina(
          'Lluvias intensas provocan derrumbe en vía a Cajamarca y decenas de vehículos están varados',
          'https://andina.pe/agencia/noticia-lluvias-intensas-provocan-derrumbe-via-a-cajamarca-y-decenas-vehiculos-estan-varados-1020537.aspx',
          '28 de febrero de 2025',
        ),
      },
    ],
  },
  {
    id: 'alojamiento',
    titulo: 'Dónde quedarse',
    intro: 'Febrero de carnaval es la temporada más llena del año en Cajamarca.',
    en: {
      titulo: 'Where to stay',
      intro: 'Carnival February is the busiest time of the year in Cajamarca.',
    },
    color: 'amarillo',
    datos: [
      {
        pieza: { id: 'reserva', es: 'Cuándo reservar', en: 'When to book' },
        titulo: 'Reserva con meses de anticipación',
        destacado: { prefijo: 'Ocupación prevista en 2026', valor: '>90 %' },
        apuntes: [
          ["Días centrales de 2026", "La Dircetur esperaba unos 90 000 visitantes."],
          ["Centro histórico", "La previsión corresponde a los hoteles del centro histórico en esos días."],
        ],
        en: {
          titulo: 'Book months in advance',
          destacado: { prefijo: 'Expected occupancy in 2026', valor: '>90%' },
          apuntes: [
            ["Main days in 2026", "The regional tourism office expected around 90,000 visitors."],
            ["Historic center", "The estimate covers hotels in the historic center on those dates."],
          ],
        },
        fuente: andina(
          'Cajamarca prevé arribo de más de 90 000 turistas en días centrales del tradicional carnaval',
          'https://andina.pe/agencia/noticia-cajamarca-preve-arribo-mas-90000-turistas-dias-centrales-tradicional-carnaval-1060272.aspx',
          '22 de enero de 2026',
        ),
      },
      {
        pieza: { id: 'hospedaje', es: 'Fuera del centro', en: 'Outside downtown' },
        titulo: 'Baños del Inca, Llacanora o Jesús',
        apuntes: [
          ["Si el centro se llena", "La Dircetur recomienda estas tres localidades cercanas para alojarse."],
          ["Camping", "Está prohibido acampar en canchas deportivas."],
        ],
        en: {
          titulo: 'Baños del Inca, Llacanora or Jesús',
          apuntes: [
            ["If downtown fills up", "The regional tourism office recommends these three nearby towns for accommodation."],
            ["Camping", "Camping on sports fields is prohibited."],
          ],
        },
        fuente: andina(
          'Cajamarca prevé arribo de más de 90 000 turistas en días centrales del tradicional carnaval',
          'https://andina.pe/agencia/noticia-cajamarca-preve-arribo-mas-90000-turistas-dias-centrales-tradicional-carnaval-1060272.aspx',
          '22 de enero de 2026',
        ),
      },
    ],
  },
  {
    id: 'altura',
    titulo: 'Altura y clima',
    intro: 'La ciudad está a más de 2 700 metros y febrero es de lluvias: lleva abrigo e impermeable.',
    en: {
      titulo: 'Altitude & weather',
      intro: 'The city sits above 2,700 meters (8,900 ft) and February is rainy: pack warm layers and rain gear.',
    },
    color: 'turquesa',
    datos: [
      {
        pieza: { id: 'altitud', es: 'Altitud', en: 'Elevation' },
        titulo: 'Altitud de Cajamarca',
        destacado: { prefijo: 'Alrededor de', valor: '2 700 m' },
        apuntes: [
          ["Según el punto de medición", "Wikipedia sitúa la ciudad a 2 750 m. El Banco Central de Reserva registró 2 720 m en 2007."],
        ],
        en: {
          titulo: 'Elevation of Cajamarca',
          destacado: { prefijo: 'Around', valor: '2,700 m' },
          apuntes: [
            ["Measurement points", "Wikipedia gives 2,750 m for the city. Peru’s central bank reported 2,720 m in 2007."],
          ],
        },
        fuente: {
          medio: 'Wikipedia',
          titulo: 'Cajamarca',
          url: 'https://es.wikipedia.org/wiki/Cajamarca',
        },
      },
      {
        pieza: { id: 'clima', es: 'Clima en febrero', en: 'February weather' },
        titulo: 'Mínima y máxima medias en febrero',
        destacado: { prefijo: 'Aproximadamente', valor: '7 a 20 °C' },
        apuntes: [
          ["Temporada de lluvias", "De diciembre a marzo. En febrero caen unos 111 mm."],
          ["Referencia", "Son promedios de un modelo climático, no un pronóstico de SENAMHI."],
        ],
        en: {
          titulo: 'Average February low and high',
          destacado: { prefijo: 'About', valor: '7 to 20 °C' },
          apuntes: [
            ["Rainy season", "December to March. February gets about 111 mm of rain. The average low and high are about 45 and 68 °F."],
            ["Climate reference", "These are climate-model averages rather than a SENAMHI weather forecast."],
          ],
        },
        fuente: {
          medio: 'Wikipedia (datos de Climate-data.org)',
          titulo: 'Cajamarca: clima',
          url: 'https://es.wikipedia.org/wiki/Cajamarca',
        },
        verificar: true,
      },
      {
        pieza: { id: 'soroche', es: 'Prevenir el soroche', en: 'Altitude precautions' },
        titulo: 'Descansa las primeras horas al llegar',
        apuntes: [
          ["Al llegar", "Por encima de 2 500 m, el Minsa aconseja descanso y evitar esfuerzos intensos. La acetazolamida requiere receta."],
          ["Si persisten los síntomas", "Acude a un centro de salud si persisten las náuseas, el dolor de cabeza fuerte o la falta de aire."],
          ["Antes del viaje", "Si tienes hipertensión o problemas del corazón, consulta a tu médico y lleva tu medicación."],
        ],
        en: {
          titulo: 'Rest for the first few hours after arrival',
          apuntes: [
            ["On arrival", "Above 2,500 m, Peru’s Ministry of Health advises rest and avoiding strenuous activity. Acetazolamide requires a prescription."],
            ["If symptoms persist", "Seek medical care if nausea, severe headache or shortness of breath persist."],
            ["Before traveling", "If you have high blood pressure or a heart condition, consult your doctor and bring your medication."],
          ],
        },
        fuente: {
          medio: 'Ministerio de Salud',
          titulo: 'Minsa: recomendaciones para prevenir el mal de altura durante los viajes por Semana Santa',
          url: 'https://www.gob.pe/institucion/minsa/noticias/1374711-minsa-recomendaciones-para-prevenir-el-mal-de-altura-durante-los-viajes-por-semana-santa',
        },
        verificar: true,
      },
      {
        pieza: { id: 'sintomas', es: 'Síntomas', en: 'Symptoms' },
        titulo: 'Síntomas del mal de altura',
        apuntes: [
          ["Cuándo buscar atención", "La ficha de MedlinePlus, en español, explica los síntomas y cuándo acudir a un centro de salud."],
        ],
        en: {
          titulo: 'Altitude sickness symptoms',
          apuntes: [
            ["When to get help", "The Spanish-language MedlinePlus fact sheet explains symptoms and when to seek medical care."],
          ],
        },
        fuente: {
          medio: 'MedlinePlus',
          titulo: 'Mal agudo de montaña',
          url: 'https://nlm.nih.gov/medlineplus/spanish/ency/article/000133.htm',
        },
      },
    ],
  },
  {
    id: 'llevar',
    titulo: 'Qué llevar',
    intro: 'Lo que dice todo cajamarquino: ropa vieja y el celular bien guardado.',
    en: {
      titulo: 'What to pack',
      intro: 'Every local will tell you the same thing: wear old clothes and seal your phone.',
    },
    color: 'verde',
    datos: [
      {
        pieza: { id: 'ropa', es: 'Ropa vieja', en: 'Old clothes' },
        titulo: 'Ropa vieja, de los zapatos para arriba',
        apuntes: [
          ["En los pies", "Usa zapatos cerrados y viejos. El agua, el talco y la pintura manchan también el calzado."],
          ["En la Entrada", "La pintura del ingreso del Ño Carnavalón no sale de la ropa."],
        ],
        en: {
          titulo: 'Old clothes, from shoes on up',
          apuntes: [
            ["On your feet", "Wear old, closed-toe shoes. Water, talc and paint also stain footwear."],
            ["At the Entrada", "Paint from Ño Carnavalón’s arrival does not wash out of clothing."],
          ],
        },
      },
      {
        pieza: { id: 'poncho', es: 'Impermeable', en: 'Raincoat' },
        titulo: 'Impermeable y abrigo',
        apuntes: [
          ["Durante el día", "Un impermeable liviano sirve para la lluvia y el agua de los globos."],
          ["Al anochecer", "Lleva abrigo para las noches frías de febrero."],
        ],
        en: {
          titulo: 'Rain jacket & warm layers',
          apuntes: [
            ["During the day", "A light raincoat works for both showers and water balloons."],
            ["After sunset", "Bring a warm layer for cold February nights."],
          ],
        },
      },
      {
        pieza: { id: 'bolsa', es: 'Bolsa sellada', en: 'Dry pouch' },
        titulo: 'El celular y los documentos, en bolsa',
        apuntes: [
          ["Contigo", "Guarda el teléfono y una copia de tu documento en una bolsa bien cerrada, en un bolsillo interior."],
          ["En el hotel", "Deja el documento original a resguardo."],
        ],
        en: {
          titulo: 'Phone & ID in a waterproof pouch',
          apuntes: [
            ["On you", "Keep your phone and a copy of your ID in a sealed pouch in an inner pocket."],
            ["At the hotel", "Leave your original ID somewhere safe."],
          ],
        },
      },
      {
        pieza: { id: 'guia', es: 'Guía sin señal', en: 'Offline guide' },
        titulo: 'Baja la web antes de salir',
        apuntes: [
          ["Antes de salir", "Abre la web con internet para que se guarde en el teléfono."],
          ["En el corso", "Cuando caiga la señal, podrás seguir consultando la guía."],
        ],
        en: {
          titulo: 'Save this site before heading out',
          apuntes: [
            ["Before heading out", "Open the site online so it can be saved on your phone."],
            ["At the parade", "Keep reading the guide when cell service drops."],
          ],
        },
      },
    ],
  },
  {
    id: 'reglas',
    titulo: 'Reglas y convivencia',
    intro:
      'No hay una norma publicada que le diga al visitante qué se puede mojar o pintar. Esto es lo que sí consta en los documentos oficiales y lo que es costumbre.',
    en: {
      titulo: 'Rules & etiquette',
      intro:
        'There is no published law telling visitors what you can splash or paint. Here is what appears in official documents and what is local custom.',
    },
    color: 'naranja',
    datos: [
      {
        pieza: { id: 'ordenanza', es: 'Reglamento', en: 'Regulations' },
        titulo: 'Lo que dice el reglamento del carnaval',
        apuntes: [
          ["Ordenanza 908-CMPC", "Desde octubre de 2024, el reglamento de la fiesta nacional obliga a organizadores y participantes."],
          ["Alcance", "La ordenanza no regula el juego del público con agua, pintura o globos ni la venta de alcohol."],
        ],
        en: {
          titulo: 'What the carnival regulations cover',
          apuntes: [
            ["Ordinance 908-CMPC", "The October 2024 rules for the national festival apply to organizers and participants."],
            ["Scope", "The ordinance does not regulate public play with water, paint or balloons, or alcohol sales."],
          ],
        },
        fuente: {
          medio: 'Municipalidad Provincial de Cajamarca',
          titulo: 'Ordenanza Municipal N.° 908-CMPC',
          url: 'https://cdn.www.gob.pe/uploads/document/file/7128344/6121691-ordenanza-municipal-n-908-cmpc.pdf',
          fecha: '9 de octubre de 2024',
        },
      },
      {
        pieza: { id: 'corso', es: 'Gran Corso', en: 'Gran Corso' },
        titulo: 'Inicio del Gran Corso según el reglamento',
        destacado: { valor: '10:00 a. m.' },
        apuntes: [
          ["En el recorrido", "Deja libre el paso a ambulancias, Cruz Roja, bomberos y patrullaje."],
          ["Palcos", "La municipalidad vende las entradas por una plataforma digital."],
        ],
        en: {
          titulo: 'Gran Corso start time in the regulations',
          destacado: { valor: '10:00 a.m.' },
          apuntes: [
            ["Along the route", "Keep the route clear for ambulances, the Red Cross, firefighters and patrols."],
            ["Grandstands", "The municipality sells grandstand seats through a digital platform."],
          ],
        },
        fuente: {
          medio: 'Municipalidad Provincial de Cajamarca',
          titulo: 'Reglamento para la celebración de las festividades del Carnaval de Cajamarca (artículos 63 y 104)',
          url: 'https://cdn.www.gob.pe/uploads/document/file/7128345/6121691-reglamento-para-la-celebracion-de-las-festividades-del-carnaval-de-cajamarca.pdf',
        },
      },
      {
        pieza: { id: 'pintura', es: 'Día de pintura', en: 'Paint day' },
        titulo: 'La pintura, solo el primer día',
        apuntes: [
          ["En la Entrada", "Por costumbre, se usa pintura al recibir al Ño Carnavalón. Confírmalo en el programa oficial."],
          ["Los otros días", "Se juega con agua, talco y serpentina. La guía recoge esta costumbre sin una norma publicada. En Historia se cuenta cómo cambió el juego."],
        ],
        en: {
          titulo: 'Paint on the first day only',
          apuntes: [
            ["At the Entrada", "By custom, paint is used for Ño Carnavalón’s arrival. Check the official program."],
            ["On other days", "Water, talc and streamers are customary. The guide found no published ordinance for this custom. The History section describes how play has changed."],
          ],
        },
        verificar: true,
      },
      {
        pieza: { id: 'avisos', es: 'Avisos del año', en: 'Yearly notices' },
        titulo: 'Los horarios y las prohibiciones de cada año',
        apuntes: [
          ["A inicios de enero", "La municipalidad publica el programa oficial y sus avisos."],
          ["Edición 2027", "Al cierre de la guía faltaban avisos sobre horarios de juego, prohibiciones, ley seca y desvíos. Revisa los comunicados antes de viajar."],
        ],
        en: {
          titulo: 'Yearly schedules & restrictions',
          apuntes: [
            ["Early January", "The municipality publishes its program and notices."],
            ["2027 edition", "At the time of review, play hours, restrictions, alcohol bans and traffic diversions had yet to be announced. Check municipal notices before traveling."],
          ],
        },
        verificar: true,
      },
      {
        pieza: { id: 'respeto', es: 'Juego con respeto', en: 'Respectful play' },
        titulo: 'Pregunta antes de mojar a alguien',
        apuntes: [
          ["Durante el juego", "Como consejo de convivencia, pregunta a quien no esté jugando. Cuida a niños y adultos mayores."],
          ["Agua y pintura", "Evita a quienes llevan bebés, conducen o atienden una emergencia."],
        ],
        en: {
          titulo: 'Ask before splashing someone',
          apuntes: [
            ["During play", "As a courtesy, ask people who are not playing. Look out for children and older adults."],
            ["Water and paint", "Avoid anyone carrying a baby, driving or responding to an emergency."],
          ],
        },
      },
    ],
  },
  {
    id: 'emergencias',
    titulo: 'Emergencias y salud',
    intro: 'Teléfonos útiles. Guárdalos antes de salir.',
    en: {
      titulo: 'Emergencies & health',
      intro: 'Useful phone numbers. Save them before heading out.',
    },
    color: 'azul',
    datos: [
      {
        pieza: { id: 'telefonos', es: 'Teléfonos útiles', en: 'Emergency numbers' },
        titulo: 'A quién llamar',
        apuntes: [
          ["Línea 100", "Servicio estatal gratuito, las 24 horas, para situaciones de violencia familiar o sexual."],
          ["Número único", "Mientras avanza la integración al 911, siguen vigentes las centrales de emergencia."],
        ],
        en: {
          titulo: 'Who to call',
          apuntes: [
            ["Línea 100", "Free, 24-hour government support for family or sexual violence."],
            ["Unified number", "Emergency service numbers remain in use during the transition to 911."],
          ],
        },
        fuente: {
          medio: 'Infobae',
          titulo: 'Números de emergencia en Perú: cuándo llamar a la policía, bomberos, SAMU, Línea 100 y 911',
          url: 'https://www.infobae.com/peru/2026/06/26/numeros-de-emergencia-en-peru-cuando-llamar-a-la-policia-bomberos-samu-linea-100-y-911/',
          fecha: '26 de junio de 2026',
        },
        verificar: true,
      },
      {
        pieza: { id: 'transicion', es: 'Transición al 911', en: '911 transition' },
        titulo: 'Rumbo al 911',
        apuntes: [
          ["Central única", "Consulta la nota oficial sobre la integración de los servicios de emergencia."],
        ],
        en: {
          titulo: 'Transition to 911',
          apuntes: [
            ["Unified dispatch", "Read the official notice on the transition to a unified emergency service."],
          ],
        },
        fuente: {
          medio: 'El Peruano',
          titulo: 'Del 105 al 911: Gobierno avanza hacia un sistema integrado para atender emergencias más rápido',
          url: 'https://elperuano.pe/noticia/305020-del-105-al-911-gobierno-avanza-hacia-un-sistema-integrado-para-atender-emergencias-mas-rapido',
          fecha: '2026',
        },
      },
      {
        pieza: { id: 'alerta', es: 'Botón de alerta', en: 'Alert button' },
        titulo: 'Botón de alerta «Cajamarca segura»',
        apuntes: [
          ["Desde la aplicación municipal", "El botón conecta con la Policía y el serenazgo."],
        ],
        en: {
          titulo: '“Cajamarca Segura” alert button',
          apuntes: [
            ["In the municipal app", "The alert button connects to the police and municipal security."],
          ],
        },
        fuente: andina(
          'Cajamarca refuerza seguridad ciudadana con aplicativo móvil «Botón de alerta»',
          'https://andina.pe/agencia/noticia-cajamarca-refuerza-seguridad-ciudadana-aplicativo-movil-boton-alerta-928045.aspx',
        ),
      },
      {
        pieza: { id: 'municipio', es: 'Municipalidad', en: 'City hall' },
        titulo: 'Municipalidad Provincial de Cajamarca',
        apuntes: [
          ["Central telefónica", "076-602660 · 076-602661"],
          ["Referencia", "Directorio del Congreso de agosto de 2024."],
        ],
        en: {
          titulo: 'Provincial Municipality of Cajamarca',
          apuntes: [
            ["Switchboard", "076-602660 · 076-602661"],
            ["Reference", "Peruvian Congress directory, August 2024."],
          ],
        },
        fuente: {
          medio: 'Congreso de la República',
          titulo: 'Directorio Cajamarca, agosto de 2024',
          url: 'https://www.congreso.gob.pe/Docs/Otamdegrl/files/directorio_cajamarca_agosto_2024.pdf',
          fecha: 'agosto de 2024',
        },
        verificar: true,
      },
      {
        pieza: { id: 'hospital', es: 'Hospitales', en: 'Hospitals' },
        titulo: 'Hospitales',
        apuntes: [
          ["En la ciudad", "Hospital II Cajamarca de EsSalud."],
          ["En una urgencia", "Llama primero al SAMU, al 106."],
        ],
        en: {
          titulo: 'Hospitals',
          apuntes: [
            ["In the city", "Hospital II Cajamarca, operated by EsSalud."],
            ["In an emergency", "Call SAMU at 106 first."],
          ],
        },
        fuente: {
          medio: 'EsSalud',
          titulo: 'Rondas de seguridad en el Hospital II Cajamarca de EsSalud',
          url: 'https://www.gob.pe/institucion/essalud/noticias/893084-implementan-rondas-de-seguridad-en-beneficio-de-los-pacientes-del-hospital-ii-cajamarca-de-essalud',
        },
        verificar: true,
      },
    ],
  },
];

export function seccionesDe(idioma: Idioma = 'es') {
  return secciones.map((s) => ({
    id: s.id,
    color: s.color,
    titulo: idioma === 'en' ? s.en.titulo : s.titulo,
    intro: idioma === 'en' ? s.en.intro : s.intro,
    datos: s.datos.map((d) => ({
      titulo: idioma === 'en' ? d.en.titulo : d.titulo,
      apuntes: idioma === 'en' ? d.en.apuntes : d.apuntes,
      destacado: idioma === 'en' ? d.en.destacado : d.destacado,
      pieza: d.pieza,
      fuente: d.fuente,
      fuenteDuracion: d.fuenteDuracion,
      verificar: d.verificar,
    })),
  }));
}

/** Todas las fuentes, sin repetir, para la página de fuentes. */
export const fuentesGuia: Fuente[] = [
  ...new Map(secciones.flatMap((seccion) => seccion.datos.flatMap((dato) =>
    [dato.fuente, dato.fuenteDuracion].flatMap((fuente) => fuente ? [[fuente.url, fuente] as const] : [])
  ))).values(),
];
