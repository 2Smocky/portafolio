export type Lang = 'es' | 'en';

/**
 * Convención de contenido: todo lo que falta por confirmar va entre [[dobles corchetes]].
 * La web lo pinta con subrayado de puntos y `npm run pendientes` lo lista.
 */
export interface Project {
  title: string;
  summary: string;
  role: string;
  stack: string;
  year: string;
  /** Captura en /public/proyectos, de unos 1640 × 1190. */
  image: { src: string; alt: string; width: number; height: number };
  live?: string;
  code?: string;
}

export interface Content {
  meta: { title: string; description: string };
  ui: { skip: string; menu: string; close: string; toDark: string; toLight: string; otherLang: string; otherLangLabel: string };
  nav: { about: string; services: string; work: string; contact: string };
  hero: { title: string; intro: string; primary: string; talk: string; cv: string; portraitAlt: string };
  about: { heading: string; photoAlt: string; statement: string; body: string; facts: { label: string; value: string }[] };
  services: { heading: string; items: { icon: 'screen' | 'api' | 'data' | 'cloud'; title: string; text: string }[] };
  tech: { heading: string };
  work: { heading: string; role: string; stack: string; year: string; live: string; code: string; items: Project[] };
  quotes: { heading: string; items: { text: string; name: string; role: string }[] };
  contact: { heading: string; body: string; open: string; form: Record<'title' | 'close' | 'project' | 'area' | 'category' | 'stage' | 'timeline' | 'message' | 'messageHint' | 'budget' | 'link' | 'you' | 'name' | 'company' | 'email' | 'phone' | 'optional' | 'choose' | 'areaFirst' | 'send' | 'sending' | 'privacy' | 'error' | 'doneTitle' | 'doneBody', string> };
}
