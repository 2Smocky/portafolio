import gsap from 'gsap';

const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// La luz de estudio sigue al cursor sobre el retrato.
const hero = document.querySelector<HTMLElement>('[data-hero]')!;
const portrait = hero.querySelector<HTMLElement>('.portrait')!;
const light = hero.querySelector<HTMLElement>('.portrait-light')!;
if (fine && !calm) {
  const pos = { x: 60, y: 25 };
  const paint = () => { light.style.setProperty('--x', `${pos.x}%`); light.style.setProperty('--y', `${pos.y}%`); };
  const x = gsap.quickTo(pos, 'x', { duration: 0.9, ease: 'power3', onUpdate: paint });
  const y = gsap.quickTo(pos, 'y', { duration: 0.9, ease: 'power3' });
  // El fondo de estudio se desplaza un poco con él.
  const halo = { x: 74, y: 42 };
  const paintHalo = () => { hero.style.setProperty('--hx', `${halo.x}%`); hero.style.setProperty('--hy', `${halo.y}%`); };
  const hx = gsap.quickTo(halo, 'x', { duration: 1.4, ease: 'power3', onUpdate: paintHalo });
  const hy = gsap.quickTo(halo, 'y', { duration: 1.4, ease: 'power3' });
  hero.addEventListener('pointermove', (e) => {
    const r = portrait.getBoundingClientRect();
    const h = hero.getBoundingClientRect();
    hx(74 + ((e.clientX - h.left) / h.width - 0.5) * 12);
    hy(42 + ((e.clientY - h.top) / h.height - 0.5) * 12);
    x(((e.clientX - r.left) / r.width) * 100);
    y(((e.clientY - r.top) / r.height) * 100);
  });
}

// Brillo de las tarjetas bajo el cursor.
document.querySelector<HTMLElement>('[data-spotlight]')?.addEventListener('pointermove', (e) => {
  const card = (e.target as Element).closest<HTMLElement>('.card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
});
