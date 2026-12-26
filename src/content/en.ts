import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Juan David Bernal, full stack development',
    description: 'Portfolio of Juan David Bernal (JuanDa). Full stack development of web systems, services and applications from Bogotá, Colombia.',
  },
  ui: {
    skip: 'Skip to content', menu: 'Menu', close: 'Close',
    toDark: 'Switch to dark mode', toLight: 'Switch to light mode',
    otherLang: 'ES', otherLangLabel: 'Ver esta página en español',
  },
  nav: { about: 'About', services: 'Services', work: 'Projects', contact: 'Contact' },
  hero: {
    title: 'I turn complex problems into simple\u00A0systems.',
    intro: "I'm JuanDa, a full stack developer. I build web systems, services and applications, from the interface to the launch.",
    primary: 'See projects', talk: 'Let\'s talk', cv: 'Download CV',
    portraitAlt: 'Portrait of JuanDa wearing glasses, a white shirt and a navy blazer',
  },
  about: {
    heading: 'About me', photoAlt: 'Black and white studio portrait of JuanDa',
    statement: 'I started programming by exploring how applications worked behind the scenes and building my first web projects from scratch.',
    body: 'I enjoy developing complete products, from backend services and APIs to clean interfaces, with a focus on performance and usability. Today I am looking for new technical challenges where I can contribute by building scalable software alongside ambitious teams or projects.',
    facts: [
      { label: 'Location', value: 'Bogotá, Colombia' },
      { label: 'Experience', value: '3+ years in web development' },
      { label: 'Education', value: 'Software analysis and development' },
    ],
  },
  services: {
    heading: 'What I can do for you',
    items: [
      { icon: 'screen', title: 'Web applications and systems', text: 'Platforms, dashboards and tools that make sense at first glance and work well on any screen.' },
      { icon: 'api', title: 'APIs and integrations', text: 'I connect your product to payments, email, maps or the tools your team already uses.' },
      { icon: 'data', title: 'Databases', text: 'I organise information so that queries are fast and the data can be trusted.' },
      { icon: 'cloud', title: 'Deployment and upkeep', text: 'I publish, monitor and update the product so it keeps working after launch.' },
    ],
  },
  tech: { heading: 'Technologies I work with' },
  work: {
    heading: 'Projects', role: 'My role', stack: 'Technology', year: 'Year', live: 'See project', code: 'See code',
    items: [
      {
        title: 'Primexis Studios',
        summary: 'My studio for Minecraft server plugins: economy, towns, trade routes, minigames and AI agents. It includes its website, documentation and its own licensing system.',
        role: 'Creator and developer', stack: 'Java, Next.js, Astro, Firebase', year: '2026',
        image: { src: '/proyectos/primexis.webp', alt: 'Primexis Studios home page in light mode, with ants walking along dotted lines', width: 1640, height: 1190 },
      },
      {
        title: 'Cortex',
        summary: 'A portal where several AI bots work together in a 3D office. You write to them by chat and a coordinator hands out the tasks, checks email or calendar and brings you back a report.',
        role: 'Creator and developer', stack: 'Next.js, TypeScript, Three.js, MCP', year: '2026, in progress',
        image: { src: '/proyectos/cortex.webp', alt: 'Cortex 3D office seen from above, with two bots near reception', width: 1640, height: 1190 },
      },
      {
        title: 'LuckyKraft',
        summary: 'The online store of a Minecraft server. Players see their character in 3D, fill the basket and pay through Tebex.',
        role: 'Design and development', stack: 'Next.js, TypeScript, Tailwind CSS, MySQL', year: '2026',
        image: { src: '/proyectos/luckykraft.webp', alt: 'LuckyKraft store home page, with a snowy landscape at night', width: 1640, height: 1190 },
        live: 'https://www.luckykraft.com',
      },
    ],
  },
  quotes: { heading: 'What people say about my work', items: [] },
  contact: {
    heading: 'Do you have a project in mind?',
    body: 'Tell me what you need and we will work out how to build it.',
    open: 'Get in touch',
    form: {
      title: 'Tell me about your project', close: 'Close',
      project: 'The project', area: 'Area', category: 'Category', stage: 'Where does it stand?', timeline: 'When do you need it?',
      message: 'Details', messageHint: 'What you want to achieve, who will use it and what it must include.',
      budget: 'Budget', link: 'Link or reference',
      you: 'About you', name: 'Name', company: 'Company', email: 'Email', phone: 'Phone or WhatsApp',
      optional: '(optional)', choose: 'Choose an option', areaFirst: 'Choose the area first',
      send: 'Send message', sending: 'Sending…', privacy: 'I will only use your details to reply to you.',
      error: 'It could not be sent. What you wrote is still here: try again in a few minutes or write to me on LinkedIn.',
      doneTitle: 'Message sent', doneBody: 'Thank you for writing. I will reply to your email.',
    },
  },
};
