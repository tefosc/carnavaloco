import type { Idioma } from '../i18n';

type Texto = Record<Idioma, string>;
const texto = (es: string, en: string): Texto => ({ es, en });

export const lecturasCarnaval2026 = {
  entrada: {
    titulo: texto('Un sábado de agua y pintura', 'A Saturday of water and paint'),
    entrada: texto(
      'En Santa Elena se reunieron familias y vecinos para recibir al Ño Carnavalón. La gente bailó y cantó al paso del Rey Momo, entre chisguetes y baldes de pintura. Al llegar al Qhapaq Ñan, la música siguió en la explanada.',
      'Families and neighbors gathered in Santa Elena to welcome Ño Carnavalón. People danced and sang as King Momo passed amid water squirters and buckets of paint. Music continued at the Qhapaq Ñan esplanade.',
    ),
    subtitulo: texto('Qué llevar a la Entrada', 'What to bring to the Arrival'),
    notas: [
      { titulo: texto('Ropa para mojarte', 'Clothes you can get wet'), detalle: texto('Ponte algo que puedas manchar y deja una muda seca para el regreso.', 'Wear clothes you can stain and save a dry change for the trip back.') },
      { titulo: texto('Protege lo que llevas', 'Keep your belongings dry'), detalle: texto('Una bolsa sellada ayuda a mantener secos el celular y los documentos.', 'A sealed bag helps keep your phone and documents dry.') },
      { titulo: texto('Si después vas al Qhapaq Ñan', 'If you’re staying at Qhapaq Ñan'), detalle: texto('Lleva un poncho ligero y acuerda un punto de encuentro con tu grupo antes de entrar.', 'Bring a light rain poncho and agree on a meeting point with your group before heading in.') },
    ],
  },
  patrullas: {
    titulo: texto('Los barrios toman la calle', 'The neighborhoods take to the streets'),
    entrada: texto(
      'Los trajes que se vieron el domingo llevaban meses de trabajo. En el desfile, fíjate también en cómo se mueve el grupo y escucha las coplas cuando se acerque.',
      'The costumes on display Sunday took months to make. Watch how each group moves and listen for the coplas as they draw near.',
    ),
    notas: [
      { titulo: texto('En la patrulla', 'Watch the patrol'), detalle: texto('Busca los distintos personajes y disfraces. A los clones los puedes reconocer por la careta y el cucurucho alto, incluso cuando el grupo todavía está lejos.', 'Look for the different characters and costumes. You can spot the clones by their masks and tall, pointed hats even when the group is still far away.') },
      { titulo: texto('En la comparsa', 'Listen to the comparsa'), detalle: texto('El grupo lleva trajes a juego, baila y canta coplas. Cuando se acerque, escucha los versos y fíjate en cómo se mueve el conjunto.', 'The troupe wears matching costumes, dances, and sings coplas. As it approaches, listen to the rhyming verses and watch how the group moves together.') },
    ],
  },
  corso: {
    titulo: texto('El desfile que duró toda la tarde', 'The parade that lasted all afternoon'),
    entrada: texto(
      'El corso de 2026 arrancó alrededor de las 10:30 a. m. y pasó de las seis de la tarde cerca del Óvalo Musical. La lluvia cayó durante el desfile y el público siguió en las graderías.',
      'The 2026 parade began around 10:30 a.m. and continued past 6 p.m. near Óvalo Musical. It rained during the procession, and spectators stayed in the stands.',
    ),
    notas: [
      { titulo: texto('Carros alegóricos', 'Floats'), detalle: texto('Desfilaron barrios, centros poblados, distritos e instituciones. Mira el carro de frente y de perfil para ver cómo se armó la escena.', 'Neighborhoods, towns, districts, and institutions took part. Look at a float from the front and the side to see how its scene fits together.') },
      { titulo: texto('Reinas del carnaval', 'Carnival queens'), detalle: texto('Las soberanas también recorren el circuito. Desde un tramo recto puedes verlas acercarse y distinguir mejor los detalles del traje.', 'The queens also travel the route. A straight stretch gives you a clear view as they approach and makes it easier to see the details of their outfits.') },
      { titulo: texto('Si vas a esperar varias horas', 'If you plan to stay a few hours'), detalle: texto('Elige un sitio con acceso fácil a pie. Lleva agua y un poncho. En 2026 hubo graderías portátiles a lo largo del circuito.', 'Choose a spot you can easily reach on foot. Bring water and a rain poncho. Portable stands lined the route in 2026.') },
    ],
  },
  velorio: {
    titulo: texto('Las viudas del Rey Momo', 'The widows of King Momo'),
    entrada: texto(
      'Seis participantes actuaron junto al féretro. Cada uno tuvo tres minutos para representar su despedida y el jurado tomó en cuenta el aplauso del público. Las tres personas premiadas fueron elegidas para acompañar el cortejo del día siguiente.',
      'Six contestants performed beside the coffin. Each had three minutes for their farewell, and the judges took the crowd’s applause into account. The three winners were chosen to join the next day’s procession.',
    ),
    subtitulo: texto('Quiénes ganaron en 2026', 'The 2026 winners'),
    ganadoras: [
      { personaje: 'La Cachupira Carnavalera', lugar: 'La Merced' },
      { personaje: 'Papata', lugar: 'Pariamarca' },
      { personaje: 'La Cutulita', lugar: 'Nuevo Cajamarca' },
    ],
  },
  entierro: {
    titulo: texto('El último adiós', 'The final farewell'),
    entrada: texto(
      'El miércoles cambió el ritmo de la fiesta. Las viudas elegidas la noche anterior acompañaron al Rey Momo y la despedida terminó en Los Baños del Inca.',
      'The pace of the festival changed on Wednesday. The widows chosen the night before accompanied King Momo, and the farewell ended in Los Baños del Inca.',
    ),
    notas: [
      { titulo: texto('El cortejo', 'The procession'), detalle: texto('La salida desde Chontapaccha se anunció a las 10 a. m., con paso por el centro histórico y la Plaza de Armas.', 'The procession was scheduled to leave Chontapaccha at 10 a.m. and pass through the historic center and Plaza de Armas.') },
      { titulo: texto('El testamento', 'The will'), detalle: texto('En Los Baños del Inca se leyó el testamento satírico del Ño Carnavalón antes de la quema del personaje.', 'In Los Baños del Inca, Ño Carnavalón’s satirical will was read before his effigy was burned.') },
      { titulo: texto('Después del Entierro', 'After the Burial'), detalle: texto('Con el cortejo terminaron los días centrales. Las yunzas continuaron los fines de semana en los barrios y centros poblados.', 'The procession closed the main festivities. The yunza celebrations continued on weekends in neighborhoods and nearby towns.') },
    ],
  },
};

export type DiaCarnaval2026 = keyof typeof lecturasCarnaval2026;
