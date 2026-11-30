import type { APIRoute } from 'astro';
import { respuestaManifiesto } from '../../lib/manifiesto';

export const GET: APIRoute = () => respuestaManifiesto('en');
