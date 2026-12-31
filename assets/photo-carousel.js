// Native horizontal scrolling works with or without JavaScript.
// Optional arrows make the row accessible to mouse and keyboard users.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.photo-collection').forEach(collection => {
    const row = collection.querySelector('.photo-carousel-row');
    const controls = collection.querySelector('.photo-carousel-controls');
    if (!row || !controls) return;
    const prev = controls.querySelector('.photo-carousel-prev');
    const next = controls.querySelector('.photo-carousel-next');
    if (!prev || !next) return;
    function update() {
      const max = Math.max(0, row.scrollWidth - row.clientWidth);
      controls.hidden = max <= 2;
      prev.disabled = row.scrollLeft <= 2;
      next.disabled = row.scrollLeft >= max - 2;
    }
    function move(direction) {
      row.scrollBy({left: direction * Math.max(1, row.clientWidth * .85), behavior: reducedMotion.matches ? 'auto' : 'smooth'});
    }
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    row.addEventListener('scroll', update, {passive: true});
    collection.addEventListener('toggle', update);
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(row);
    row.querySelectorAll('img').forEach(img => img.addEventListener('load', update));
    update();
  });
})();