// Datos que no cambian con el idioma.
export const profile = {
  name: 'JuanDa',
  /** Nombre completo: pestaña y buscadores. */
  fullName: 'Juan David Bernal',
  links: [
    { label: 'GitHub', url: 'https://github.com/2Smocky' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/juan-david-bernal-1920741a4/' },
  ],
  /** PDF en /public, p. ej. { es: '/cv-es.pdf', en: '/cv-en.pdf' } */
  cv: undefined as undefined | { es: string; en: string },
  /** Foto recortada con fondo transparente. Va a la derecha en la portada; centrada en el móvil. */
  portrait: { src: '/retrato.webp', width: 863, height: 868 },
  /** Foto de la sección Sobre mí, en blanco y negro. */
  photo: { src: '/sobre-mi.webp', width: 864, height: 1080 },
  /** Los nombres deben coincidir con las claves de src/content/tech.ts. */
  tech: ['TypeScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS', 'Node.js', 'NestJS', 'Java', 'Python', 'PHP', 'Laravel', 'WordPress', 'Strapi', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'GitHub Actions', 'Figma'],
  /** Ponlo en true cuando hayas revisado la lista de tecnologías. */
  techConfirmed: true,
};

export const isPending = (value: string) => value.includes('[[');
