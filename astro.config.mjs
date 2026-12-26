import { defineConfig } from 'astro/config';
import apiLocal from './scripts/api-local.mjs';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (host ? `https://${host}` : undefined);

export default defineConfig({
  // Activa URL canónicas, hreflang, imagen al compartir y sitemap.
  // En Vercel se toma sola la dirección de producción, también cuando conectes tu dominio.
  site,
  integrations: [apiLocal()],
  devToolbar: { enabled: false },
  i18n: { defaultLocale: 'es', locales: ['es', 'en'] },
});
