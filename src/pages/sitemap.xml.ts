import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const pages = site ? ([['es', '/'], ['en', '/en/']] as const).map(([lang, path]) => ({ lang, href: new URL(path, site).href })) : [];
  const alternates = pages.map((p) => `<xhtml:link rel="alternate" hreflang="${p.lang}" href="${p.href}"/>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${pages.map((p) => `<url><loc>${p.href}</loc>${alternates}</url>`).join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } });
};
