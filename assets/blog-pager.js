(() => {
  const section = document.querySelector('#notes[data-posts-url]');
  if (!section) return;

  const pageSize = 3;
  let total = Number(section.dataset.postCount);
  if (total <= pageSize) return;

  const list = section.querySelector('#blog-posts');
  const pager = section.querySelector('#blog-pager');
  const newer = section.querySelector('#blog-newer');
  const older = section.querySelector('#blog-older');
  const range = section.querySelector('#blog-range');
  let posts;
  let page = 0;
  let loading = false;

  function updateControls() {
    newer.setAttribute('aria-disabled', String(loading || page === 0));
    older.setAttribute('aria-disabled', String(loading || (page + 1) * pageSize >= total));
    range.textContent = loading
      ? 'loading posts…'
      : `${page * pageSize + 1}–${Math.min((page + 1) * pageSize, total)} of ${total}`;
  }

  function render(post) {
    const article = document.createElement('article');
    article.className = 'note';

    const time = document.createElement('time');
    time.className = 'date';
    time.dateTime = post.date;
    time.textContent = post.displayDate;

    const heading = document.createElement('h3');
    const link = document.createElement('a');
    link.href = post.url;
    link.textContent = post.title;
    heading.append(link);

    const excerpt = document.createElement('p');
    excerpt.textContent = post.excerpt;
    article.append(time, heading, excerpt);
    return article;
  }

  async function showPage(nextPage) {
    const start = nextPage * pageSize;
    if (loading || nextPage < 0 || start >= total) return;

    let failed = false;
    try {
      if (!posts) {
        loading = true;
        updateControls();

        const response = await fetch(section.dataset.postsUrl);
        if (!response.ok) throw new Error('Post index unavailable');

        posts = await response.json();
        total = posts.length;
      }

      if (start < total) {
        list.replaceChildren(...posts.slice(start, start + pageSize).map(render));
        page = nextPage;
      }
    } catch {
      failed = true;
      posts = undefined;
    } finally {
      loading = false;
      updateControls();
      if (failed) range.textContent = 'couldn’t load posts. try again or open all posts.';
    }
  }

  newer.addEventListener('click', () => showPage(page - 1));
  older.addEventListener('click', () => showPage(page + 1));
  pager.hidden = false;
  updateControls();
})();
