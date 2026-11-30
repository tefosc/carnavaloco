import type { APIRoute } from 'astro';
import { calendario2027, rutasCalendarioDiario } from '../../../lib/calendario-2027';

export const getStaticPaths = rutasCalendarioDiario;
export const GET: APIRoute = ({ params, site, url }) => calendario2027('en', site ?? url, params.dia);
