import { getCollection } from 'astro:content';

export async function obtenerEdiciones() {
  const entradas = await getCollection('ediciones');
  return entradas.map(({ data }) => data).sort((a, b) => b.anio - a.anio);
}
