(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const label = toggle.querySelector('.theme-label');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'roimantics.theme';
  let preference;
  try { preference = localStorage.getItem(key); } catch (_) { /* storage unavailable */ }
  if (preference === 'light' || preference === 'dark') root.dataset.theme = preference;
  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');
  const sync = () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    toggle.title = 'Switch to ' + next + ' theme';
    label.textContent = next === 'dark' ? 'Dark' : 'Light';
  };
  toggle.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(key, next); } catch (_) { /* storage unavailable */ }
    sync();
  });
  if (system.addEventListener) system.addEventListener('change', sync);
  sync();
  toggle.hidden = false;
  document.getElementById('year').textContent = new Date().getFullYear();
})();
