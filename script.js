(function () {
  var LANGS = ['nl', 'en'];

  function readStored() {
    try {
      return window.localStorage.getItem('lang');
    } catch (e) {
      return null;
    }
  }

  function store(lang) {
    try {
      window.localStorage.setItem('lang', lang);
    } catch (e) {
      /* storage unavailable: the choice just won't persist */
    }
  }

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-' + lang + ']').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });
    document.querySelectorAll('.lang-switch button[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    store(lang);
  }

  function setTopic(btn, open) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function toggleTopic(btn) {
    var opening = btn.getAttribute('aria-expanded') !== 'true';
    var entry = btn.closest('.experience');
    if (opening && entry) {
      entry.querySelectorAll('button.topic[aria-expanded="true"]').forEach(function (other) {
        setTopic(other, false);
      });
    }
    setTopic(btn, opening);
  }

  function init() {
    document.documentElement.classList.add('js');
    var stored = readStored();
    setLanguage(LANGS.indexOf(stored) !== -1 ? stored : 'nl');
    document.querySelectorAll('.lang-switch button[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
    document.querySelectorAll('button.topic').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleTopic(btn);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Back/forward cache restores the page as it was; re-apply a language chosen on another page.
  window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    var stored = readStored();
    if (LANGS.indexOf(stored) !== -1) setLanguage(stored);
  });
})();
