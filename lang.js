// The language menu: closes on a click elsewhere, Esc or a choice; on the privacy page, which holds every language, it shows
// the one being read (its #ko, #en or #ja).
(() => {
  const menu = document.querySelector('.lang');
  if (!menu) return;
  const button = menu.querySelector('summary');
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; button.focus(); } });
  menu.querySelectorAll('.list a').forEach((a) => a.addEventListener('click', () => { menu.open = false; }));

  const articles = ['ko', 'en', 'ja'].map((code) => document.getElementById(code));
  if (articles.some((one) => !one)) return;
  const show = () => {
    const code = ['ko', 'en', 'ja'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'ko';
    articles.forEach((one) => { one.hidden = one.id !== code; });
    menu.querySelectorAll('.list a').forEach((a) => {
      if (a.lang === code) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      if (a.lang === code) button.querySelector('.full').textContent = a.textContent;
    });
    button.querySelector('.code').textContent = code.toUpperCase();
    window.scrollTo(0, 0);
  };
  addEventListener('hashchange', show);
  show();
})();
