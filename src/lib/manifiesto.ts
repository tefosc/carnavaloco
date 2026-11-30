import { LOCALE_HTML, rutaDe, type Idioma } from '../i18n';

/** Textos de la app instalada en cada idioma (/manifest.webmanifest y /en/manifest.webmanifest). */
const TEXTOS = {
  es: {
    descripcion: 'Programa, recorridos, coplas y habla del Carnaval de Cajamarca. Funciona sin señal.',
    atajos: { '2027': 'Programa 2027', guia: 'Guía para visitantes', coplas: 'Coplas', habla: 'Habla cajamarquina' },
  },
  en: {
    descripcion: 'Schedule, routes, coplas, and local slang of Carnaval de Cajamarca. Works offline.',
    atajos: { '2027': '2027 schedule', guia: 'Visitor guide', coplas: 'Coplas', habla: 'Cajamarca slang' },
  },
} as const;

/** Manifiesto para instalar la web en el teléfono como una app. */
export function respuestaManifiesto(idioma: Idioma) {
  const textos = TEXTOS[idioma];
  const inicio = rutaDe('inicio', idioma);
  return new Response(
    JSON.stringify({
      // id estable: la app instalada sigue siendo la misma aunque cambie start_url.
      // Cada idioma es su propia app, para que una no tome el nombre ni el inicio de la otra.
      id: inicio,
      name: 'Carnaval de Cajamarca',
      short_name: 'Carnaval',
      description: textos.descripcion,
      lang: LOCALE_HTML[idioma],
      dir: 'ltr',
      start_url: inicio,
      scope: '/',
      display: 'standalone',
      background_color: '#13185a',
      theme_color: '#13185a',
      icons: [
        { src: '/iconos/icono-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/iconos/icono-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/iconos/icono-mascara-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      shortcuts: (Object.keys(textos.atajos) as (keyof typeof textos.atajos)[]).map((clave) => ({
        name: textos.atajos[clave],
        url: rutaDe(clave, idioma),
      })),
    }),
    { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } },
  );
}
