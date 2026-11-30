import { bando2026 } from './bando2026';
import { corso2026 } from './corso2026';
import { jornadas2026 } from './jornadas2026';
import { patrullas2026 } from './patrullas2026';

export const eventos2026 = [
  { id: 'bando', es: 'Gran Bando', en: 'Gran Bando', fecha: bando2026.fecha },
  { id: 'entrada', ...jornadas2026.entrada.titulo, fecha: jornadas2026.entrada.fecha },
  { id: 'patrullas', es: 'Patrullas y Comparsas', en: 'Patrullas and Comparsas', fecha: patrullas2026.fecha },
  { id: 'corso', es: 'Gran Corso', en: 'Gran Corso', fecha: corso2026.fecha },
  { id: 'velorio', ...jornadas2026.velorio.titulo, fecha: jornadas2026.velorio.fecha },
  { id: 'entierro', ...jornadas2026.entierro.titulo, fecha: jornadas2026.entierro.fecha },
] as const;
