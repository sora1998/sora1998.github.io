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
  const slot = document.querySelector('#visitor-slot');
  if (!slot) return;
  const status = document.querySelector('#visitors [role="status"]');
  const retry = document.querySelector('#visitors button');
  if (location.hostname !== 'sora1998.github.io') {
    status.textContent = 'Live statistics are available on sora1998.github.io.';
    return;
  }

  let frame, timer;
  function unavailable() {
    clearTimeout(timer);
    status.textContent = 'Live visitor data is unavailable. FeedPulse may be blocked or offline.';
    retry.hidden = false;
  }

  function load() {
    retry.hidden = true;
    status.textContent = 'Loading the visitor map and page views…';
    frame = document.createElement('iframe');
    frame.title = 'Worldwide visitors in the past 24 hours and total page views since installation';
    frame.sandbox = 'allow-scripts allow-popups allow-popups-to-escape-sandbox';
    frame.referrerPolicy = 'no-referrer';
    frame.src = slot.dataset.src;
    slot.replaceChildren(frame);
    timer = setTimeout(unavailable, 10000);
  }

  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow) return;
    if (event.data?.type === 'visitor-unavailable') {
      unavailable();
      return;
    }
    if (event.data?.type !== 'visitor-height') return;
    const height = event.data.height;
    if (Number.isInteger(height) && height > 0 && height <= 640) {
      clearTimeout(timer);
      frame.height = height + 2;
      slot.classList.add('is-ready');
    }
  });
  retry.addEventListener('click', load);
  load();
})();
