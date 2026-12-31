// Enhance the existing collection list; the disclosure grids remain a no-JS fallback.
(() => {
  const dialog = document.querySelector('#photo-carousel');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const track = dialog.querySelector('.photo-carousel-track');
  const title = dialog.querySelector('#photo-carousel-title');
  const count = dialog.querySelector('.photo-carousel-count');
  const prev = dialog.querySelector('.photo-carousel-prev');
  const next = dialog.querySelector('.photo-carousel-next');
  const close = dialog.querySelector('.photo-carousel-close');
  let active = null;
  let index = 0;
  let frame = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function updatePosition() {
    if (!active || !track.clientHeight) return;
    const position = Math.max(0, Math.min(active.links.length - 1, Math.round(track.scrollTop / track.clientHeight)));
    index = position;
    const label = (index + 1) + ' / ' + active.links.length;
    if (count.textContent !== label) count.textContent = label;
    const focused = document.activeElement;
    prev.disabled = index === 0;
    next.disabled = index === active.links.length - 1;
    if (focused === prev && prev.disabled) (next.disabled ? close : next).focus({preventScroll: true});
    if (focused === next && next.disabled) (prev.disabled ? close : prev).focus({preventScroll: true});
    active.links.forEach((link, i) => { link.tabIndex = i === index ? 0 : -1; });
  }

  function goTo(position, instant = false) {
    if (!active) return;
    const target = Math.max(0, Math.min(active.links.length - 1, position));
    track.scrollTo({top: target * track.clientHeight, behavior: instant || reducedMotion.matches ? 'auto' : 'smooth'});
  }

  function openCollection(collection) {
    if (dialog.open || active) return;
    active = collection;
    title.textContent = collection.name;
    track.replaceChildren(...collection.links);
    index = 0;
    count.textContent = '1 / ' + collection.links.length;
    prev.disabled = true;
    next.disabled = collection.links.length <= 1;
    document.documentElement.classList.add('photo-carousel-open');
    dialog.showModal();
    track.scrollTop = 0;
    updatePosition();
    close.focus({preventScroll: true});
  }

  document.querySelectorAll('.photo-category .photo-collection').forEach(details => {
    const summary = details.querySelector('summary');
    const grid = details.querySelector('.photo-grid');
    if (!summary || !grid) return;
    const links = Array.from(grid.querySelectorAll('a'));
    if (!links.length) return;
    const name = summary.firstChild.textContent.trim();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'photo-carousel-trigger';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    const label = document.createElement('span');
    label.append(...Array.from(summary.childNodes).map(node => node.cloneNode(true)));
    button.append(label);
    const collection = {name, links, grid, button};
    button.addEventListener('click', () => openCollection(collection));
    details.replaceWith(button);
  });

  track.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      updatePosition();
    });
  }, {passive: true});
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (!active || !dialog.open) return;
      track.scrollTop = index * track.clientHeight;
      updatePosition();
    }).observe(track);
  }
  prev.addEventListener('click', () => goTo(index - 1));
  next.addEventListener('click', () => goTo(index + 1));
  close.addEventListener('click', () => dialog.close());
  document.addEventListener('keydown', event => {
    if (!dialog.open || !active) return;
    if (event.key === 'ArrowUp' || event.key === 'PageUp') {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === 'ArrowDown' || event.key === 'PageDown') {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(active.links.length - 1, true);
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('photo-carousel-open');
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (!active) return;
    const collection = active;
    active = null;
    collection.grid.replaceChildren(...collection.links);
    track.scrollTop = 0;
    collection.button.focus({preventScroll: true});
  });
})();