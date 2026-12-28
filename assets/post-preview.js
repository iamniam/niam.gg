// Only opted-in feed entries collapse. Permalinks, RSS and no-script readers get the full post.
document.querySelectorAll('.post-feed [data-preview-end]').forEach((body, index) => {
  const end = body.dataset.previewEnd;
  const cut = Array.from(body.children).find(el => el.matches('p') && el.textContent.startsWith(end));
  if (!cut || !end) return;

  const preview = document.createElement('p');
  const rest = document.createElement('div');
  rest.id = 'post-continuation-' + index;
  rest.tabIndex = -1;
  rest.hidden = true;
  cut.before(preview, rest);

  // Keep the quoted post and any attached media visible below the preview.
  while (rest.nextElementSibling?.matches('p, ul, ol')) {
    rest.append(rest.nextElementSibling);
  }

  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'post-more';
  more.textContent = 'Show more';
  more.setAttribute('aria-controls', rest.id);
  more.setAttribute('aria-expanded', 'false');
  preview.append(end + '… ', more);

  const less = document.createElement('button');
  less.type = 'button';
  less.className = 'post-less';
  less.textContent = 'Show less';
  less.setAttribute('aria-controls', rest.id);
  less.setAttribute('aria-expanded', 'true');
  rest.append(less);

  more.addEventListener('click', () => {
    preview.hidden = true;
    rest.hidden = false;
    rest.focus({ preventScroll: true });
  });

  less.addEventListener('click', () => {
    rest.hidden = true;
    preview.hidden = false;
    more.focus({ preventScroll: true });
    if (body.getBoundingClientRect().top < 0) {
      body.closest('article').scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  });
});
