const toggle = document.querySelector('.mode');

function updateThemeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  toggle.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
  toggle.setAttribute('aria-pressed', String(dark));
}

updateThemeLabel();
toggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('hong-theme', theme); } catch {}
  updateThemeLabel();
});

// Old portfolio links carry the archive filters on the blog root.
if (location.pathname === '/') {
  const params = new URLSearchParams(location.search);
  if (['page', 'category', 'tag', 'search'].some(key => params.has(key)) || location.hash === '#journal-writing') {
    location.replace('/archive/' + location.search + location.hash);
  }
}

const archive = document.querySelector('.archive');
if (archive) setupArchive(archive);

function setupArchive(section) {
  const input = section.querySelector('input');
  const filters = [...section.querySelectorAll('[data-filter]')];
  const articles = [...section.querySelectorAll('.article')];
  const pagination = section.querySelector('.pagination');
  const pageSize = 9;
  section.querySelector('.search').hidden = false;
  section.querySelector('.filters').hidden = false;

  function updateQuery(key, value, replace = false) {
    const url = new URL(location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    url.searchParams.delete('page');
    if (key === 'category') url.searchParams.delete('tag');
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
    render();
  }

  function render() {
    const params = new URLSearchParams(location.search);
    const category = params.get('category') || '';
    const tag = params.get('tag') || '';
    const search = params.get('search') || '';
    input.value = search;
    const matches = articles.filter(article => {
      const tags = JSON.parse(article.dataset.tags || '[]');
      return (!category || category === article.dataset.category || tags.includes(category)) &&
        (!tag || tags.includes(tag)) &&
        (article.textContent + ' ' + tags.join(' ')).toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
    });
    const pages = Math.ceil(matches.length / pageSize);
    const page = Math.min(Math.max(1, Number.parseInt(params.get('page'), 10) || 1), pages || 1);
    const visible = new Set(matches.slice((page - 1) * pageSize, page * pageSize));
    articles.forEach(article => { article.hidden = !visible.has(article); });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category && !tag)));
    section.querySelector('#empty').hidden = matches.length > 0;
    section.querySelector('#results').textContent = matches.length + '편' + (pages ? ', ' + page + '페이지' : '');
    pagination.replaceChildren();
    if (pages < 2) return;
    for (let n = 1; n <= pages; n++) {
      const link = document.createElement('a');
      const url = new URL(location.href);
      url.searchParams.set('page', String(n));
      url.hash = 'journal-writing';
      link.href = url.toString();
      link.textContent = String(n);
      link.setAttribute('aria-label', n + '페이지');
      if (n === page) link.setAttribute('aria-current', 'page');
      pagination.append(link);
    }
  }

  filters.forEach(button => button.addEventListener('click', () => updateQuery('category', button.dataset.filter)));
  input.addEventListener('input', () => updateQuery('search', input.value, true));
  window.addEventListener('popstate', render);
  render();
}

const desktopToggle = document.querySelector('.desktop-toggle');
const desktopSize = matchMedia('(min-width: 1200px)');

function updateDesktopToggle() {
  const compact = document.documentElement.classList.contains('sidebar-compact');
  desktopToggle.title = compact ? '사이드바 펼치기' : '사이드바 접기';
  desktopToggle.setAttribute('aria-label', desktopToggle.title);
  desktopToggle.setAttribute('aria-expanded', String(!compact));
}

desktopToggle.hidden = false;
updateDesktopToggle();
desktopToggle.addEventListener('click', () => {
  const compact = document.documentElement.classList.toggle('sidebar-compact');
  try { localStorage.setItem('hong-sidebar', compact ? 'compact' : 'expanded'); } catch {}
  updateDesktopToggle();
});

const menu = document.querySelector('#blog-menu');
const menuToggle = document.querySelector('.menu-toggle');
if (menu && typeof menu.showModal === 'function') {
  menuToggle.hidden = false;
  menuToggle.addEventListener('click', () => {
    menu.showModal();
    menuToggle.setAttribute('aria-expanded', 'true');
  });
  desktopSize.addEventListener('change', ({ matches }) => {
    if (matches && menu.open) {
      menu.close();
      desktopToggle.focus({ preventScroll: true });
    }
  });
  menu.addEventListener('close', () => menuToggle.setAttribute('aria-expanded', 'false'));
  menu.addEventListener('click', event => {
    if (event.target === menu) {
      const rect = menu.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX >= rect.right ||
          event.clientY < rect.top || event.clientY >= rect.bottom) menu.close();
    }
  });
}

document.querySelectorAll('.menu-links').forEach(nav => {
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (menu.open) menu.close();
    if (location.pathname === '/') openLinkedTrack(link.hash);
  });
});

function openLinkedTrack(hash) {
  if (!hash.startsWith('#track-')) return;
  const card = document.getElementById(hash.slice(1));
  if (!card?.classList.contains('track-card')) return;
  const list = card.querySelector('details');
  if (list) list.open = true;
  card.focus({ preventScroll: true });
}

if (location.pathname === '/') {
  openLinkedTrack(location.hash);
  window.addEventListener('hashchange', () => openLinkedTrack(location.hash));
}
