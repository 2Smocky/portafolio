import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const mm = gsap.matchMedia();
const header = document.querySelector<HTMLElement>('[data-header]')!;

ScrollTrigger.create({ start: 90, end: 1e7, toggleClass: { targets: header, className: 'is-stuck' } });

// Marca en el menú la sección que se está leyendo.
document.querySelectorAll<HTMLAnchorElement>('.nav a').forEach((link) => {
  ScrollTrigger.create({
    trigger: link.hash, start: 'top 45%', end: 'bottom 45%',
    onToggle: ({ isActive }) => (isActive ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')),
  });
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // La presentación se enciende palabra a palabra al leerla. Con menos de 0.5 no se leería bien (contraste 3:1).
  const text = document.querySelector<HTMLElement>('[data-words]')!;
  const words = text.textContent!.trim().split(/\s+/).map((w) => Object.assign(document.createElement('span'), { textContent: w }));
  text.replaceChildren(...words.flatMap((w, i) => (i ? [' ', w] : [w])));
  gsap.fromTo(words, { opacity: 0.5 }, {
    opacity: 1, ease: 'none', stagger: 0.5,
    scrollTrigger: { trigger: text, start: 'top 85%', end: 'bottom 55%', scrub: true },
  });
});

mm.add('(prefers-reduced-motion: no-preference) and (min-width: 60.01rem)', () => {
  gsap.to('.portrait img, .portrait-light', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
});

mm.add('(prefers-reduced-motion: no-preference) and (min-width: 68.01rem)', () => {
  // Cada proyecto se apoya sobre el anterior, que retrocede.
  const cards = gsap.utils.toArray<HTMLElement>('.project');
  cards.slice(0, -1).forEach((card, i) => {
    gsap.to(card.querySelector('.project-inner'), {
      scale: 0.955, ease: 'none',
      scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 15%', scrub: true },
    });
  });
});

document.fonts.ready.then(() => ScrollTrigger.refresh());
