import type { Content } from './types';

export const es: Content = {
  meta: {
    title: 'Juan David Bernal, desarrollo full stack',
    description: 'Portafolio de Juan David Bernal (JuanDa). Desarrollo full stack de sistemas, servicios y aplicaciones web desde Bogotá, Colombia.',
  },
  ui: {
    skip: 'Saltar al contenido', menu: 'Menú', close: 'Cerrar',
    toDark: 'Cambiar a modo oscuro', toLight: 'Cambiar a modo claro',
    otherLang: 'EN', otherLangLabel: 'View this page in English',
  },
  nav: { about: 'Sobre mí', services: 'Servicios', work: 'Proyectos', contact: 'Contacto' },
  hero: {
    title: 'Convierto problemas complejos en sistemas simples.',
    intro: 'Soy JuanDa y me dedico al desarrollo full stack. Creo sistemas, servicios y aplicaciones web, desde la interfaz hasta la puesta en marcha.',
    primary: 'Ver proyectos', talk: 'Hablemos', cv: 'Descargar CV',
    portraitAlt: 'Retrato de JuanDa con gafas, camisa blanca y americana azul marino',
  },
  about: {
    heading: 'Sobre mí', photoAlt: 'Retrato de estudio de JuanDa en blanco y negro',
    statement: 'Comencé a programar explorando cómo funcionaban las aplicaciones por detrás y construyendo mis primeros proyectos web desde cero.',
    body: 'Disfruto desarrollar productos completos —desde servicios backend y APIs hasta interfaces limpias— enfocados en rendimiento y usabilidad. Hoy busco nuevos retos técnicos donde pueda aportar construyendo software escalable junto a equipos o proyectos ambiciosos.',
    facts: [
      { label: 'Ubicación', value: 'Bogotá, Colombia' },
      { label: 'Experiencia', value: '+3 años en desarrollo web' },
      { label: 'Formación', value: 'Análisis y desarrollo de software' },
    ],
  },
  services: {
    heading: 'Qué puedo hacer por ti',
    items: [
      { icon: 'screen', title: 'Aplicaciones y sistemas web', text: 'Plataformas, paneles y herramientas que se entienden a la primera y responden bien en cualquier pantalla.' },
      { icon: 'api', title: 'API e integraciones', text: 'Conecto tu producto con pagos, correo, mapas o las herramientas que ya usa tu equipo.' },
      { icon: 'data', title: 'Bases de datos', text: 'Organizo la información para que las consultas sean rápidas y los datos, fiables.' },
      { icon: 'cloud', title: 'Despliegue y mantenimiento', text: 'Publico, vigilo y actualizo el producto para que siga funcionando después del lanzamiento.' },
    ],
  },
  tech: { heading: 'Tecnologías con las que trabajo' },
  work: {
    heading: 'Proyectos', role: 'Mi papel', stack: 'Tecnología', year: 'Año', live: 'Ver proyecto', code: 'Ver código',
    items: [
      {
        title: 'Primexis Studios',
        summary: 'Mi estudio de plugins para servidores de Minecraft: economía, ciudades, rutas comerciales, minijuegos y agentes de IA. Incluye su web, su documentación y un sistema propio de licencias.',
        role: 'Creación y desarrollo', stack: 'Java, Next.js, Astro, Firebase', year: '2026',
        image: { src: '/proyectos/primexis.webp', alt: 'Portada de Primexis Studios en modo claro, con hormigas que recorren líneas de puntos', width: 1640, height: 1190 },
      },
      {
        title: 'Cortex',
        summary: 'Un portal donde varios bots de IA trabajan juntos en una oficina 3D. Les escribes por chat y una coordinadora reparte las tareas, consulta el correo o el calendario y te devuelve un informe.',
        role: 'Creación y desarrollo', stack: 'Next.js, TypeScript, Three.js, MCP', year: '2026, en desarrollo',
        image: { src: '/proyectos/cortex.webp', alt: 'Oficina 3D de Cortex vista desde arriba, con dos bots junto a la recepción', width: 1640, height: 1190 },
      },
      {
        title: 'LuckyKraft',
        summary: 'La tienda en línea de un servidor de Minecraft. Los jugadores ven su personaje en 3D, llenan el carrito y pagan con Tebex.',
        role: 'Diseño y desarrollo', stack: 'Next.js, TypeScript, Tailwind CSS, MySQL', year: '2026',
        image: { src: '/proyectos/luckykraft.webp', alt: 'Portada de la tienda LuckyKraft, con un paisaje nevado de noche', width: 1640, height: 1190 },
        live: 'https://www.luckykraft.com',
      },
    ],
  },
  // Con testimonios reales la sección aparece sola. Vacía, no se muestra.
  quotes: { heading: 'Lo que dicen de mi trabajo', items: [] },
  contact: {
    heading: '¿Tienes un proyecto en mente?',
    body: 'Cuéntame qué necesitas y vemos juntos cómo hacerlo.',
    open: 'Contactar',
    form: {
      title: 'Cuéntame tu proyecto', close: 'Cerrar',
      project: 'El proyecto', area: 'Área', category: 'Categoría', stage: '¿En qué punto está?', timeline: '¿Para cuándo?',
      message: 'Detalles', messageHint: 'Qué quieres lograr, quién lo va a usar y qué no puede faltar.',
      budget: 'Presupuesto', link: 'Enlace o referencia',
      you: 'Tus datos', name: 'Nombre', company: 'Empresa', email: 'Correo', phone: 'Teléfono o WhatsApp',
      optional: '(opcional)', choose: 'Elige una opción', areaFirst: 'Elige primero el área',
      send: 'Enviar mensaje', sending: 'Enviando…', privacy: 'Solo usaré tus datos para responderte.',
      error: 'No se pudo enviar. Lo que escribiste sigue aquí: inténtalo de nuevo en unos minutos o escríbeme por LinkedIn.',
      doneTitle: 'Mensaje enviado', doneBody: 'Gracias por escribirme. Te responderé a tu correo.',
    },
  },
};
