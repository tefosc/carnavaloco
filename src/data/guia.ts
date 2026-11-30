import type { Color } from './carnaval';
import type { Idioma } from '../i18n';

export const revisadoEn = '30 de noviembre de 2026';
export const revisadoEnEn = 'November 30, 2026';

export interface Fuente {
  medio: string;
  titulo: string;
  url: string;
  fecha?: string;
}

interface TextoConsejo {
  titulo: string;
  apuntes: [etiqueta: string, texto: string][];
  destacado?: { valor: string; prefijo?: string };
}

interface Telefono {
  es: string;
  en: string;
  numero: string;
  marcacion: string;
}

export interface Dato extends TextoConsejo {
  pieza: { id: string; es: string; en: string };
  en: TextoConsejo;
  fuenteDuracion?: Fuente;
  fuente?: Fuente;
  verificar?: boolean;
  revision?: string;
  fuenteComplementaria?: Fuente;
  telefonos?: Telefono[];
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

const guiaPromperu: Fuente = {
  medio: "PROMPERÚ",
  titulo: "Cajamarca, guía práctica para el viajero",
  url: "https://repositorio.promperu.gob.pe/server/api/core/bitstreams/0e07ff4e-fa65-4383-b7b7-330c1f3f691d/content",
};

const aeropuertoMtc: Fuente = {
  medio: "MTC",
  titulo: "Declaración internacional del aeropuerto de Cajamarca y anuncio de operaciones",
  url: "https://www.gob.pe/institucion/mtc/noticias/1419939-mtc-declara-al-aeropuerto-de-cajamarca-como-aeropuerto-internacional-del-peru",
  fecha: "16 de julio de 2026",
};

const centralSamu: Fuente = {
  medio: "SAMU Cajamarca",
  titulo: "Central local de atención de urgencias y emergencias",
  url: "https://www.gob.pe/institucion/uescajamarca/informes-publicaciones/8389782-samu-sistema-de-atencion-movil-de-urgencia",
  fecha: "15 de julio de 2026",
};

const revisionNoviembre = '30 de noviembre de 2026';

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
        fuente: aeropuertoMtc,
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'aerolineas', es: 'Aerolíneas', en: 'Airlines' },
        titulo: 'Confirma tu vuelo con la aerolínea',
        apuntes: [
          ["Llegadas en 2026", "El reporte de turismo de enero y febrero registró vuelos de LATAM, JetSMART y Star Perú a Cajamarca."],
          ["Anuncio de 2026", "SKY preveía siete vuelos semanales desde el 1 de septiembre. Consulta la oferta actual con la aerolínea."],
        ],
        en: {
          titulo: 'Check your flight with the airline',
          apuntes: [
            ["2026 arrivals", "The January–February tourism report recorded flights to Cajamarca by LATAM, JetSMART and Star Perú."],
            ["2026 announcement", "SKY planned seven weekly flights starting September 1. Check current service directly with the airline."],
          ],
        },
        fuente: aeropuertoMtc,
        fuenteComplementaria: {
          medio: 'MINCETUR',
          titulo: 'Reporte regional de turismo de Cajamarca, marzo de 2026',
          url: 'https://cdn.www.gob.pe/uploads/document/file/9886027/8071328-reporte-regional-de-turismo-cajamarca-marzo-2026.pdf',
          fecha: 'marzo de 2026',
        },
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'costa', es: 'Trujillo y Chiclayo', en: 'Trujillo & Chiclayo' },
        titulo: "De Trujillo a Cajamarca por carretera",
        destacado: { prefijo: "Aproximadamente", valor: "6 horas" },
        apuntes: [
          ["Desde Chiclayo", "PROMPERÚ estima 6 horas para los 265 km desde Chiclayo. Desde Trujillo son unos 300 km."],
          ["Antes de reservar", "Confirma el tiempo con tu operador. Si eliges avión, revisa si tu vuelo hace conexión en Lima."],
        ],
        en: {
          titulo: "Trujillo to Cajamarca by road",
          destacado: { prefijo: "About", valor: "6 hours" },
          apuntes: [
            ["From Chiclayo", "PROMPERÚ estimates 6 hours for the 265 km from Chiclayo. The route from Trujillo covers about 300 km."],
            ["Before booking", "Check journey times with your operator. If flying, check whether you need to connect in Lima."],
          ],
        },
        fuente: guiaPromperu,
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'bus', es: 'Bus desde Lima', en: 'Bus from Lima' },
        titulo: 'De Lima a Cajamarca en bus',
        destacado: { prefijo: "Aproximadamente", valor: "14 horas" },
        apuntes: [
          ["Por Trujillo", "PROMPERÚ toma como referencia un trayecto de 870 km. Comprueba la duración y las paradas con tu empresa."],
          ["Antes de salir", "Revisa las salidas de Civa, Móvil Bus o Transportes Línea para tu fecha y reserva con anticipación."],
        ],
        en: {
          titulo: 'Lima to Cajamarca by bus',
          destacado: { prefijo: "About", valor: "14 hours" },
          apuntes: [
            ["Via Trujillo", "PROMPERÚ estimates 870 km for this route. Check the journey time and stops with your operator."],
            ["Before you leave", "Check Civa, Móvil Bus or Transportes Línea for your dates and book ahead."],
          ],
        },
        fuente: guiaPromperu,
        revision: revisionNoviembre,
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
          ["La ciudad", "PROMPERÚ sitúa la capital a 2 750 m sobre el nivel del mar. El BCRP registra 2 720 m."],
        ],
        en: {
          titulo: 'Elevation of Cajamarca',
          destacado: { prefijo: 'Around', valor: '2,700 m' },
          apuntes: [
            ["The city", "PROMPERÚ gives an elevation of 2,750 m above sea level for the city. Peru’s central bank records 2,720 m."],
          ],
        },
        fuente: guiaPromperu,
        fuenteComplementaria: {
          medio: 'BCRP',
          titulo: 'Informe económico y social de la región Cajamarca',
          url: 'https://www.bcrp.gob.pe/docs/Proyeccion-Institucional/Encuentros-Regionales/2019/cajamarca/ies-cajamarca-2019.pdf',
          fecha: '2019',
        },
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'clima', es: 'Clima en febrero', en: 'February weather' },
        titulo: 'Mínima y máxima medias en febrero',
        destacado: { prefijo: "Aproximadamente", valor: "10 a 21 °C" },
        apuntes: [
          ["Temporada de lluvias", "SENAMHI registra unos 106 mm de lluvia en un febrero normal en la ciudad."],
          ["Qué esperar", "La mínima normal es 9,7 °C y la máxima 21,2 °C. Revisa el pronóstico para el día de tu salida."],
        ],
        en: {
          titulo: 'Average February low and high',
          destacado: { prefijo: "About", valor: "10 to 21 °C" },
          apuntes: [
            ["Rainy season", "SENAMHI lists about 106 mm of rain in a typical February in the city."],
            ["What to expect", "The normal low is 9.7 °C (49 °F) and the high is 21.2 °C (70 °F). Check the forecast for the day you head out."],
          ],
        },
        fuente: {
          medio: "SENAMHI",
          titulo: "Promedios mensuales y pronóstico para Cajamarca",
          url: "https://www.senamhi.gob.pe/?dp=06&localidad=0011&p=pronostico-detalle",
        },
        revision: revisionNoviembre,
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
          medio: "Ministerio de Salud",
          titulo: "Recomendaciones para prevenir el mal de altura durante los viajes",
          url: "https://www.gob.pe/institucion/minsa/noticias/1374711-minsa-recomendaciones-para-prevenir-el-mal-de-altura-durante-los-viajes-por-semana-santa",
          fecha: "4 de abril de 2026",
        },
        revision: revisionNoviembre,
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
          url: 'https://medlineplus.gov/spanish/ency/article/000133.htm',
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
        titulo: 'Hora de referencia del Gran Corso',
        destacado: { valor: '10:00 a. m.' },
        apuntes: [
          ["En el recorrido", "Deja libre el paso a ambulancias, Cruz Roja, bomberos y patrullaje."],
          ["Palcos", "Antes de pagar, comprueba la modalidad de venta que anuncie la Municipalidad para tu edición."],
        ],
        en: {
          titulo: 'Gran Corso reference start time',
          destacado: { valor: '10:00 a.m.' },
          apuntes: [
            ["Along the route", "Keep the route clear for ambulances, the Red Cross, firefighters and patrols."],
            ["Grandstands", "Check the city’s ticketing announcement for your edition before paying."],
          ],
        },
        fuente: {
          medio: 'Municipalidad Provincial de Cajamarca',
          titulo: 'Reglamento para la celebración de las festividades del Carnaval de Cajamarca (artículos 63 y 104)',
          url: 'https://cdn.www.gob.pe/uploads/document/file/7128345/6121691-reglamento-para-la-celebracion-de-las-festividades-del-carnaval-de-cajamarca.pdf',
        },
        fuenteComplementaria: {
          medio: 'Municipalidad Provincial de Cajamarca',
          titulo: 'Ordenanza 912-CMPC que modifica el reglamento, incluido su artículo 104',
          url: 'https://www.gob.pe/institucion/municajamarca/normas-legales/6307620-om_912-cmpc',
          fecha: '19 de diciembre de 2024',
        },
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'pintura', es: 'Día de pintura', en: 'Paint day' },
        titulo: "Agua y pintura en la Entrada",
        apuntes: [
          ["Al recibir al Ño", "En la Entrada de 2026, vecinos y visitantes jugaron con agua y pintura."],
          ["Los otros días", "También verás talco y serpentinas. Consulta las indicaciones de la jornada antes de jugar. En Historia puedes seguir cómo cambió esta costumbre."],
        ],
        en: {
          titulo: "Water and paint at the Entrada",
          apuntes: [
            ["Welcoming Ño Carnavalón", "Residents and visitors played with water and paint during the 2026 Entrada."],
            ["On other days", "You may also see talc and streamers. Check the rules for your day before joining in. The History section describes how the custom has changed."],
          ],
        },
        fuente: {
          medio: "Agencia Andina",
          titulo: "Crónica del ingreso del Ño Carnavalón y de las comparsas en 2026",
          url: "https://andina.pe/agencia/noticia-carnaval-cajamarca-2026-se-engalana-con-concurso-patrullas-y-comparsas-1063181.aspx",
          fecha: "15 de febrero de 2026",
        },
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'avisos', es: 'Avisos del año', en: 'Yearly notices' },
        titulo: 'Los horarios y las prohibiciones de cada año',
        apuntes: [
          ["Última edición", "La Municipalidad publicó el programa 2026 el 16 de enero. Consulta sus noticias para ver los avisos de 2027."],
          ["Edición 2027", "La guía aún no tiene confirmación de horarios de juego, restricciones de alcohol ni desvíos."],
        ],
        en: {
          titulo: 'Yearly schedules & restrictions',
          apuntes: [
            ["Last edition", "The city published its 2026 program on January 16. Check the city news page for 2027 announcements."],
            ["2027 edition", "This guide has yet to confirm play hours, alcohol restrictions or traffic diversions."],
          ],
        },
        fuente: {
          medio: "Municipalidad Provincial de Cajamarca",
          titulo: "Programa oficial del Carnaval 2026",
          url: "https://www.gob.pe/institucion/municajamarca/noticias/1334566-programa-oficial-del-carnaval-2026",
          fecha: "16 de enero de 2026",
        },
        fuenteComplementaria: {
          medio: "Municipalidad Provincial de Cajamarca",
          titulo: "Noticias y avisos municipales",
          url: "https://www.gob.pe/institucion/municajamarca/noticias",
        },
        verificar: true,
        revision: revisionNoviembre,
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
          ["Línea 100", "Orientación gratuita las 24 horas ante violencia familiar o sexual."],
          ["Urgencia médica", "SAMU Cajamarca atiende las 24 horas. Si una línea está ocupada, prueba con la otra."],
        ],
        en: {
          titulo: 'Who to call',
          apuntes: [
            ["Línea 100", "Free, 24-hour support for family or sexual violence."],
            ["Medical emergency", "SAMU Cajamarca takes calls around the clock. If one line is busy, try the other."],
          ],
        },
        telefonos: [
          { es: "SAMU Cajamarca", en: "SAMU Cajamarca", numero: "978 600 922", marcacion: "+51978600922" },
          { es: "SAMU · línea alterna", en: "SAMU · second line", numero: "0 800 74040", marcacion: "080074040" },
          { es: "Policía", en: "Police", numero: "105", marcacion: "105" },
          { es: "Bomberos", en: "Fire brigade", numero: "116", marcacion: "116" },
          { es: "Línea 100", en: "Línea 100", numero: "100", marcacion: "100" },
        ],
        fuente: {
          medio: "Gob.pe",
          titulo: "Directorio nacional de teléfonos de emergencia",
          url: "https://www.gob.pe/547",
        },
        fuenteComplementaria: centralSamu,
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'transicion', es: 'Transición al 911', en: '911 transition' },
        titulo: 'Rumbo al 911',
        apuntes: [
          ["Central única", "La norma creó el 911 para Lima Metropolitana y Callao. En Cajamarca, usa los contactos locales de esta guía."],
        ],
        en: {
          titulo: 'Transition to 911',
          apuntes: [
            ["Unified dispatch", "The law created the 911 service for Metropolitan Lima and Callao. In Cajamarca, use the local contacts in this guide."],
          ],
        },
        fuente: {
          medio: "Ministerio del Interior",
          titulo: "Norma para implementar una central única de emergencias en Lima y Callao",
          url: "https://www.gob.pe/institucion/mininter/noticias/878665-gobierno-promulgo-norma-para-la-implementacion-de-una-central-unica-para-atender-emergencias-y-urgencias",
          fecha: "7 de diciembre de 2023",
        },
        revision: revisionNoviembre,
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
          ["Sede central", "Av. Alameda de los Incas, Cajamarca."],
          ["Atención", "De lunes a viernes, de 8 a. m. a 4 p. m."],
        ],
        en: {
          titulo: 'Provincial Municipality of Cajamarca',
          apuntes: [
            ["City hall", "Av. Alameda de los Incas, Cajamarca."],
            ["Office hours", "Monday to Friday, 8 a.m. to 4 p.m."],
          ],
        },
        telefonos: [
          { es: "Central", en: "Switchboard", numero: "076 602660", marcacion: "+5176602660" },
          { es: "Segunda línea", en: "Second line", numero: "076 602661", marcacion: "+5176602661" },
        ],
        fuente: {
          medio: "Municipalidad Provincial de Cajamarca",
          titulo: "Sede central, teléfonos y horario de atención",
          url: "https://www.gob.pe/institucion/municajamarca/sedes",
        },
        revision: revisionNoviembre,
      },
      {
        pieza: { id: 'hospital', es: 'Hospitales', en: 'Hospitals' },
        titulo: 'Hospitales',
        apuntes: [
          ["Hospital Regional Docente", "Av. Larry Jhonson 775, Cajamarca."],
          ["Hospital II Cajamarca de EsSalud", "Av. Mario Urteaga s/n, Cajamarca."],
        ],
        en: {
          titulo: 'Hospitals',
          apuntes: [
            ["Regional Teaching Hospital", "Av. Larry Jhonson 775, Cajamarca."],
            ["EsSalud Hospital II Cajamarca", "Av. Mario Urteaga, no street number, Cajamarca."],
          ],
        },
        telefonos: [
          { es: "Central del Hospital Regional", en: "Regional Hospital switchboard", numero: "076 480107", marcacion: "+5176480107" },
        ],
        fuente: {
          medio: "Hospital Regional Docente",
          titulo: "Dirección de la sede y central telefónica",
          url: "https://www.gob.pe/institucion/hrdc/sedes",
        },
        fuenteComplementaria: {
          medio: "Gob.pe",
          titulo: "Establecimientos de salud de Cajamarca",
          url: "https://www.gob.pe/establecimientosdesalud?sheet=24",
        },
        revision: revisionNoviembre,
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
      revision: d.revision,
      fuenteComplementaria: d.fuenteComplementaria,
      telefonos: d.telefonos,
    })),
  }));
}

export const fuentesGuia: Fuente[] = [
  ...new Map(secciones.flatMap((seccion) => seccion.datos.flatMap((dato) =>
    [dato.fuente, dato.fuenteDuracion, dato.fuenteComplementaria].flatMap((fuente) => fuente ? [[fuente.url, fuente] as const] : [])
  ))).values(),
];
