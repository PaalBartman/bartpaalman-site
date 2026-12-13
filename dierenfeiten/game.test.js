// Tests voor de spelregels van "Echt of verzonnen?". Draaien met: node --test dierenfeiten/
const test = require('node:test');
const assert = require('node:assert/strict');
const { drawRound, judge, score, scoreMessage } = require('./game.js');

// Vaste "dobbelsteen" zodat tests herhaalbaar zijn.
function seeded(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Kleine pool die lijkt op de echte: 14 echt, 12 verzonnen, twee dieren hebben twee kaartjes.
function makePool() {
  const pool = [];
  for (let i = 0; i < 14; i++) pool.push({ id: 'echt-' + i, animal: 'dier-e' + i, status: 'echt' });
  for (let i = 0; i < 12; i++) pool.push({ id: 'fake-' + i, animal: 'dier-f' + i, status: 'verzonnen' });
  pool.push({ id: 'echt-extra', animal: 'dier-e0', status: 'echt' });
  pool.push({ id: 'fake-extra', animal: 'dier-f0', status: 'verzonnen' });
  return pool;
}

test('een ronde heeft standaard 8 kaartjes', () => {
  const round = drawRound(makePool(), seeded(1));
  assert.equal(round.length, 8);
});

test('een ronde bevat geen kaartje twee keer', () => {
  for (let s = 1; s <= 200; s++) {
    const ids = drawRound(makePool(), seeded(s)).map((c) => c.id);
    assert.equal(new Set(ids).size, ids.length, 'dubbel kaartje bij seed ' + s);
  }
});

test('een ronde bevat elk dier hoogstens één keer', () => {
  for (let s = 1; s <= 200; s++) {
    const animals = drawRound(makePool(), seeded(s)).map((c) => c.animal);
    assert.equal(new Set(animals).size, animals.length, 'dubbel dier bij seed ' + s);
  }
});

test('een ronde heeft 3 tot 5 echte kaartjes', () => {
  for (let s = 1; s <= 200; s++) {
    const real = drawRound(makePool(), seeded(s)).filter((c) => c.status === 'echt').length;
    assert.ok(real >= 3 && real <= 5, real + ' echte kaartjes bij seed ' + s);
  }
});

test('dezelfde dobbelsteen geeft dezelfde ronde', () => {
  const a = drawRound(makePool(), seeded(42)).map((c) => c.id);
  const b = drawRound(makePool(), seeded(42)).map((c) => c.id);
  assert.deepEqual(a, b);
});

test('verschillende dobbelstenen geven verschillende rondes', () => {
  const sets = new Set();
  for (let s = 1; s <= 30; s++) sets.add(drawRound(makePool(), seeded(s)).map((c) => c.id).join(','));
  assert.ok(sets.size > 20, 'te weinig variatie: ' + sets.size);
});

test('de volgorde in een ronde is gemengd, echte en verzonnen door elkaar', () => {
  let allSortedByStatus = 0;
  for (let s = 1; s <= 100; s++) {
    const st = drawRound(makePool(), seeded(s)).map((c) => c.status);
    const sorted = [...st].sort().join();
    if (st.join() === sorted) allSortedByStatus++;
  }
  assert.ok(allSortedByStatus < 10, 'rondes zijn te vaak gesorteerd op status');
});

test('de pool wordt niet aangepast', () => {
  const pool = makePool();
  const before = JSON.stringify(pool);
  drawRound(pool, seeded(7));
  assert.equal(JSON.stringify(pool), before);
});

test('een te kleine pool geeft een duidelijke fout', () => {
  const small = makePool().slice(0, 5);
  assert.throws(() => drawRound(small, seeded(1)), /te weinig/i);
});

test('een pool zonder genoeg verschillende dieren geeft een duidelijke fout', () => {
  const pool = [];
  for (let i = 0; i < 20; i++) pool.push({ id: 'x' + i, animal: i % 2 ? 'a' : 'b', status: i % 2 ? 'echt' : 'verzonnen' });
  assert.throws(() => drawRound(pool, seeded(1)), /te weinig/i);
});

test('judge: "echt" op een echt kaartje is goed', () => {
  assert.equal(judge({ status: 'echt' }, 'echt'), true);
});

test('judge: "verzonnen" op een echt kaartje is fout', () => {
  assert.equal(judge({ status: 'echt' }, 'verzonnen'), false);
});

test('judge: "verzonnen" op een verzonnen kaartje is goed', () => {
  assert.equal(judge({ status: 'verzonnen' }, 'verzonnen'), true);
});

test('judge: een onbekend antwoord is fout', () => {
  assert.equal(judge({ status: 'echt' }, 'misschien'), false);
});

test('score telt alleen goede antwoorden', () => {
  const round = [{ status: 'echt' }, { status: 'verzonnen' }, { status: 'echt' }];
  assert.equal(score(round, ['echt', 'echt', 'echt']), 2);
  assert.equal(score(round, ['echt', 'verzonnen', 'echt']), 3);
  assert.equal(score(round, []), 0);
});

test('scoreMessage geeft een tekst per niveau, in NL en EN', () => {
  for (const lang of ['nl', 'en']) {
    const texts = new Set();
    for (let n = 0; n <= 8; n++) {
      const msg = scoreMessage(n, 8, lang);
      assert.equal(typeof msg, 'string');
      assert.ok(msg.length > 0, 'lege tekst bij ' + n + ' in ' + lang);
      texts.add(msg);
    }
    assert.ok(texts.size >= 3, 'te weinig verschillende teksten in ' + lang);
  }
});

test('scoreMessage valt terug op Nederlands bij een onbekende taal', () => {
  assert.equal(scoreMessage(5, 8, 'fr'), scoreMessage(5, 8, 'nl'));
});
