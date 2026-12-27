// Visitor counts without cookies (Umami). Addresses are sent without their ?query and #hash,
// because those can hold a ZIP code or form answers. No answer is ever sent.
(() => {
  const s = document.createElement('script');
  s.src = 'https://cloud.umami.is/script.js';
  s.async = true;
  s.dataset.websiteId = '2f7fb842-cfac-4e62-b6d7-b69993901131';
  s.dataset.domains = 'alisebuild.com,www.alisebuild.com';
  s.dataset.excludeSearch = 'true';
  s.dataset.excludeHash = 'true';
  s.dataset.doNotTrack = 'true';
  const wait = [];
  const track = n => { try { window.umami ? window.umami.track(n) : wait.push(n); } catch {} };
  s.onload = () => wait.splice(0).forEach(track);
  s.onerror = () => { wait.length = 0; };
  document.head.append(s);

  // Which question a visitor reached, never what they chose. Skipped questions count as reached.
  const STEPS = ['', 'Questions 2 Problems', 'Questions 3 Space', 'Questions 4 Look', 'Questions 5 Home', 'Questions 6 Result'];
  const AT = { room: 0, why: 1, out: 2, wide: 2, look: 3, home: 4, result: 5 };
  let seen = 0;
  window.guideStep = k => { while (seen < (AT[k] || 0)) track(STEPS[++seen]); };

  const est = u => /^https:\/\/tally\.so\//.test(String(u));
  addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (est(a.href)) track('Estimate opened');
    else if (a.protocol === 'mailto:') track('Email opened');
  }, true);
  const open = window.open;
  window.open = function (u) { if (est(u)) track('Estimate opened'); return open.apply(this, arguments); };
})();
