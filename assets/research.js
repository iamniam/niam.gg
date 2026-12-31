(() => {
  const log = document.getElementById('research');
  const field = document.getElementById('research-search');
  const topic = document.getElementById('research-topic');
  const clear = document.getElementById('research-clear');
  const toggle = document.getElementById('research-toggle');
  const empty = document.getElementById('research-empty');
  const count = document.getElementById('research-count');
  const notes = Array.from(log.querySelectorAll('details[data-topic]'));
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '').replace(/[-–—]+/g, ' ');
  const index = notes.map(note => normalize(note.textContent + ' ' +
    Array.from(note.querySelectorAll('p a'), link => link.hostname).join(' ')));
  let visible = notes;

  function updateToggle() {
    toggle.hidden = !visible.length;
    toggle.textContent = visible.every(note => note.open) ? 'collapse all' : 'expand all';
  }

  function filter() {
    const words = normalize(field.value).split(/\s+/).filter(Boolean);
    visible = notes.filter((note, i) => {
      note.hidden = (topic.value && note.dataset.topic !== topic.value) ||
        !words.every(word => index[i].includes(word));
      return !note.hidden;
    });
    for (const section of log.querySelectorAll('section')) {
      section.hidden = !section.querySelector('details:not([hidden])');
    }
    const active = words.length > 0 || !!topic.value;
    count.textContent = (active ? visible.length + ' of ' : '') + notes.length + ' notes';
    clear.hidden = !active;
    empty.hidden = visible.length > 0;
    updateToggle();
  }

  function reset() {
    field.value = '';
    topic.value = '';
    filter();
  }

  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!notes.includes(target)) return;
    if (target.hidden) reset();
    target.open = true;
    target.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  clear.addEventListener('click', () => { reset(); field.focus(); });
  toggle.addEventListener('click', () => {
    const expand = visible.some(note => !note.open);
    visible.forEach(note => { note.open = expand; });
    updateToggle();
  });
  notes.forEach(note => note.addEventListener('toggle', updateToggle));
  field.addEventListener('input', filter);
  topic.addEventListener('change', filter);
  window.addEventListener('hashchange', reveal);
  document.getElementById('research-tools').hidden = false;
  filter();
  reveal();
})();
