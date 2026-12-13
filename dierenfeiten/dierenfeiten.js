// De spelpagina van "Echt of verzonnen?". De regels zitten in game.js, de kaartjes in cards.js.
// De taalwissel zelf doet ../script.js; hier wordt alleen opnieuw getekend als de taal verandert.
(function () {
  var root = document.getElementById('game');
  var G = window.Dierenfeiten;
  var CARDS = window.DIERENFEITEN_CARDS;
  var SIZE = 8;

  var T = {
    nl: {
      card: function (i, n) { return 'Kaartje ' + i + ' van ' + n; },
      real: 'Echt', fake: 'Verzonnen',
      right: 'Goed!', wrong: 'Helaas.',
      isReal: 'Dit feitje is echt.', isFake: 'Dit feitje is verzonnen.',
      next: 'Volgende', seeScore: 'Bekijk je score',
      score: function (n, t) { return 'Je had ' + n + ' van de ' + t + ' goed.'; },
      again: 'Nog een ronde', home: '← Terug naar de site',
      source: 'Bron', photo: 'Foto', on: 'op', error: 'Het spel kon niet starten. Probeer de pagina te verversen.'
    },
    en: {
      card: function (i, n) { return 'Card ' + i + ' of ' + n; },
      real: 'Real', fake: 'Made up',
      right: 'Correct!', wrong: 'Not quite.',
      isReal: 'This fact is real.', isFake: 'This fact is made up.',
      next: 'Next', seeScore: 'See your score',
      score: function (n, t) { return 'You got ' + n + ' of ' + t + ' right.'; },
      again: 'Another round', home: '← Back to the site',
      source: 'Source', photo: 'Photo', on: 'on', error: 'The game could not start. Try refreshing the page.'
    }
  };

  var state = null;

  function lang() {
    return document.documentElement.lang === 'en' ? 'en' : 'nl';
  }

  function storedLang() {
    try {
      var s = window.localStorage.getItem('lang');
      return s === 'en' || s === 'nl' ? s : null;
    } catch (e) {
      return null;
    }
  }

  function commonsName(file) {
    return encodeURIComponent(file.replace(/ /g, '_'));
  }
  function photoUrl(card) {
    return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + commonsName(card.photo.file) + '?width=900';
  }
  function photoPage(card) {
    return 'https://commons.wikimedia.org/wiki/File:' + commonsName(card.photo.file);
  }

  function h(tag, props, kids) {
    var el = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'text') el.textContent = props[k];
      else if (k === 'class') el.className = props[k];
      else el.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (kid) { if (kid) el.appendChild(kid); });
    return el;
  }

  function externalLink(href, text) {
    return h('a', { href: href, target: '_blank', rel: 'noopener noreferrer', text: text });
  }

  function start() {
    state = { round: G.drawRound(CARDS, Math.random, SIZE), i: 0, answers: [], picked: null, finished: false };
    render();
  }

  function focusFact() {
    var f = root.querySelector('.fact');
    if (f) f.focus();
  }

  function answer(a) {
    if (state.picked) return;
    state.picked = a;
    state.answers[state.i] = a;
    render();
    var n = root.querySelector('.next');
    if (n) n.focus();
  }

  function next() {
    if (state.i >= state.round.length - 1) {
      state.finished = true;
      render();
      var r = root.querySelector('.result h2');
      if (r) r.focus();
      return;
    }
    state.i++;
    state.picked = null;
    render();
    focusFact();
  }

  function preloadNext() {
    var c = state.round[state.i + 1];
    if (c) { var img = new Image(); img.src = photoUrl(c); }
  }

  function progress(t) {
    var dots = h('div', { class: 'dots', 'aria-hidden': 'true' });
    for (var d = 0; d < state.round.length; d++) {
      dots.appendChild(h('span', { class: d < state.i || (d === state.i && state.picked) ? 'is-done' : d === state.i ? 'is-now' : '' }));
    }
    return h('div', { class: 'progress' }, [h('span', { text: t.card(state.i + 1, state.round.length) }), dots]);
  }

  function renderCard(t, l) {
    var c = state.round[state.i];
    var right = state.picked && G.judge(c, state.picked);

    var credit = h('p', { class: 'credit' }, [
      document.createTextNode(t.photo + ': ' + c.photo.creator + ', ' + c.photo.license + ' ' + t.on + ' '),
      externalLink(photoPage(c), 'Wikimedia Commons')
    ]);
    var photo = h('figure', { class: 'photo' }, [
      h('img', { src: photoUrl(c), alt: c.alt[l], width: '900', height: '675', decoding: 'async', referrerpolicy: 'no-referrer' }),
      h('figcaption', {}, [credit])
    ]);

    var choices = h('div', { class: 'choices' });
    [['echt', t.real], ['verzonnen', t.fake]].forEach(function (opt) {
      var cls = 'choice';
      var label = opt[1];
      if (state.picked) {
        if (opt[0] === c.status) { cls += ' is-right'; label = '✓ ' + label; }
        else if (opt[0] === state.picked) { cls += ' is-wrong'; label = '✗ ' + label; }
      }
      var btn = h('button', { type: 'button', class: cls, text: label });
      if (state.picked) {
        btn.disabled = true;
        if (opt[0] === state.picked) btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.addEventListener('click', function () { answer(opt[0]); });
      }
      choices.appendChild(btn);
    });

    var side = h('div', {}, [
      h('p', { class: 'name', text: state.picked ? c.name[l] : '' }),
      h('p', { class: 'fact', tabindex: '-1', text: c.fact[l] }),
      choices
    ]);
    if (!state.picked) side.firstChild.hidden = true;

    if (state.picked) {
      var last = state.i >= state.round.length - 1;
      var verdict = h('p', { class: 'verdict ' + (right ? 'is-right' : 'is-wrong'), role: 'status', text: (right ? t.right : t.wrong) + ' ' + (c.status === 'echt' ? t.isReal : t.isFake) });
      var nextBtn = h('button', { type: 'button', class: 'btn next', text: last ? t.seeScore : t.next });
      nextBtn.addEventListener('click', next);
      side.appendChild(verdict);
      side.appendChild(h('p', { class: 'explain', text: c.explain[l] }));
      side.appendChild(h('p', { class: 'source' }, [externalLink(c.source, t.source)]));
      side.appendChild(nextBtn);
    }

    root.appendChild(progress(t));
    root.appendChild(h('div', { class: 'round' }, [photo, side]));
    preloadNext();
  }

  function renderResult(t, l) {
    var n = G.score(state.round, state.answers);
    var again = h('button', { type: 'button', class: 'btn', text: t.again });
    again.addEventListener('click', function () { start(); focusFact(); });
    root.appendChild(h('div', { class: 'result' }, [
      h('h2', { tabindex: '-1', text: t.score(n, state.round.length) }),
      h('p', { class: 'msg', role: 'status', text: G.scoreMessage(n, state.round.length, l) }),
      h('div', { class: 'actions' }, [again, h('a', { class: 'plain', href: '../index.html', text: t.home })])
    ]));
  }

  function render() {
    var l = lang();
    var t = T[l];
    while (root.firstChild) root.removeChild(root.firstChild);
    if (!state) { root.appendChild(h('p', { class: 'error', text: t.error })); return; }
    if (state.finished) renderResult(t, l);
    else renderCard(t, l);
  }

  function init() {
    if (!root || !G || !CARDS) return;
    var s = storedLang();
    if (s) document.documentElement.lang = s;
    try {
      start();
    } catch (e) {
      state = null;
      render();
    }
    new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
