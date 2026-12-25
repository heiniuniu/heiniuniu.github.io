(() => {
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  function toggleMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) toggleMenu(false);
  });

  // 索引直接随静态页面生成，输入的查询词只在本机匹配。
  const dialog = document.querySelector('#search');
  const query = document.querySelector('#query');
  const links = [...dialog.querySelectorAll('.results a')];
  const search = document.querySelector('#open-search');
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) search.querySelector('kbd').textContent = 'Ctrl K';

  function filter() {
    const terms = query.value.toLowerCase().trim().split(/\s+/);
    let found = 0;
    links.forEach(link => {
      const index = [link.textContent, link.dataset.search].join(' ').toLowerCase();
      link.hidden = !terms.every(term => index.includes(term));
      if (!link.hidden) found++;
    });
    document.querySelector('#match-count').textContent = found
      ? (terms[0] ? '找到 ' + found + ' 篇文章' : '全部文章')
      : '没找到相关文章，换个关键词试试。';
  }
  function openSearch() {
    toggleMenu(false);
    query.value = '';
    filter();
    dialog.showModal();
    query.focus();
  }
  search.addEventListener('click', openSearch);
  query.addEventListener('input', filter);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggleMenu(false);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openSearch();
    }
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('a')) dialog.close();
  });
  dialog.addEventListener('keydown', e => {
    // 输入法选词期间，回车和方向键交给输入法。
    if (e.isComposing) return;
    const results = links.filter(link => !link.hidden);
    if (e.key === 'Enter' && e.target === query) {
      e.preventDefault();
      results[0]?.click();
    }
    if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const items = [query, ...results];
    const step = e.key === 'ArrowUp' ? -1 : 1;
    items[(items.indexOf(e.target) + step + items.length) % items.length].focus();
  });

  // 标签写到网址，分享链接或前进、后退时保留筛选。
  const groups = [...document.querySelectorAll('[data-group]')];
  function selectTag() {
    const hash = location.hash.slice(1);
    const selected = groups.find(group => encodeURIComponent(group.dataset.group) === hash);
    const name = selected?.dataset.group || 'all';
    groups.forEach(group => group.hidden = group.dataset.group !== name);
    document.querySelectorAll('.filters a').forEach(a => {
      a.setAttribute('aria-current', String(a.hash === '#' + encodeURIComponent(name)));
    });
  }
  if (groups.length) {
    window.addEventListener('hashchange', selectTag);
    selectTag();
  }

  document.querySelectorAll('.prose pre').forEach(pre => {
    const region = document.createElement('div');
    region.className = 'snippet';
    pre.before(region);
    const button = document.createElement('button');
    const icon = document.querySelector('#copy').content;
    button.setAttribute('aria-label', '复制代码');
    button.title = '复制代码';
    button.append(icon.cloneNode(true));
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        button.textContent = '已复制';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        button.textContent = '请手动复制';
      }
      setTimeout(() => button.replaceChildren(icon.cloneNode(true)), 1600);
    });
    region.append(pre, button);
  });
})();
