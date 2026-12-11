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
  { shot: ['w_blau', 'feuer_fauchen'], hit: ['fire'], rep: ['fire'] }, // 5 Blaues Inferno (w_blau: eigenes Zischen)
  { shot: ['laser_summen'], hit: ['thunder'], rep: [] }, // 6 Weltenbeben (Grollen w_beben bei Spezial/Fläche)
  { shot: ['puke'], hit: ['gift_knall'], rep: ['puke'] }, // 7 Seuche: der alte Gift-Sound
  { shot: ['blitz_laden'], hit: ['blitz_treffer'], rep: ['zap'] }, // 8 Plasma
  { shot: ['laser_summen', 'feuer_fauchen'], hit: ['fire'], rep: ['fire'] }, // 9 Höllenlaser: Laser + Fauchen
  { shot: ['w_nova', 'laser_summen'], hit: ['atombombe'], rep: [] }, // 10 Supernova: anschwellen, Strahl, Atombombe
];
// Rückwärts-Kompatibilität (alte Stellen fragen nur „welcher Sound gehört zur Stufe“)
export const ELEMENT_SFX = ELEMENT.map((e) => e.hit[0]);

// Geräusche [name, ms] eines Angriffs; Zeiten passend zu den Szenen in js/theater.js
export function attackSfx(kind, lvl) {
  const L = Math.max(0, Math.min(10, lvl | 0));
  const E = ELEMENT[L];
  const at = (names, t) => (names || []).map((k) => [k, t]);
  const big = (t) => (L >= 6 && L <= 9 && !E.hit.includes('thunder') ? [['thunder', t]] : []); // ab +6 zusätzlich ein großer Knall (Supernova hat die Atombombe)
  const ko = (t) => (L >= 6 ? [['sob', t]] : []); // K.o. ab +6
  if (kind === 'punch') return []; // Verprügeln hat eigene Treffer-Folge (punchFx in js/game.js)
  if (kind === 'waffe') { // Nahkampf: hinlaufen (Schritte in game.js), ausholen 0,95 s, Geschoss 1,08 → Einschlag 1,33 s
    if (!L) return [['w_wusch', 950], ['thud', 1400]];
    return [['w_wusch', 950], ...at(E.shot, 1080), ...at(E.hit, 1330), ...at(E.end, 1550), ...(L >= 5 ? at(E.rep, 1900) : []), ...big(1330), ...ko(2600)];
  }
  if (kind === 'waffe2') { // Fernkampf: Strahl ab 1,5 s, Treffer 1,62 s, Eisblock ab 1,92 s
    if (!L) return [['w_wusch', 1400], ['thud', 1950]];
    return [...at(E.shot, 1500), ...at(E.hit, 1650), ...at(E.end, 1950), ...at(E.rep, 2400), ...(L >= 5 ? at(E.rep, 3100) : []), ...big(1650), ...ko(4400)];
  }
  if (kind === 'spezial') { // Aufladen ab 0,7 s, Abschuss 1,4 s, Einschlag 2,35 s
    return [['w_lade', 700], ...at(E.shot, 1400), ...(L === 6 ? [['w_beben', 2350]] : []), ...at(E.hit, 2350), ...at(E.end, 2600), ...at(E.rep, 2650), ...at(E.rep, 2950), ...big(2350), ...ko(3900)];
  }
  if (kind === 'flaeche') { // Schrei ab 0,2 s, Beben bis 2,4 s, Entladung auf alle 3,1 s
    return [['w_schrei', 250], ...at(E.shot, 2000), ...(L === 6 ? [['w_beben', 1300]] : []), ...at(E.hit, 3100), ...at(E.end, 3350), ...at(E.rep, 3400), ...at(E.rep, 3700), ...big(3100), ...(L === 10 ? [['thunder', 4600]] : [])];
  }
  return [];
}
