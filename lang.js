// English / Norwegian toggle. English is the default; a visitor's choice is remembered.
(function () {
  var titles = {
    en: 'Einar Bakke · Associate Professor of Finance',
    nb: 'Einar Bakke · Førsteamanuensis i Finans'
  };

  function apply(lang) {
    document.documentElement.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* storage blocked */ }
  var start = saved === 'nb' ? 'nb' : 'en';
  document.documentElement.lang = start; // before first paint, so the page doesn't flash

  document.addEventListener('DOMContentLoaded', function () {
    apply(start);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        apply(b.dataset.lang);
        try { localStorage.setItem('lang', b.dataset.lang); } catch (e) { /* storage blocked */ }
      });
    });
  });
})();
