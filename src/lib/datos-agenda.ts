import { diasDe, type CampoAgenda, type EstadoAgenda } from '../data/carnaval2027';
import { diasMapaDe } from '../data/recorridos';
import type { Idioma } from '../i18n';

const campos: CampoAgenda[] = ['hora', 'lugar', 'recorrido'];
const etiquetas = {
  es: { hora: 'Hora', lugar: 'Lugar', recorrido: 'Recorrido', pendiente: 'Por confirmar', referencia: 'De referencia', confirmado: 'Confirmado' },
  en: { hora: 'Time', lugar: 'Location', recorrido: 'Route', pendiente: 'To be confirmed', referencia: 'For reference', confirmado: 'Confirmed' },
};

export function agendaDe(idioma: Idioma) {
  const rutas = diasMapaDe(idioma);
  const texto = etiquetas[idioma];
  return diasDe(idioma).map((dia) => {
    const recorrido = rutas.find((ruta) => ruta.id === dia.id)?.texto;
    const valores = { hora: dia.hora, lugar: dia.lugar, recorrido };
    const datos = campos.map((campo) => {
      const estado: EstadoAgenda = valores[campo] ? dia.estado[campo] : 'pendiente';
      const etiqueta = idioma === 'es' && campo === 'hora' && estado === 'confirmado' ? 'Confirmada' : texto[estado];
      const detalle = estado === 'pendiente' ? null : valores[campo];
      const resumen = detalle ? etiqueta + ' · ' + detalle : etiqueta;
      return { campo, nombre: texto[campo], estado, etiqueta, detalle, resumen };
    });
    const lineas = datos.map((dato) => dato.nombre + ': ' + dato.resumen);
    if (dia.fuentePrograma) lineas.push(dia.fuentePrograma);
    return { ...dia, datos, resumen: lineas.join('\n') };
  });
}
