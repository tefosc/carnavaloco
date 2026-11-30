import { ANIO, dias } from '../data/carnaval2027';
import { rutaDe, t, type Idioma } from '../i18n';
import { agendaDe } from './datos-agenda';
import { diaDeCarnaval } from './fechas';

const DIA_MS = 86_400_000;
const fechaIcs = (d: Date) => d.toISOString().slice(0, 10).replaceAll('-', '');
const instanteIcs = (fecha: Date) => fecha.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');

const texto = (s: string) => s.replaceAll('\\', '\\\\').replaceAll(';', '\\;').replaceAll(',', '\\,').replaceAll('\n', '\\n');
function plegar(linea: string) {
  const bytes = new TextEncoder().encode(linea);
  if (bytes.length <= 75) return linea;
  const partes: string[] = [];
  let actual = '';
  for (const ch of linea) {
    if (new TextEncoder().encode(actual + ch).length > (partes.length ? 74 : 75)) {
      partes.push(actual);
      actual = ch;
    } else {
      actual += ch;
    }
  }
  partes.push(actual);
  return partes.join('\r\n ');
}

export function rutasCalendarioDiario() {
  return dias.map((dia) => ({ params: { dia: dia.id } }));
}

export function calendario2027(idioma: Idioma, site: URL, diaElegido?: string) {
  const en = idioma === 'en';
  const textos = t(idioma).programa2027;
  const sello = instanteIcs(new Date());
  const agenda = agendaDe(idioma);
  const jornadas = diaElegido ? agenda.filter((dia) => dia.id === diaElegido) : agenda;
  const eventos = jornadas.flatMap((d) => {
    const url = new URL(rutaDe('2027', idioma) + '#jornada-' + d.id, site).toString();
    const inicio = diaDeCarnaval(ANIO, d.offset);
    const fin = new Date(inicio.getTime() + DIA_MS);
    const ubicacion = d.estado.lugar === 'confirmado' ? d.lugar + ' ' + textos.calLocation : textos.calLocation;
    const horaConfirmada = d.estado.hora === 'confirmado' && d.hora && d.horaInicio;
    const fechas = horaConfirmada
      ? ['DTSTART:' + instanteIcs(new Date(inicio.toISOString().slice(0, 10) + 'T' + horaConfirmada + ':00-05:00'))]
      : ['DTSTART;VALUE=DATE:' + fechaIcs(inicio), 'DTEND;VALUE=DATE:' + fechaIcs(fin)];
    return [
      'BEGIN:VEVENT',
      `UID:carnaval-cajamarca-${ANIO}-${fechaIcs(inicio)}${en ? '-en' : ''}@carnaval-de-cajamarca`,
      `DTSTAMP:${sello}`,
      ...fechas,
      `SUMMARY:${texto(`Carnaval de Cajamarca: ${d.titulo}`)}`,
      `DESCRIPTION:${texto([d.texto, d.resumen, textos.calDetails(url)].join('\n\n'))}`,
      `LOCATION:${texto(ubicacion)}`,
      `URL:${url}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    ];
  });
  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    en ? 'PRODID:-//Carnaval de Cajamarca//Schedule//EN' : 'PRODID:-//Carnaval de Cajamarca//Programa//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${texto(`Carnaval de Cajamarca ${ANIO}`)}`,
    'X-WR-TIMEZONE:America/Lima',
    ...eventos,
    'END:VCALENDAR',
  ];
  return new Response(lineas.map(plegar).join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="carnaval-cajamarca-${ANIO}${diaElegido ? '-' + diaElegido : ''}${en ? '-en' : ''}.ics"`,
    },
  });
}
