export const catalogo = {
  malla: ['Medallón', 'Medallion', 'Orla de filigrana', 'Filigree border'],
  raso: ['Raso', 'Satin', 'Cintas entretejidas', 'Interwoven ribbons'],
  copla: ['Copla', 'Copla', 'Guitarra y contrapunto', 'Guitar and verse'],
  caja: ['Caja coplera', 'Carnival drum', 'Cuero, madera y baqueta', 'Hide, wood and drumstick'],
  cucurucho: ['Cucurucho', 'Cucurucho', 'La silueta de la patrulla', 'The patrol’s silhouette'],
  balcon: ['Balcón florido', 'Balcony in bloom', 'Madera tallada y flores', 'Carved wood and flowers'],
  serpentina: ['Serpentina', 'Streamers', 'Un rollo al vuelo', 'A spool in flight'],
  panuelo: ['Pañuelo', 'Dance kerchief', 'Pliegues al bailar', 'Folds in motion'],
  farol: ['Farol de ronda', 'Night lantern', 'Luz de papel plegado', 'Light through folded paper'],
  bordado: ['Puntada', 'Cross-stitch', 'Flores punto por punto', 'Flowers stitched by hand'],
  picado: ['Papel calado', 'Cut paper', 'Una guirnalda a contraluz', 'A garland in silhouette'],
  aguacero: ['Aguacero', 'Downpour', 'Agua en la Entrada', 'Water at the opening parade'],
} as const;

export type Serie = keyof typeof catalogo;
export const series = Object.keys(catalogo) as Serie[];
export const seriesBarriales: Serie[] = ['malla', 'raso', 'copla'];
