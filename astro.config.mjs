// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import sinConexion from './integraciones/sin-conexion/index.mjs';

// Dominio del sitio, para el sitemap y las imágenes al compartir.
// En Vercel, VERCEL_PROJECT_PRODUCTION_URL trae el dominio de producción (sin https://).
// SITIO_URL permite fijarlo a mano, por ejemplo con un dominio propio.
const dominio =
  process.env.SITIO_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

const rutasFueraDelSitemap = new Set([
  '/404', '/sin-conexion', '/en/offline', '/en/the-party',
  '/mi-perfil', '/en/my-profile', '/mi-carnaval', '/en/my-carnival', '/credencial', '/en/pass',
]);

// https://astro.build/config
export default defineConfig({
  site: dominio,
  // Direcciones viejas que ya se compartieron. En Vercel, el 301 real lo da vercel.json
  // (cada una con y sin barra final; tests/sin-conexion.test.mjs revisa que estén todas).
  // Astro escribe además una página que redirige sola (meta refresh), para `astro preview`,
  // y el trabajador sin conexión responde con el mismo 301.
  redirects: {
    '/en/the-party': '/en/the-festival/',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (pagina) => !rutasFueraDelSitemap.has(new URL(pagina).pathname.replace(/\/$/, '')),
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-PE',
          en: 'en',
        },
      },
    }),
    // Escribe /sw.js para usar la web sin señal
    sinConexion(),
  ],
  vite: {
    // MapLibre (mapa 3D) pesa ~1 MB, pero se carga solo al tocar «Ver en 3D»
    build: { chunkSizeWarningLimit: 1200 },
  },
});
