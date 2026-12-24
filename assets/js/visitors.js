(() => {
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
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
    status.textContent = 'Loading the visitor map…';
    frame = document.createElement('iframe');
    frame.title = 'Visits in the past 24 hours';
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
