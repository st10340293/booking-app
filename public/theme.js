// Light or dark. Runs in <head> before first paint so the page never flashes.
// A saved choice wins; otherwise the device setting decides.
(() => {
  const KEY = 'chairtime.theme';
  const root = document.documentElement;
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const saved = () => {
    try { const v = localStorage.getItem(KEY); return v === 'dark' || v === 'light' ? v : null; } catch { return null; }
  };
  const apply = () => {
    const t = saved() ?? (mq.matches ? 'dark' : 'light');
    root.dataset.theme = t;
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = t === 'dark' ? '#14130f' : '#f4efe6';
    for (const b of document.querySelectorAll('[data-theme-toggle]')) b.setAttribute('aria-pressed', String(t === 'dark'));
  };
  apply();
  mq.addEventListener?.('change', apply);
  window.addEventListener('storage', (e) => { if (e.key === KEY) apply(); });
  document.addEventListener('DOMContentLoaded', apply);
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('[data-theme-toggle]')) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch { /* private mode: lasts until reload */ }
    apply();
  });
})();
