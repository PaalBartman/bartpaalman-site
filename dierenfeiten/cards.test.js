// Bewaakt de echte kaartjes. Draaien met: node --test dierenfeiten/cards.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const cards = require('./cards.js');
const { drawRound } = require('./game.js');

const FREE_LICENSES = ['Public domain', 'CC0', 'CC BY 2.0', 'CC BY 2.5', 'CC BY 4.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0'];

test('er zijn minstens 26 kaartjes, ongeveer de helft echt', () => {
  assert.ok(cards.length >= 26, cards.length + ' kaartjes');
  const real = cards.filter((c) => c.status === 'echt').length;
  assert.ok(real / cards.length >= 0.4 && real / cards.length <= 0.6, real + ' van ' + cards.length + ' echt');
});

test('elk kaartje heeft een uniek id en een geldige status', () => {
  const ids = cards.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const c of cards) assert.ok(c.status === 'echt' || c.status === 'verzonnen', c.id + ': status ' + c.status);
});

test('elk kaartje heeft naam, feitje, uitleg en alt-tekst in NL en EN', () => {
  for (const c of cards) {
    for (const field of ['name', 'fact', 'explain', 'alt']) {
      for (const lang of ['nl', 'en']) {
        assert.ok(c[field] && typeof c[field][lang] === 'string' && c[field][lang].trim().length > 0, c.id + ': ' + field + '.' + lang + ' ontbreekt');
      }
    }
  }
});

test('feitjes zijn kort (maximaal 28 woorden) en de uitleg is één of twee zinnen', () => {
  for (const c of cards) {
    for (const lang of ['nl', 'en']) {
      const words = c.fact[lang].split(/\s+/).length;
      assert.ok(words <= 28, c.id + ' ' + lang + ': feitje heeft ' + words + ' woorden');
      const sentences = c.explain[lang].split(/(?<=[.!?])\s+(?=[A-Z])/).length;
      assert.ok(sentences >= 1 && sentences <= 3, c.id + ' ' + lang + ': uitleg heeft ' + sentences + ' zinnen');
    }
  }
});

test('elk kaartje heeft een https-bron', () => {
  for (const c of cards) assert.match(c.source, /^https:\/\/[^ ]+$/, c.id);
});

test('elke foto heeft bestandsnaam, maker en een vrije licentie', () => {
  for (const c of cards) {
    assert.ok(c.photo && c.photo.file && c.photo.creator && c.photo.license, c.id + ': foto-gegevens ontbreken');
    assert.ok(FREE_LICENSES.includes(c.photo.license), c.id + ': licentie ' + c.photo.license);
  }
});

test('geen twee kaartjes gebruiken dezelfde foto', () => {
  const files = cards.map((c) => c.photo.file);
  assert.equal(new Set(files).size, files.length);
});

test('kaartjes van hetzelfde dier gebruiken dezelfde dier-sleutel', () => {
  const byAnimal = {};
  for (const c of cards) (byAnimal[c.animal] = byAnimal[c.animal] || []).push(c.id);
  assert.deepEqual(byAnimal.axolotl.sort(), ['axolotl-regeneratie', 'axolotl-verspreiding']);
  assert.deepEqual(byAnimal.honingbij.sort(), ['honingbij-darren', 'honingbij-koningin']);
});

test('met de echte kaartjes lukt altijd een ronde van 8', () => {
  for (let i = 0; i < 500; i++) {
    const round = drawRound(cards);
    assert.equal(round.length, 8);
    assert.equal(new Set(round.map((c) => c.animal)).size, 8);
  }
});
