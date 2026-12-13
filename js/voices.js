// Echte Geräusche (v2.33, ausgesucht von Alp, alle von freesound.org mit Lizenz CC0 – frei, ohne Namensnennung).
// Eintrag = Name des Geräuschs → Datei in sounds/. Fehlt ein Eintrag oder lädt die Datei nicht,
// spielt das Spiel den erzeugten Platzhalter-Ton (js/sounds.js).
// Quellen (Freesound-ID): muh 700379, iah 856360, kikeriki 582624, grunz 442904, wuff 630648, miau 763906,
// maeh 692900, meck 683259, schnatter 805297, wieher 521246, sold 692529, coins 788073, kaching 184438,
// dran 878603, fanfare/quartet 580310, drum 672596, bid 540368, buzzer 259290,
// treffer 841274, blitz 136542, eis 263915, feuer 368511, laser 415058, gift 445118, explosion 869466, ko 678492.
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
  quartet: 'sounds/quartett.mp3', // v2.35.3 eigener Jingle (Freesound 878321)
  drum: 'sounds/drum.mp3',
  // v2.34.4 Attacken (von Alp ausgesucht) – gelten für alle Waffen/Stufen mit diesem Effekt
  thud: 'sounds/treffer.mp3',
  zap: 'sounds/blitz.mp3',
  freeze: 'sounds/eis.mp3',
  fire: 'sounds/feuer.mp3',
  laser: 'sounds/laser.mp3',
  puke: 'sounds/gift.mp3',
  thunder: 'sounds/explosion.mp3',
  sob: 'sounds/ko.mp3',
  // v2.36 (Alps Auswahl): je Element Abschuss/Strahl und Aufprall getrennt (alle CC0: OpenGameArt + Freesound)
  gift_schleim: 'sounds/gift_schleim.mp3', // Freesound 266014
  gift_knall: 'sounds/gift_knall.mp3', // OpenGameArt „Chunky Explosion“
  eis_zauber: 'sounds/eis_zauber.mp3', // OpenGameArt „Ice spells“ (ice)
  eis_knacken: 'sounds/eis_knacken.mp3', // OpenGameArt „Ice spells“ (coldsnap)
  feuer_fauchen: 'sounds/feuer_fauchen.mp3', // OpenGameArt „Synthesized fire sound effect“
  blitz_laden: 'sounds/blitz_laden.mp3', // OpenGameArt „Electricity game sound pack“ (charge)
  blitz_treffer: 'sounds/blitz_treffer.mp3', // OpenGameArt „Electricity game sound pack“ (hit)
  laser_summen: 'sounds/laser_summen.mp3', // OpenGameArt „Light sabre sounds“
  atombombe: 'sounds/atombombe.mp3', // Freesound 568876
  w_wusch: 'sounds/w_wusch.mp3', // OpenGameArt „RPG Sound Pack“ (swing) – Ausholen/Bumerang
  w_blau: 'sounds/w_blau.mp3', // OpenGameArt „Synthesized fire“, höher und zischender – blaues Feuer +5
  w_beben: 'sounds/w_beben.mp3', // OpenGameArt „Earthquake“ (shake) – Beben +6, Nachbeben ab +8
  w_lade: 'sounds/w_lade.mp3', // OpenGameArt „Electricity game sound pack“ (recharge) – Spezial aufladen
  schritte_nah: 'sounds/schritte_nah.mp3', // OpenGameArt „Footsteps“ – Nahkampf hinlaufen
  // v2.37 (Alps Auswahl „Spiel-Sounds“, alle CC0 von OpenGameArt)
  passen: 'sounds/passen.mp3', // Swishes Sound Pack, höher
  gewonnen: 'sounds/gewonnen.mp3', // „New thing get“ – Kuhhandel/Duell gewonnen
  verloren: 'sounds/verloren.mp3', // 85 Short Music Jingles (Pizza) – Kuhhandel/Duell verloren
  pfaend_alarm: 'sounds/pfaend_alarm.mp3', // Level-up/Power-up Pack (Alarm) – dein Tier wird gepfändet
  einspruch: 'sounds/einspruch.mp3', // Bell dings/chimes
  ratte_piep: 'sounds/ratte_piep.mp3', // Mouse imitation – du hast die Ratte
  sieg: 'sounds/sieg.mp3', // Classic fanfare lick – du hast gewonnen
  letzter: 'sounds/letzter.mp3', // Kenney Voiceover Fighter „Loser!“
  schmiede_ok: 'sounds/schmiede_ok.mp3', // Hammer on anvil
  schmiede_fail: 'sounds/schmiede_fail.mp3', // Game over bad chest
  selten: 'sounds/selten.mp3', // Classic fanfare lick – seltener Fund
  warte_ping: 'sounds/warte_ping.mp3', // Bell dings/chimes – „Warte, warte, warte!“
  w_schrei1: 'sounds/w_schrei1.mp3', // v2.36.1 Schrei Stufe 0–2: Wut-Schrei höher
  w_schrei: 'sounds/w_schrei.mp3', // OpenGameArt „Rage mode“ – Schrei bei der Fläche, Stufe 3–5
  w_schrei3: 'sounds/w_schrei3.mp3', // Stufe 6–8: Wut-Schrei tief
  w_schrei4: 'sounds/w_schrei4.mp3', // Stufe 9–10: Wut-Schrei + Drachen-Brüllen (Steampunk Fantasy Voices, CC0)
  w_nova: 'sounds/w_nova.mp3', // OpenGameArt „Electricity game sound pack“ (chargestart) – Supernova schwillt an
  aufdecken: 'sounds/aufdecken.mp3', // v2.35.1 Tierkarte umdrehen (Freesound 84322)
  // v2.35.3 alle restlichen Geräusche (von Alp ausgesucht, Freesound CC0, ID dahinter)
  money_draw: 'sounds/geldziehen.mp3', // 341979
  news: 'sounds/news.mp3', // 156060
  intro: 'sounds/intro.mp3', // 350978
  wow: 'sounds/wow.mp3', // 818869
  tick: 'sounds/tick.mp3', // 509714
  warte: 'sounds/warte.mp3', // 577972
  gavel: 'sounds/hammer.mp3', // 386226
  glitz: 'sounds/glitzer.mp3', // 511485
  buzz: 'sounds/abgelehnt.mp3', // 648462
  // trade: 'sounds/kuhhandel.mp3' – v2.46 (Alp): klang wie ein Gong, jetzt der erzeugte Wisch-Ton
  ehrlich: 'sounds/ehrlich.mp3', // 508862
  boo: 'sounds/buh.mp3', // 752707
  bell: 'sounds/glocke.mp3', // 879808
  last: 'sounds/letzte.mp3', // 72128
  nudge: 'sounds/anstupsen.mp3', // 540788
  react: 'sounds/reaktion.mp3', // 669918
  rps: 'sounds/klatsch.mp3', // 493717
  step: 'sounds/schritte.mp3', // 651463
  haha: 'sounds/lachen.mp3', // 857083
  heart: 'sounds/kuss.mp3', // 444494
  puff: 'sounds/puff.mp3', // 442873
  lighter: 'sounds/feuerzeug.mp3', // 827023
  flipcard: 'sounds/kartenschnipp.mp3', // 571577
  crumple: 'sounds/knuellen.mp3', // 13845
  quiek: 'sounds/ratte.mp3', // 445958
  papierball: 'sounds/papierball.mp3', // 468132
  torte: 'sounds/torte.mp3', // 719131
  kiste: 'sounds/kiste.mp3', // 771164
  amboss: 'sounds/amboss.mp3', // 270588
  join: 'sounds/beitritt.mp3', // 879790
  start: 'sounds/spielstart.mp3', // 368691
  pfaendung: 'sounds/klopfen.mp3', // 629987
  bid: 'sounds/bid.mp3', // v2.34.1 Pokerchips beim Bieten
  buzzer: 'sounds/buzzer.mp3', // v2.34.1 Gameshow-Buzzer bei der Spezialkarte
};

// Tierart → Geräusch
export const ANIMAL_VOICE = { kuh: 'muh', esel: 'iah', hahn: 'kikeriki', schwein: 'grunz', hund: 'wuff', katze: 'miau', schaf: 'maeh', ziege: 'meck', gans: 'schnatter', pferd: 'wieher' };
