import gsap from 'gsap';

const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')!;
const curtain = document.querySelector<HTMLElement>('.curtain')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let running: gsap.core.Timeline | undefined;

const label = () => {
  toggle.setAttribute('aria-label', (root.dataset.theme === 'dark' ? toggle.dataset.toLight : toggle.dataset.toDark)!);
};
const apply = (theme: string) => {
  root.dataset.theme = theme;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = theme === 'dark' ? '#090B0C' : '#ECECE9';
  try { localStorage.setItem('theme', theme); } catch {}
  label();
};

label();
toggle.addEventListener('click', () => {
  if (running?.isActive()) return;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  if (reduced.matches) return apply(next);
  curtain.dataset.to = next;
  const strips = curtain.children;
  running = gsap.timeline()
    .set(curtain, { visibility: 'visible' })
    .fromTo(strips, { scaleY: 0, transformOrigin: 'bottom' }, { scaleY: 1, duration: 0.42, ease: 'power3.inOut', stagger: 0.045 })
    .call(() => apply(next))
    .set(strips, { transformOrigin: 'top' })
    .to(strips, { scaleY: 0, duration: 0.5, ease: 'power3.inOut', stagger: 0.045 }, '+=0.04')
    .set(curtain, { visibility: 'hidden' });
});
