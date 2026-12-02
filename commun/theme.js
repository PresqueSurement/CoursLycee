(() => {
  const key = 'pedagogie-theme';
  const root = document.documentElement;
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  let theme;

  try {
    theme = localStorage.getItem(key);
  } catch {
    // Le stockage peut être indisponible pour une page ouverte comme fichier.
  }

  function applyTheme() {
    const dark = theme === 'sombre' || (theme !== 'clair' && systemTheme.matches);
    root.dataset.theme = dark ? 'sombre' : 'clair';
    document.querySelector('#basculer-theme')?.setAttribute('aria-pressed', String(dark));
  }

  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.querySelector('#basculer-theme')?.addEventListener('click', () => {
      theme = root.dataset.theme === 'sombre' ? 'clair' : 'sombre';
      applyTheme();
      try {
        localStorage.setItem(key, theme);
      } catch {
        // Le mode choisi reste actif sur la page ouverte.
      }
    });

    const backToTop = document.querySelector('.retour-haut');
    const header = document.querySelector('.bandeau');
    if (backToTop && header) {
      new IntersectionObserver(([entry]) => {
        backToTop.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
      }).observe(header);
    }

    const contents = document.querySelector('.sommaire details');
    if (contents) {
      const nav = contents.closest('.sommaire');
      const compact = matchMedia('(max-width: 60rem)');
      const adjustAnchors = () =>
        root.style.setProperty('--hauteur-sommaire', nav.offsetHeight + 'px');

      if (compact.matches) {
        contents.open = false;
      }
      adjustAnchors();
      new ResizeObserver(adjustAnchors).observe(nav);

      contents.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !contents.open) return;
        contents.open = false;
        contents.querySelector('summary').focus();
      });

      contents.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        if (!compact.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        contents.open = false;
        adjustAnchors();
      });
    }
  });
})();
