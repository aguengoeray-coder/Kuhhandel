import test from 'node:test';
import assert from 'node:assert/strict';
import { numberParts, runSpeaker, pickSpeaker, LINES, LINE_TEXT, COUNT_LINE, vline } from '../js/stimmen.js';

test('Jede Gebots-Summe 10 … 1000 hat einen eigenen Satz (nicht zusammengesetzt)', () => {
  assert.deepEqual(numberParts(130), ['n130']);
  assert.deepEqual(numberParts(1000), ['n1000']);
  assert.equal(numberParts(15), null);
  assert.equal(numberParts(1010), null);
  for (let a = 10; a <= 1000; a += 10) assert.ok(LINE_TEXT[`n${a}`], a);
});

test('Countdown-Zahlen gibt es alle als Satz', () => {
  for (let n = 1; n <= 10; n++) assert.ok(LINE_TEXT[COUNT_LINE(n)], n);
});

test('Countdown wechselt den Sprecher nach 1–3 Zahlen, nie derselbe direkt danach', () => {
  const pool = ['a', 'b', 'c'];
  for (const s of ['x', 'y', '1765543', 'zz']) {
    const seq = Array.from({ length: 10 }, (_, k) => runSpeaker(s, k, pool));
    let run = 1;
    for (let k = 1; k < seq.length; k++) { run = seq[k] === seq[k - 1] ? run + 1 : 1; assert.ok(run <= 6); }
    assert.deepEqual(seq, Array.from({ length: 10 }, (_, k) => runSpeaker(s, k, pool)), 'gleich auf allen Geräten');
  }
});

test('Sprecher-Auslosung: fest, und nicht derselbe wie zuletzt', () => {
  const have = ['a', 'b', 'c'];
  assert.equal(pickSpeaker(have, 'abc'), pickSpeaker(have, 'abc'));
  for (let i = 0; i < 50; i++) { const s = `seed${i}`; const first = pickSpeaker(have, s); assert.notEqual(pickSpeaker(have, s, have, first), first); }
  assert.equal(pickSpeaker(['a'], 'x', ['a'], 'a'), 'a');
  assert.equal(pickSpeaker([], 'x'), null);
});

test('Ansage-Text für playSound', () => {
  assert.equal(vline(['n100', 'n30'], 'g1:130', 'bid'), 'v:n100+n30#g1:130|bid');
  assert.equal(vline('passen', 'a#b|c+d', 'passen', 1.2), 'v:passen#abcd@1.20|passen');
});

test('Der normale Ton lost mit (Nico, Alp, normal → je etwa ein Drittel)', () => {
  const have = ['alp', 'nico', '_normal'];
  const n = {}; for (let i = 0; i < 300; i++) { const w = pickSpeaker(have, `s${i}`); n[w] = (n[w] || 0) + 1; }
  for (const k of have) assert.ok(n[k] > 60, `${k}: ${n[k]}`);
});

test('Mehrere Aufnahmen: bis zu 3, außer Zahlen und Countdown', async () => {
  const { maxTakes, clipPath } = await import('../js/stimmen.js');
  assert.equal(maxTakes('t_schwein'), 3); assert.equal(maxTakes('schrei4'), 3); assert.equal(maxTakes('s_abc'), 3);
  assert.equal(maxTakes('n130'), 1); assert.equal(maxTakes('c3'), 1);
  assert.equal(clipPath('u', 't_kuh'), 'u/t_kuh.wav'); assert.equal(clipPath('u', 't_kuh', 2), 'u/t_kuh_t2.wav');
});
