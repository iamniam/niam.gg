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

  // Use the stable fragment for each note, even when filters are active.
  function shareLink(note) {
    const url = new URL(location.href);
    url.search = '';
    url.hash = note.id;
    return url.href;
  }

  function addShare(note) {
    const subject = note.querySelector('summary .subject');
    const title = note.querySelector('summary strong')?.textContent.trim();
    if (!subject || !note.id || !title) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'note-share';
    button.title = 'share note';
    button.setAttribute('aria-label', 'share note: ' + title);
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 16V3m-4 4 4-4 4 4M8 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-3"/></svg>';
    const status = document.createElement('span');
    status.className = 'note-share-status';
    status.setAttribute('role', 'status');
    let feedbackTimer;
    function feedback(text) {
      clearTimeout(feedbackTimer);
      status.textContent = text;
      feedbackTimer = setTimeout(() => { status.textContent = ''; }, 2400);
    }
    button.addEventListener('click', async event => {
      // Do not toggle the disclosure when selecting its share control.
      event.preventDefault();
      event.stopPropagation();
      if (!note.open) return;
      const url = shareLink(note);
      if (navigator.share) {
        try {
          await navigator.share({ title, url });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        feedback('copied');
      } catch {
        window.prompt('copy link to this note:', url);
      }
    });
    subject.append(button, status);
  }

  notes.forEach(addShare);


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
