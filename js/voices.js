// Echte Geräusche (v2.33, ausgesucht von Alp, alle von freesound.org mit Lizenz CC0 – frei, ohne Namensnennung).
// Eintrag = Name des Geräuschs → Datei in sounds/. Fehlt ein Eintrag oder lädt die Datei nicht,
// spielt das Spiel den erzeugten Platzhalter-Ton (js/sounds.js).
// Quellen (Freesound-ID): muh 700379, iah 856360, kikeriki 582624, grunz 442904, wuff 630648, miau 763906,
// maeh 692900, meck 683259, schnatter 805297, wieher 521246, sold 692529, coins 788073, kaching 184438,
// dran 878603, fanfare/quartet 580310, drum 672596, bid 540368, buzzer 259290.
export const VOICES = {
  // Tiere (beim Aufdecken in der Versteigerung)
  muh: 'sounds/muh.mp3',
  iah: 'sounds/iah.mp3',
  kikeriki: 'sounds/kikeriki.mp3',
  grunz: 'sounds/grunz.mp3',
  wuff: 'sounds/wuff.mp3',
  miau: 'sounds/miau.mp3',
  maeh: 'sounds/maeh.mp3',
  meck: 'sounds/meck.mp3',
  schnatter: 'sounds/schnatter.mp3',
  wieher: 'sounds/wieher.mp3',
  // Spiel
  sold: 'sounds/gavel.mp3', // „Sold!“ – nur bei echtem Verkauf (v2.34.1); 'gavel' ist wieder der erzeugte Hammer
  coins: 'sounds/coins.mp3',
  kaching: 'sounds/kaching.mp3',
  dran: 'sounds/dran.mp3',
  fanfare: 'sounds/fanfare.mp3',
  quartet: 'sounds/fanfare.mp3',
  drum: 'sounds/drum.mp3',
  bid: 'sounds/bid.mp3', // v2.34.1 Pokerchips beim Bieten
  buzzer: 'sounds/buzzer.mp3', // v2.34.1 Gameshow-Buzzer bei der Spezialkarte
};

// Tierart → Geräusch
export const ANIMAL_VOICE = { kuh: 'muh', esel: 'iah', hahn: 'kikeriki', schwein: 'grunz', hund: 'wuff', katze: 'miau', schaf: 'maeh', ziege: 'meck', gans: 'schnatter', pferd: 'wieher' };
