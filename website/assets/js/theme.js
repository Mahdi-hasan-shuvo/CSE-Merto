const STORAGE_KEY = 'cse-merto-theme';

export function initTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) document.documentElement.dataset.theme = stored;

  document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem(STORAGE_KEY, next);
      btn.setAttribute('aria-pressed', String(next === 'dark'));
    });
  });
}
