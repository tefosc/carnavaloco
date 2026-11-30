import type { APIRoute } from 'astro';
import { calendario2027 } from '../../lib/calendario-2027';

export const GET: APIRoute = ({ site, url }) => calendario2027('en', site ?? url);
