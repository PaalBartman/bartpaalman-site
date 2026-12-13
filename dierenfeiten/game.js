// Spelregels van "Echt of verzonnen?": kaartjes trekken, antwoorden beoordelen, score en scoretekst.
// Werkt in de browser (window.Dierenfeiten) en in Node (voor de tests).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Dierenfeiten = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function shuffle(list, rng) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Pakt uit "shuffled" maximaal "count" kaartjes met elk een ander dier dat nog niet in "used" zit.
  function pickUnique(shuffled, count, used) {
    var picked = [];
    for (var i = 0; i < shuffled.length && picked.length < count; i++) {
      var c = shuffled[i];
      if (!used[c.animal]) { used[c.animal] = true; picked.push(c); }
    }
    return picked;
  }

  // Trekt een ronde: "size" kaartjes, elk dier hoogstens één keer, ongeveer half echt en half verzonnen (3 tot 5 van 8).
  function drawRound(pool, rng, size) {
    rng = rng || Math.random;
    size = size || 8;
    if (pool.length < size) throw new Error('Te weinig kaartjes in de pool voor een ronde van ' + size);
    var minReal = Math.floor(size * 3 / 8), maxReal = Math.ceil(size * 5 / 8);
    var counts = [];
    for (var r = minReal; r <= maxReal; r++) counts.push(r);
    counts = shuffle(counts, rng);
    var real = shuffle(pool.filter(function (c) { return c.status === 'echt'; }), rng);
    var fake = shuffle(pool.filter(function (c) { return c.status === 'verzonnen'; }), rng);
    for (var k = 0; k < counts.length; k++) {
      var used = {};
      var a = pickUnique(real, counts[k], used);
      var b = pickUnique(fake, size - counts[k], used);
      if (a.length === counts[k] && b.length === size - counts[k]) return shuffle(a.concat(b), rng);
    }
    throw new Error('Te weinig verschillende dieren in de pool voor een ronde van ' + size);
  }

  function judge(card, answer) {
    return (answer === 'echt' || answer === 'verzonnen') && answer === card.status;
  }

  function score(round, answers) {
    var n = 0;
    for (var i = 0; i < round.length; i++) if (judge(round[i], answers[i])) n++;
    return n;
  }

  var MESSAGES = {
    nl: [
      'Dat was lastig. De natuur is gekker dan je denkt, probeer het nog eens.',
      'Een goed begin. Er valt nog genoeg te ontdekken.',
      'Een nette score. Je weet meer dan de meeste mensen.',
      'Heel knap, bijna foutloos.',
      'Alles goed. Jij weet je dieren.'
    ],
    en: [
      'That was tricky. Nature is stranger than you think, try again.',
      'A good start. There is plenty left to discover.',
      'A solid score. You know more than most people.',
      'Very impressive, almost flawless.',
      'All correct. You know your animals.'
    ]
  };

  function scoreMessage(n, total, lang) {
    var list = MESSAGES[lang] || MESSAGES.nl;
    var ratio = total ? n / total : 0;
    var level = ratio >= 1 ? 4 : ratio >= 0.75 ? 3 : ratio >= 0.5 ? 2 : ratio >= 0.25 ? 1 : 0;
    return list[level];
  }

  return { drawRound: drawRound, judge: judge, score: score, scoreMessage: scoreMessage };
});
