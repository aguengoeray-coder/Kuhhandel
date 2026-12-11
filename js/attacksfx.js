// v2.35.1 (Alp): Jede Waffenstufe hat EIN Element – und alle vier Angriffe (Nahkampf, Fernkampf, Spezial, Fläche)
// klingen nach diesem Element. Stufen wie in js/theater.js (Namen der Flächen-Angriffe):
// 0 Donnerschlag · 1 Blitz · 2 Eis · 3 Feuer · 4 Gift · 5 Blaues Inferno · 6 Weltenbeben · 7 Seuche · 8 Plasma · 9 Hölle · 10 Supernova
export const ELEMENT_SFX = ['thud', 'zap', 'freeze', 'fire', 'puke', 'fire', 'thunder', 'puke', 'zap', 'fire', 'thunder'];
export const ELEMENT_NAME = ['Treffer', 'Blitz', 'Eis', 'Feuer', 'Gift', 'Blaues Feuer', 'Beben', 'Seuche', 'Plasma', 'Hölle', 'Supernova'];

// Geräusche [name, ms] eines Angriffs; Zeiten passend zu den Szenen in js/theater.js
export function attackSfx(kind, lvl) {
  const L = Math.max(0, Math.min(10, lvl | 0));
  const E = ELEMENT_SFX[L];
  const big = L >= 6 && E !== 'thunder' ? [['thunder', 0]] : []; // ab +6 zusätzlich ein großer Knall beim Einschlag
  const at = (list, t) => list.map(([k, d]) => [k, t + d]);
  const ko = (t) => (L >= 6 ? [['sob', t]] : []); // K.o. ab +6
  if (kind === 'punch') return []; // Verprügeln hat eigene Treffer-Folge (punchFx in js/game.js)
  if (kind === 'waffe') { // Nahkampf: hinlaufen, Einschlag ~1,3 s
    if (!L) return [['thud', 1400]];
    return [[E, 1330], ...(L >= 5 ? [[E, 1900]] : []), ...at(big, 1330), ...ko(2600)];
  }
  if (kind === 'waffe2') { // Fernkampf: Schüsse ab 1,5 s
    if (!L) return [['thud', 1950]];
    return [[E, 1500], [E, 2200], [E, 2900], ...(L >= 5 ? [[E, 3500]] : []), ...at(big, 1500), ...ko(4400)];
  }
  if (kind === 'spezial') { // Aufladen 1,7 s, Einschlag 2,35 s
    return [[E, 1400], [E, 2350], [E, 2650], [E, 2950], ...at(big, 2350), ...ko(3900)];
  }
  if (kind === 'flaeche') { // Schrei + Beben 2,4 s, Entladung auf alle 3,1 s
    return [[E, 1300], [E, 2000], [E, 3100], [E, 3400], [E, 3700], [E, 4000], ...at(big, 3100), ...(L === 10 ? [['thunder', 4600]] : [])];
  }
  return [];
}
