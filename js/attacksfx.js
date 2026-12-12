// v2.35.1 (Alp): Jede Waffenstufe hat EIN Element – und alle vier Angriffe (Nahkampf, Fernkampf, Spezial, Fläche)
// klingen nach diesem Element. Stufen wie in js/theater.js (Namen der Flächen-Angriffe):
// 0 Donnerschlag · 1 Blitz · 2 Eis · 3 Feuer · 4 Gift · 5 Blaues Inferno · 6 Weltenbeben · 7 Seuche · 8 Plasma · 9 Hölle · 10 Supernova
// v2.36 (Alp): je Element zwei Rollen – Abschuss/Strahl und Aufprall (dazu „rep“ = leichterer Sound für weitere Treffer, „ende“ = Nachklang).
// Schwere Sounds (Explosion, Dicke Explosion, Atombombe) knallen pro Angriff nur einmal.
// Eis friert erst am Ende ein (eis_knacken, wenn der Eisblock kommt). Namen = Einträge in js/voices.js.
export const ELEMENT_NAME = ['Treffer', 'Blitz', 'Eis', 'Feuer', 'Gift', 'Blaues Feuer', 'Beben', 'Seuche', 'Plasma', 'Hölle', 'Supernova'];
// Zusätze aus Alps zweiter Auswahl (w_*): klingen erst, wenn die Datei in js/voices.js eingetragen ist – sonst still
export const ELEMENT = [
  { hit: ['thud'], rep: ['thud'] }, // 0 Treffer
  { shot: ['blitz_laden'], hit: ['blitz_treffer'], rep: ['zap'] }, // 1 Blitz
  { shot: ['eis_zauber'], hit: ['freeze'], end: ['eis_knacken'], rep: [] }, // 2 Eis: Treffer, dann erst beim Einfrieren das Knacken
  { shot: ['feuer_fauchen'], hit: ['fire'], rep: ['fire'] }, // 3 Feuer
  { shot: ['gift_schleim'], hit: ['gift_knall'], rep: [] }, // 4 Gift
  { shot: ['w_blau'], hit: ['fire'], rep: ['fire'] }, // 5 Blaues Inferno: höheres, zischendes Fauchen
  { shot: ['laser_summen'], hit: ['thunder'], rep: [] }, // 6 Weltenbeben (Grollen w_beben bei Spezial/Fläche)
  { shot: ['puke'], hit: ['gift_knall'], rep: ['puke'] }, // 7 Seuche: der alte Gift-Sound
  { shot: ['blitz_laden', 'laser_summen'], hit: ['blitz_treffer'], rep: ['zap'] }, // 8 Plasma: zwei Strahlen → Aufladen + Summen
  { shot: ['laser_summen', 'feuer_fauchen'], hit: ['fire'], rep: ['fire'] }, // 9 Höllenlaser: Laser + Fauchen
  { shot: ['w_nova', 'laser_summen'], hit: ['atombombe'], rep: [] }, // 10 Supernova: anschwellen, Strahl, Atombombe
];
// Rückwärts-Kompatibilität (alte Stellen fragen nur „welcher Sound gehört zur Stufe“)
export const ELEMENT_SFX = ELEMENT.map((e) => e.hit[0]);

// v2.36 (Alp: „wie lange und wie oft“): Längen in ms – Strahl so lang wie die Animation, schwere Knalle gekürzt,
// weitere Treffer kurz. Lautstärke steigt mit der Stufe (+1…+3 leiser, ab +7 lauter).
const HIT_MAX = { atombombe: 3500, gift_knall: 2500, thunder: 2500, freeze: 900, blitz_treffer: 1200, eis_knacken: 2200 };
const REP_MAX = 700;
const BEAM_MS = [0, 2000, 2200, 2400, 2600, 2800, 3000, 3000, 3100, 3200, 3400]; // wie BEAM in js/theater.js (Fernkampf)
// Geräusche [name@länge@lautstärke, ms] eines Angriffs; Zeiten passend zu den Szenen in js/theater.js
export function attackSfx(kind, lvl) {
  const L = Math.max(0, Math.min(10, lvl | 0));
  const E = ELEMENT[L];
  const vol = L <= 3 ? 0.8 : L >= 7 ? 1.1 : 1;
  const snd = (k, t, d = 0) => [`atk:${k}@${d}@${vol}`, t]; // v2.39 „atk:“ = Gruppe Attacken (eigene Lautstärke)
  const at = (names, t, d) => (names || []).map((k) => snd(k, t, d));
  const hit = (t) => (E.hit || []).map((k) => snd(k, t, HIT_MAX[k] || 0));
  const end = (t) => (E.end || []).map((k) => snd(k, t, HIT_MAX[k] || 0));
  const rep = (t) => at(E.rep, t, REP_MAX);
  const big = (t) => (L >= 6 && L <= 9 && !E.hit.includes('thunder') ? [snd('thunder', t, HIT_MAX.thunder)] : []); // ab +6 ein großer Knall (Supernova hat die Atombombe)
  const after = (t) => (L >= 8 ? [snd('w_beben', t, 1500)] : []); // ab +8 Nachbeben zu den großen Druckwellen
  const ko = (t) => (L >= 6 ? [snd('sob', t)] : []); // K.o. ab +6
  if (kind === 'punch') return []; // Verprügeln hat eigene Treffer-Folge (punchFx in js/game.js)
  if (kind === 'waffe') { // Nahkampf: hinlaufen (Schritte in game.js), ausholen 0,95 s, Geschoss 1,08 → Einschlag 1,33 s
    if (!L) return [snd('w_wusch', 950), snd('thud', 1400)];
    return [snd('w_wusch', 950), ...at(E.shot, 1080, 500), ...hit(1330), ...end(1550), ...(L >= 5 ? rep(1900) : []), ...big(1330), ...after(2300), ...ko(2600)];
  }
  if (kind === 'waffe2') { // Fernkampf: Strahl ab 1,5 s so lange wie er steht, Treffer 1,65 s, Eisblock ab 1,92 s
    if (!L) return [snd('w_wusch', 1400), snd('thud', 1950)];
    const B = BEAM_MS[L];
    return [...at(E.shot, 1500, B), ...hit(1650), ...end(1950), ...rep(2400), ...(L >= 5 ? rep(3100) : []), ...big(1650), ...after(1620 + B - 200), ...ko(4400)];
  }
  if (kind === 'spezial') { // Aufladen 0,7 → 1,4 s, Abschuss bis zum Einschlag 2,35 s
    return [snd('w_lade', 700, 750), ...at(E.shot, 1400, 950), ...(L === 6 ? [snd('w_beben', 2350, 2000)] : []), ...hit(2350), ...end(2600), ...rep(2650), ...rep(2950), ...big(2350), ...ko(3900)];
  }
  if (kind === 'flaeche') { // Schrei ab 0,2 s, Beben bis 2,4 s, Entladung auf alle 3,1 s
    const scream = L <= 2 ? 'w_schrei1' : L <= 5 ? 'w_schrei' : L <= 8 ? 'w_schrei3' : 'w_schrei4'; // v2.36.1 (Alp): Schrei wird mit der Stufe größer
    const own = `atk:v:schrei${L <= 2 ? 1 : L <= 5 ? 2 : L <= 8 ? 3 : 4}#*|`; // v2.38 eigener Schrei aus dem Sprach-Studio (zufällig wer), sonst der normale
    return [[own + snd(scream, 250)[0].slice(4), 250], ...(L === 6 ? [snd('w_beben', 1300, 1800)] : []), ...at(E.shot, 2000, 1100), ...hit(3100), ...end(3350), ...rep(3400), ...rep(3700), ...big(3100), ...(L === 10 ? [snd('thunder', 4600, HIT_MAX.thunder)] : [])];
  }
  return [];
}
