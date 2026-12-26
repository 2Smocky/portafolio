# Portafolio de JuanDa

Astro, TypeScript y GSAP. Español en `/`, inglés en `/en/`, con modo claro y oscuro.

```bash
npm run dev         # desarrollo en http://localhost:4321
npm run build       # comprueba tipos y genera dist/
npm run pendientes  # lista los datos que faltan por confirmar
```

## Dónde se edita

- `src/content/profile.ts`: enlaces, CV, retrato y tecnologías.
- `src/content/es.ts` y `src/content/en.ts`: todos los textos.
- La dirección pública se toma sola en Vercel. En otro alojamiento, define `SITE_URL` al generar la web.

Los datos sin confirmar van entre `[[dobles corchetes]]` y se ven con subrayado de puntos. Al escribir el dato real, quita los corchetes.

- **Imágenes de proyecto:** guárdalas en `public/proyectos/` (unos 1640 × 1190) y ponlas en `image: { src, alt, width, height }`.
- **Retrato:** `public/retrato.webp`, recortado con fondo transparente. Sus medidas están en `portrait`, en `profile.ts`.
- **Formulario de contacto:** `api/contact.ts` lo envía con Resend. Necesita `RESEND_API_KEY` y `CONTACT_TO`; mira `.env.example`. Sin ellas, el formulario muestra un error. Las áreas y categorías están en `src/content/contact-options.ts`.
- **Testimonios:** la sección aparece cuando `quotes.items` tiene contenido.
