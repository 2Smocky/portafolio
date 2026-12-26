import gsap from 'gsap';

const row = document.querySelector<HTMLElement>('[data-tech]')!;
const track = row.querySelector<HTMLElement>('.tech-track')!;
const header = document.querySelector<HTMLElement>('[data-header]')!;

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  // Carrusel: avanza solo y frena con suavidad bajo el ratón o al recorrerlo con el teclado.
  const loop = gsap.to(track, { xPercent: -100 / 3, duration: track.offsetWidth / 3 / 42, ease: 'none', repeat: -1 });
  let hover = false;
  let focus = false;
  const pace = () => gsap.to(loop, { timeScale: hover || focus ? 0 : 1, duration: 0.5, overwrite: true });
  const on = new AbortController();
  const listen = (type: string, fn: (e: any) => void) => row.addEventListener(type, fn, { signal: on.signal });
  listen('pointerenter', (e: PointerEvent) => { if (e.pointerType === 'mouse') { hover = true; pace(); } });
  listen('pointerleave', () => { hover = false; pace(); });
  listen('focusin', (e: FocusEvent) => {
    const button = e.target as HTMLElement;
    focus = button.matches(':focus-visible');
    if (focus) {
      // Lleva al centro el nombre enfocado: el carrusel podría tenerlo fuera de la pantalla.
      row.scrollLeft = 0;
      const r = button.getBoundingClientRect();
      const shift = (r.left + r.width / 2 - innerWidth / 2) / (track.offsetWidth / 3);
      loop.progress(gsap.utils.clamp(0, 0.999, loop.progress() + shift));
      gsap.killTweensOf(loop);
      loop.timeScale(0);
    }
  });
  listen('focusout', () => { focus = false; row.scrollLeft = 0; pace(); });
  const seen = new IntersectionObserver(([entry]) => loop.paused(!entry.isIntersecting));
  seen.observe(row);

  listen('click', (e: MouseEvent) => {
    const button = (e.target as Element).closest('button');
    if (button) rain(button);
  });
  return () => { on.abort(); seen.disconnect(); };
});

/** Los símbolos salen de debajo de la barra de navegación y caen por la pantalla. */
function rain(button: HTMLButtonElement) {
  const layers = document.querySelectorAll('.rain');
  if (layers.length >= 3) layers[0].remove();

  const symbols: string[] = JSON.parse(button.dataset.symbols!);
  const icon = button.querySelector('svg');
  const layer = document.createElement('div');
  layer.className = 'rain';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.setProperty('--brand', button.style.getPropertyValue('--brand'));
  const top = header.getBoundingClientRect().bottom - 7;
  layer.style.top = `${top}px`;

  const total = innerWidth < 768 ? 18 : 34;
  const height = innerHeight - top;
  const pieces = Array.from({ length: total }, (_, i) => {
    const piece = document.createElement('span');
    if (icon && i % 4 === 0) piece.append(icon.cloneNode(true));
    else piece.textContent = symbols[i % symbols.length];
    // Un hueco por pieza, repartidos por todo el ancho, para que no caigan amontonadas.
    piece.style.left = `${((i + gsap.utils.random(0.1, 0.9)) / total) * 92 + 2}%`;
    piece.style.fontSize = `${gsap.utils.random(1, innerWidth < 768 ? 1.6 : 2.3)}rem`;
    return piece;
  });
  layer.append(...pieces);
  document.body.append(layer);

  gsap.timeline({ onComplete: () => layer.remove() }).fromTo(pieces,
    { y: -80, rotation: () => gsap.utils.random(-25, 25) },
    {
      y: height + 80, x: () => gsap.utils.random(-60, 60), rotation: () => gsap.utils.random(-160, 160),
      duration: () => gsap.utils.random(1.5, 2.6), delay: () => gsap.utils.random(0, 0.9), ease: 'power1.in',
    });
}
