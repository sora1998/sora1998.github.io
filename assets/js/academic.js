(() => {
  'use strict';
  const archive = document.querySelector('#publication-archive');
  if (!archive) return;
  const papers = [...archive.querySelectorAll('.paper')];
  const groups = [...archive.querySelectorAll('.publication-year')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#paper-search');
  const count = document.querySelector('#paper-count');
  const empty = document.querySelector('#no-papers');
  let filter = 'all';
  const paperText = new Map(papers.map(paper => [paper, `${paper.textContent} ${paper.dataset.topic || ''}`.toLowerCase()]));
  function update() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    papers.forEach(paper => {
      const matches = (filter === 'all' || paper.dataset.category === filter) && paperText.get(paper).includes(query);
      paper.hidden = !matches;
      if (matches) visible += 1;
    });
    groups.forEach(group => { group.hidden = ![...group.querySelectorAll('.paper')].some(paper => !paper.hidden); });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    count.textContent = `${visible} ${visible === 1 ? 'paper' : 'papers'}`;
    empty.hidden = visible !== 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; update(); }));
  search.addEventListener('input', update);
  document.querySelectorAll('[data-enhancement]').forEach(element => { element.hidden = false; });
  update();
})();

(() => {
  'use strict';
  const stats = document.querySelector('.reading-stats');
  if (!stats) return;

  const key = 'enze-paper-clicks-v1';
  const total = stats.querySelector('[data-total]');
  const list = stats.querySelector('ol');
  const clear = stats.querySelector('button');
  const catalog = new Map(Array.from(stats.querySelectorAll('[data-paper]'), item =>
    [item.dataset.paper, item]));
  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(key) || '{}');
      return new Map([...catalog.keys()].map(id => [id,
        Number.isSafeInteger(data[id]) && data[id] > 0 ? data[id] : 0]));
    } catch {
      return new Map();
    }
  }
  function render() {
    const counts = load();
    const sorted = [...counts].sort((a,b) => b[1] - a[1]);
    const clicks = sorted.reduce((sum, pair) => sum + pair[1], 0);
    stats.hidden = !counts.size;
    list.hidden = clear.hidden = !clicks;
    total.textContent = clicks.toLocaleString('en-US') + (clicks === 1 ? ' paper link click' : ' paper link clicks');
    for (const [id,count] of sorted) {
      const item = catalog.get(id);
      item.hidden = count === 0;
      item.querySelector('strong').textContent = count.toLocaleString('en-US');
      item.style.setProperty('--share', (clicks ? count / sorted[0][1] * 100 : 0) + '%');
      list.append(item);
    }
  }
  function record(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (!link.closest('main, .reading-stats')) return;
    const card = link.closest('article[data-publication]');
    const id = card ? card.dataset.publication : (link.origin === location.origin ? link.pathname : '');
    if (card && !link.closest('.paper-links,h3,.detail-links,.article-content')) return;
    if (!catalog.has(id)) return;
    const counts = load();
    if (!counts.has(id)) return;
    counts.set(id, counts.get(id) + 1);
    try {
      localStorage.setItem(key, JSON.stringify(Object.fromEntries([...counts].filter(([,n]) => n))));
      render();
    } catch { /* Storage may be disabled. Navigation still works. */ }
  }
  document.addEventListener('click', record);
  document.addEventListener('auxclick', record);
  window.addEventListener('pageshow', render);
  window.addEventListener('storage', e => { if (!e.key || e.key === key) render(); });
  clear.addEventListener('click', () => {
    try { localStorage.removeItem(key); } catch { return; }
    render();
    stats.querySelector('summary').focus();
  });
  render();
})();
