import './theme';
import './pointer';
import './scroll';
import './tech';
import './contact';
import './anchors';

// Menú móvil: se cierra al elegir destino.
const menu = document.getElementById('menu');
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) menu.hidePopover();
});

// Cambio de idioma sin perder el punto de lectura: las secciones comparten id en ambos idiomas.
const KEY = 'lang-scroll';
document.querySelector('[data-lang-link]')?.addEventListener('click', () => {
  const current = [...document.querySelectorAll<HTMLElement>('main > section[id], footer[id]')]
    .filter((s) => s.getBoundingClientRect().top <= innerHeight / 3)
    .at(-1);
  if (!current) return;
  sessionStorage.setItem(KEY, JSON.stringify({ id: current.id, offset: current.getBoundingClientRect().top }));
});
const saved = sessionStorage.getItem(KEY);
if (saved) {
  sessionStorage.removeItem(KEY);
  const { id, offset } = JSON.parse(saved);
  const target = document.getElementById(id);
  if (target) scrollTo({ top: target.getBoundingClientRect().top + scrollY - offset, behavior: 'instant' });
}
