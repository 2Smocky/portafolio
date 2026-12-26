// Panel de contacto. Al cerrarlo se conserva lo escrito; si el envío falla, también.
const drawer = document.querySelector<HTMLDialogElement>('[data-drawer]');
const form = drawer?.querySelector<HTMLFormElement>('[data-contact]');
if (drawer && form) {
  const done = drawer.querySelector<HTMLElement>('[data-done]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const category = form.querySelector<HTMLSelectElement>('[data-category]')!;
  const area = form.querySelector<HTMLSelectElement>('[data-area]')!;
  const categories: Record<string, [string, string][]> = JSON.parse(category.dataset.category!);
  const areaFirst = category.options[0].text;

  const fillCategories = () => {
    const list = categories[area.value] ?? [];
    category.replaceChildren(new Option(list.length ? category.dataset.choose : areaFirst, ''), ...list.map(([value, text]) => new Option(text, value)));
  };
  area.addEventListener('change', fillCategories);
  // Firefox recuerda el área al recargar.
  if (area.value) fillCategories();

  const showForm = (visible: boolean) => { form.hidden = !visible; done.hidden = visible; };

  document.querySelectorAll('[data-open-contact]').forEach((b) => b.addEventListener('click', () => {
    showForm(true);
    drawer.showModal();
  }));
  drawer.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => drawer.close()));
  // Clic fuera: solo si empieza y termina en el fondo, para no cerrar al seleccionar texto.
  let outside = false;
  drawer.addEventListener('pointerdown', (e) => { outside = e.target === drawer; });
  drawer.addEventListener('click', (e) => { if (outside && e.target === drawer) drawer.close(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.ariaBusy === 'true') return;
    const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    const label = button.textContent;
    form.ariaBusy = 'true';
    button.ariaDisabled = 'true';
    button.textContent = form.dataset.sending!;
    status.textContent = '';
    try {
      const answer = await fetch(form.action, { method: 'POST', body: new FormData(form), signal: AbortSignal.timeout(15000) });
      if (!answer.ok) throw new Error(String(answer.status));
      form.reset();
      fillCategories();
      showForm(false);
      done.focus();
    } catch {
      status.textContent = form.dataset.error!;
    } finally {
      form.ariaBusy = null;
      button.ariaDisabled = null;
      button.textContent = label;
    }
  });
}
