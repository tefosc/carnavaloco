import { referenciasEstampas } from './estampas-barrios';
import type { Idioma } from '../i18n';

interface Consejo {
  barrio: string;
  fuente: keyof typeof referenciasEstampas;
  titulo: Record<Idioma, string>;
  texto: Record<Idioma, string>;
}

export const consejosBarrios: Consejo[] = [
  {
    barrio: 'san-sebastian',
    fuente: 'fiestas',
    titulo: { es: 'La Recoleta, chicha y pan', en: 'Chicha and bread at La Recoleta' },
    texto: {
      es: 'En 2019, tras el Bando, los vecinos sirvieron frito, chicha y pan en la plazuela La Recoleta. Busca el Festival de la Chicha y el Pan al consultar el programa de tu edición.',
      en: 'After the 2019 Bando, neighbors served frito, chicha and bread in La Recoleta square. Look for the Festival de la Chicha y el Pan when checking the schedule for your visit.',
    },
  },
  {
    barrio: 'chontapaccha',
    fuente: 'fiestas',
    titulo: { es: 'El baile del Manantial del Amor', en: 'The Manantial del Amor dance' },
    texto: {
      es: 'Así se llamó el baile que reunió al barrio la noche del Bando en 2019. Si quieres sumarte, pregunta por ese nombre y confirma el lugar y la fecha de esta edición.',
      en: 'This was the name of the neighborhood dance on the night of the 2019 Bando. To join in, ask about it by name and check the venue and date for this edition.',
    },
  },
  {
    barrio: 'mollepampa',
    fuente: 'fiestas',
    titulo: { es: 'Pregunta por el Landaruto', en: 'Ask about the Landaruto' },
    texto: {
      es: 'Mollepampa celebró el Festival del Landaruto durante el carnaval de 2019. Usa ese nombre para consultar con los vecinos si hay una convocatoria este año.',
      en: 'Mollepampa held the Festival del Landaruto during the 2019 Carnival. Ask neighbors about it by name to find out whether a gathering has been announced this year.',
    },
  },
  {
    barrio: 'santa-apolonia',
    fuente: 'mirador',
    titulo: { es: 'A pie hasta el mirador', en: 'Walk up to the lookout' },
    texto: {
      es: 'Desde la Plaza de Armas, busca la escalinata del jirón Dos de Mayo. Sube al cerro de Santa Apolonia para ver los tejados de Cajamarca y el valle.',
      en: 'From the Plaza de Armas, look for the steps on Jirón Dos de Mayo. Climb Santa Apolonia hill for a view of Cajamarca’s rooftops and the valley.',
    },
  },
];
