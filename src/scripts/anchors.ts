// Los enlaces internos bajan a su sección sin escribir #seccion en la dirección.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const target = link && document.getElementById(link.hash.slice(1));
  if (!target) return;
  e.preventDefault();
  // El foco acompaña al salto, como en un enlace normal, para teclado y lectores de pantalla.
  if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView();
});

// Si alguien llega con un enlace antiguo a una sección, se respeta el destino y se limpia la dirección.
const clean = () => { if (location.hash) history.replaceState(history.state, '', location.pathname + location.search); };
if (document.readyState === 'complete') clean(); else addEventListener('load', clean);
