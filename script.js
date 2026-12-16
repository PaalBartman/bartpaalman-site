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

  function setAll(entry, open) {
    var allBtn = entry.querySelector('button.topic-all');
    entry.classList.toggle('show-all', open);
    if (allBtn) allBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    entry.querySelectorAll('button.topic').forEach(function (b) {
      setTopic(b, open && !b.hasAttribute('data-tf-off'));
    });
  }

  function addAllButtons() {
    document.querySelectorAll('section.experience').forEach(function (entry) {
      var first = entry.querySelector('.topics');
      if (!first || !entry.querySelector('button.topic')) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'topic-all';
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('data-nl', 'Alle tekst');
      b.setAttribute('data-en', 'All text');
      b.textContent = 'Alle tekst';
      b.addEventListener('click', function () {
        setAll(entry, !entry.classList.contains('show-all'));
      });
      first.insertBefore(b, first.firstChild);
    });
  }

  function toggleTopic(btn) {
    var entry = btn.closest('.experience');
    if (entry && entry.classList.contains('show-all')) {
      setAll(entry, false);
      setTopic(btn, true);
      return;
    }
    var opening = btn.getAttribute('aria-expanded') !== 'true';
    if (opening && entry) {
      entry.querySelectorAll('button.topic[aria-expanded="true"]').forEach(function (other) {
        setTopic(other, false);
      });
    }
    setTopic(btn, opening);
  }

  // Lowercase the first letter of a topic label, but only when its second letter is lowercase
  // ("Logistiek" -> "logistiek", "SAP/ERP-migraties" stays as it is).
  function lowerFirst(label) {
    if (/[a-zà-ÿ]/.test(label.charAt(1))) return label.charAt(0).toLowerCase() + label.slice(1);
    return label;
  }

  function joinTopics(items, and) {
    if (items.length === 1) return items[0];
    return items.slice(0, -1).join(', ') + ' ' + and + ' ' + items[items.length - 1];
  }

  // CV summary: built from the first experience block after #werkervaring (cv.html only).
  function buildSummary() {
    var summary = document.getElementById('cv-summary');
    var heading = document.getElementById('werkervaring');
    if (!summary || !heading) return;
    var entry = heading.nextElementSibling;
    while (entry && !(entry.tagName === 'SECTION' && entry.classList.contains('experience'))) {
      if (entry.tagName === 'H2') return;
      entry = entry.nextElementSibling;
    }
    if (!entry) return;
    var title = entry.querySelector('h3');
    var meta = entry.querySelector('p.meta');
    if (!title || !meta) return;
    var topicButtons = entry.querySelectorAll('button.topic');

    ['nl', 'en'].forEach(function (lang) {
      var org = title.getAttribute('data-' + lang) || '';
      var role = (meta.getAttribute('data-' + lang) || '').split(' · ')[0];
      var topics = [];
      Array.prototype.forEach.call(topicButtons, function (btn) {
        if (topics.length < 3) topics.push(lowerFirst(btn.getAttribute('data-' + lang) || ''));
      });
      var text;
      if (lang === 'nl') {
        text = role + ' bij ' + org + '.';
        if (topics.length) text += ' Mijn focus: ' + joinTopics(topics, 'en') + '.';
      } else {
        text = role + ' at ' + org + '.';
        if (topics.length) text += ' My focus: ' + joinTopics(topics, 'and') + '.';
      }
      summary.setAttribute('data-' + lang, text);
    });
  }

  // Hobby bubbles on cv.html: toggle the one-line text under the bubble.
  function toggleHobby(btn) {
    var text = document.getElementById(btn.getAttribute('aria-controls'));
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (text) text.hidden = !open;
  }

  // Tag filter: only active on pages with #tag-defs and #tag-filter (cv.html).
  function filterButton(nl, en, tag) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tf-btn';
    btn.setAttribute('data-nl', nl);
    btn.setAttribute('data-en', en);
    btn.setAttribute('aria-pressed', 'false');
    if (tag) btn.setAttribute('data-tag', tag);
    else btn.classList.add('tf-all');
    btn.textContent = nl;
    return btn;
  }

  function setFilteredOut(el, off) {
    if (off) el.setAttribute('data-tf-off', '');
    else el.removeAttribute('data-tf-off');
  }

  function initTagFilter() {
    var defsEl = document.getElementById('tag-defs');
    var filter = document.getElementById('tag-filter');
    if (!defsEl || !filter) return;
    var list = filter.querySelector('.tag-filter-list');
    if (!list) return;

    var defs;
    try {
      defs = JSON.parse(defsEl.textContent).tags || [];
    } catch (e) {
      return;
    }

    var used = {};
    document.querySelectorAll('[data-tags]').forEach(function (el) {
      el.getAttribute('data-tags').split(/\s+/).forEach(function (t) {
        if (t) used[t] = true;
      });
    });

    var selected = {};
    var allBtn = filterButton('Alles zien', 'Show everything', null);
    list.appendChild(allBtn);
    var tagBtns = [];
    defs.forEach(function (def) {
      if (!used[def.id]) return;
      var btn = filterButton(def.nl, def.en, def.id);
      tagBtns.push(btn);
      list.appendChild(btn);
    });
    filter.hidden = false;
    applyFilter();

    function applyFilter() {
      var all = Object.keys(selected).length === 0;
      allBtn.setAttribute('aria-pressed', all ? 'true' : 'false');
      tagBtns.forEach(function (btn) {
        btn.setAttribute('aria-pressed', selected[btn.getAttribute('data-tag')] ? 'true' : 'false');
      });

      document.querySelectorAll('[data-tags]').forEach(function (el) {
        var tags = el.getAttribute('data-tags').split(/\s+/);
        var show = all || tags.some(function (t) { return !!selected[t]; });
        setFilteredOut(el, !show);
        if (!show && el.classList.contains('topic')) setTopic(el, false);
      });

      document.querySelectorAll('section.experience, ul.plain-list').forEach(function (block) {
        var hasVisible = Array.prototype.some.call(block.querySelectorAll('[data-tags]'), function (el) {
          return !el.hasAttribute('data-tf-off');
        });
        setFilteredOut(block, !all && !hasVisible);
      });

      document.querySelectorAll('main > h2').forEach(function (heading) {
        var visible = false;
        var sib = heading.nextElementSibling;
        while (sib && sib.tagName !== 'H2') {
          if (!sib.hasAttribute('data-tf-off')) visible = true;
          sib = sib.nextElementSibling;
        }
        setFilteredOut(heading, !all && !visible);
      });
    }

    allBtn.addEventListener('click', function () {
      selected = {};
      applyFilter();
    });
    tagBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tag = btn.getAttribute('data-tag');
        if (selected[tag]) delete selected[tag];
        else selected[tag] = true;
        applyFilter();
      });
    });
  }

  function init() {
    document.documentElement.classList.add('js');
    initTagFilter();
    buildSummary();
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
    document.querySelectorAll('button.hobby').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleHobby(btn);
      });
    });
    addAllButtons();
    setLanguage(document.documentElement.lang === 'en' ? 'en' : 'nl');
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
