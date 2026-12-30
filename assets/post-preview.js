// Long quoted posts collapse in web views. RSS readers and no-script visitors get the full text.
(() => {
  const shortPostLimit = 280;
  const previewLength = 250;
  const attachment = 'blockquote, figure, video, audio, picture, img, iframe';
  const textOf = el => el.textContent.trim().replace(/\s+/g, ' ');

  function collapse(body, index) {
    // Preserve the existing article previews in RSS views.
    const article = body.previousElementSibling?.matches('h2');
    const blocks = Array.from(body.children);
    const writing = blocks.filter(el => !el.matches(attachment) && textOf(el));
    const text = writing.map(textOf).join(' ');
    const length = Array.from(text).length;
    if (!article && (length <= shortPostLimit || !body.querySelector('blockquote'))) return;

    // Preserve complete opening paragraphs and their links. Stop at a word boundary.
    const marker = body.dataset.previewEnd;
    let cut = marker && writing.find(el => textOf(el).startsWith(marker));
    let end = marker;
    if (!cut) {
      let remaining = article ? Math.min(previewLength, Math.floor(length * 0.8)) : previewLength;
      for (const el of writing) {
        const chars = Array.from(textOf(el));
        if (chars.length > remaining) {
          cut = el;
          // Prefer a nearby sentence ending for articles, especially after a short introduction.
          const sample = chars.slice(0, remaining + 1).join('');
          end = sample.replace(/\S*$/, '').trimEnd() || chars.slice(0, remaining).join('');
          if (article) {
            const sentence = chars.slice(0, remaining + 70).join('').match(/^.*[.!?](?=\s|$)/u);
            if (sentence && sentence[0].length >= remaining - 55) end = sentence[0];
            else if (remaining < 55) end = '';
          }
          break;
        }
        remaining -= chars.length + 1;
        if (remaining < 0) remaining = 0;
      }
    }
    if (!cut && !article) return;
    if (article && (!cut || !cut.matches('p, ul, ol'))) {
      cut = body.firstElementChild;
      end = '';
    }
    if (!cut) return;

    const preview = document.createElement('p');
    const rest = document.createElement('div');
    rest.id = 'post-continuation-' + index;
    rest.tabIndex = -1;
    rest.hidden = true;
    cut.before(preview, rest);

    // Keep trailing quotes and attachments visible for posts. Fold the entire article.
    const last = article ? blocks.at(-1) : writing.at(-1);
    for (const block of blocks.slice(blocks.indexOf(cut), blocks.indexOf(last) + 1)) {
      rest.append(block);
    }

    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'post-more';
    more.textContent = 'Show more';
    more.setAttribute('aria-controls', rest.id);
    more.setAttribute('aria-expanded', 'false');
    if (end) preview.append(end + (/[.!?]$/.test(end) ? ' ' : '… '));
    preview.append(more);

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
  }

  document.querySelectorAll('.post-feed .post-body, .post-permalink .post-body, .rss-feed .post-body').forEach(collapse);
})();
