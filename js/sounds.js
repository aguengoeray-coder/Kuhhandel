// Kleine Geräusche, direkt im Browser erzeugt (keine Dateien nötig)
let ctx = null;

// v2.45.2 (Alp: „WhatsApp-Anruf wird pausiert, und beim Telefonieren kein Spielsound“): dem iPhone sagen, dass unsere Töne nur
// „Umgebungs-Sound“ sind – sie sollen sich mit anderen Apps mischen statt sie zu unterbrechen (iOS 16.4+, sonst ohne Wirkung)
// v2.46 (Alp: „Aufnahme im Sprach-Studio geht nicht mehr“): „ambient“ erlaubt auf dem iPhone kein Mikrofon – solange das Studio
// aufnimmt, gilt „play-and-record“ (micMode), danach wieder „ambient“
let micMode = false;
const ambient = () => { try { if (!micMode && navigator.audioSession && navigator.audioSession.type !== 'ambient') navigator.audioSession.type = 'ambient'; } catch { /* egal */ } };
export function setMicMode(on) { micMode = !!on; try { if (navigator.audioSession) navigator.audioSession.type = on ? 'play-and-record' : 'ambient'; } catch { /* egal */ } }
ambient();
// Browser erlauben Ton erst nach einer Berührung – beim ersten Tippen freischalten
document.addEventListener('pointerdown', () => {
  try {
    ambient();
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state !== 'running') ctx.resume().catch(() => {}); // auch „interrupted“ (iPhone nach einem Anruf)
  } catch { /* kein Ton möglich */ }
}, { passive: true });
// v2.38.1 (Alp: „beim Telefonieren hört man keine Sounds“): Während eines Anrufs schaltet iOS den Ton der Webseite stumm –
// danach blieb er aus, bis man irgendwo hintippte. Jetzt geht er von selbst wieder an, sobald das Spiel wieder sichtbar ist.
const wake = () => { try { if (ctx && ctx.state !== 'running' && document.visibilityState === 'visible') ctx.resume().catch(() => {}); } catch { /* egal */ } };
document.addEventListener('visibilitychange', wake);
window.addEventListener('focus', wake);
setInterval(wake, 3000);

export const audio = () => ctx;

// Lautstärke: 0 = aus, sonst Faktor für alle Geräusche
let level = 1;
export function setVolume(v) { level = v; }

function tone(freq, start, dur, { type = 'triangle', vol = 0.2, slide = 0 } = {}) {
  const t = ctx.currentTime + start;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * level), t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(start, dur, { vol = 0.25, freq = 1800, q = 0.8 } = {}) {
  const t = ctx.currentTime + start;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  f.Q.value = q;
  const g = ctx.createGain();
  g.gain.value = vol * level;
  src.connect(f).connect(g).connect(ctx.destination);
  src.start(t);
}

const SOUNDS = {
  flip: () => { noise(0, 0.12, { freq: 3000, vol: 0.35 }); noise(0.08, 0.08, { freq: 2200, vol: 0.2 }); },
  bid: () => tone(880, 0, 0.09, { vol: 0.12 }),
  fanfare: () => { [[523, 0, .14], [659, .14, .14], [784, .28, .14], [1047, .42, .5]].forEach(([f, d, l]) => tone(f, d, l, { vol: 0.16, type: 'square' })); },
  boo: () => { tone(220, 0, 0.5, { vol: 0.16, type: 'sawtooth', slide: -80 }); tone(196, 0.45, 0.7, { vol: 0.14, type: 'sawtooth', slide: -90 }); },
  ehrlich: () => { [[196, 0, .16], [262, .16, .16], [330, .32, .16], [392, .48, .45]].forEach(([f, d, l]) => tone(f, d, l, { vol: 0.2, type: 'sawtooth' })); },
  batzen: () => { noise(0, 0.08, { freq: 2600, vol: 0.3 }); [0.05, 0.12, 0.19, 0.26, 0.33].forEach((d) => noise(d, 0.06, { freq: 2000 + d * 2000, vol: 0.22 })); },
  outbid: () => { tone(520, 0, 0.12, { vol: 0.14, type: 'square' }); tone(390, 0.12, 0.18, { vol: 0.14, type: 'square' }); },
  gavel: () => { tone(160, 0, 0.18, { type: 'square', vol: 0.18, slide: -60 }); noise(0, 0.06, { freq: 900, vol: 0.4 }); },
  coins: () => [0, 0.07, 0.14, 0.2].forEach((d, i) => tone(1500 + i * 220, d, 0.12, { type: 'sine', vol: 0.12 })),
  trade: () => { noise(0, 0.25, { freq: 1200, vol: 0.2, q: 0.4 }); tone(400, 0.05, 0.2, { vol: 0.08, slide: 300 }); },
  quartet: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.28, { vol: 0.16 })),
  react: () => tone(660, 0, 0.08, { type: 'sine', vol: 0.12, slide: 200 }),
  tick: () => tone(1250, 0, 0.05, { type: 'square', vol: 0.07 }),
  // v0.79 „Warte, warte, warte!“ – drei Mal „wa“, jedes tiefer
  warte: () => [[523, 0], [466, 0.22], [392, 0.44]].forEach(([f, d]) => { tone(f, d, 0.16, { type: 'triangle', vol: 0.16 }); tone(f * 0.5, d, 0.16, { type: 'sine', vol: 0.06 }); }),
  // v0.69 Börsenglocke beim Kurssprung
  bell: () => [0, 0.32].forEach((d) => { tone(880, d, 0.9, { type: 'sine', vol: 0.13 }); tone(1320, d, 0.7, { type: 'sine', vol: 0.06 }); tone(2200, d, 0.25, { type: 'triangle', vol: 0.03 }); }),
  buzz: () => { tone(110, 0, 0.45, { type: 'sawtooth', vol: 0.22 }); tone(116, 0, 0.45, { type: 'square', vol: 0.12 }); },
  rps: () => [0, 0.4, 0.8].forEach((d) => noise(d, 0.09, { freq: 600, vol: 0.4 })),
  nudge: () => [0, 0.16, 0.32].forEach((d) => tone(990, d, 0.1, { type: 'square', vol: 0.12 })),
  // Tiergeräusche (Platzhalter – eigene Aufnahmen kommen in js/voices.js)
  muh: () => { tone(150, 0, 0.75, { type: 'sawtooth', vol: 0.16, slide: -45 }); tone(152, 0.05, 0.7, { type: 'triangle', vol: 0.12, slide: -40 }); },
  iah: () => { tone(620, 0, 0.32, { type: 'sawtooth', vol: 0.12, slide: 180 }); tone(260, 0.34, 0.45, { type: 'sawtooth', vol: 0.15, slide: -60 }); tone(640, 0.82, 0.28, { type: 'sawtooth', vol: 0.11, slide: 160 }); },
  quiek: () => [0, 0.11, 0.2].forEach((d, i) => tone(2100 + i * 250, d, 0.07, { type: 'square', vol: 0.06, slide: 500 })),
  kikeriki: () => [[700, 0, .12], [900, .13, .12], [1100, .26, .14], [880, .42, .36]].forEach(([f, d, l]) => tone(f, d, l, { type: 'sawtooth', vol: 0.08, slide: 120 })),
  // Trommelwirbel vor teuren Karten
  drum: () => { for (let i = 0; i < 14; i++) noise(i * 0.06, 0.05, { freq: 260 + (i % 2) * 40, vol: 0.18 + i * 0.012, q: 1.2 }); noise(0.86, 0.22, { freq: 180, vol: 0.45, q: 0.7 }); },
  wow: () => { tone(330, 0, 0.18, { type: 'triangle', vol: 0.16, slide: 260 }); tone(660, 0.16, 0.32, { type: 'triangle', vol: 0.14, slide: -120 }); },
  last: () => [[784, 0, .12], [988, .12, .12], [1175, .24, .3]].forEach(([f, d, l]) => tone(f, d, l, { type: 'square', vol: 0.1 })),
  aufdecken: () => SOUNDS.flip(), // Ersatz, solange die Datei noch lädt
  money_draw: () => SOUNDS.coins(), news: () => SOUNDS.flip(), intro: () => SOUNDS.flip(), papierball: () => SOUNDS.thud(), torte: () => SOUNDS.thud(), pfaendung: () => SOUNDS.thud(), // v2.35.3 Ersatz
  flipcard: () => noise(0, 0.05, { freq: 3800, vol: 0.18 }),
  glitz: () => [2093, 2637, 3136, 2637, 3520].forEach((f, i) => tone(f, i * 0.07, 0.16, { type: 'sine', vol: 0.06 })), // Glitzern: helles Funkeln
  // Esel knüllt Scheine zusammen / Papierball trifft
  crumple: () => { for (let i = 0; i < 7; i++) noise(i * 0.045, 0.05, { freq: 2400 + (i % 3) * 700, vol: 0.22, q: 0.6 }); },
  thud: () => { tone(120, 0, 0.16, { type: 'square', vol: 0.2, slide: -50 }); noise(0, 0.07, { freq: 700, vol: 0.45 }); },
  rain: () => { for (let i = 0; i < 9; i++) tone(1400 + ((i * 337) % 900), i * 0.06, 0.1, { type: 'sine', vol: 0.09 }); },
  // v0.68 Ka-ching: Kassen-Glocke + Münzrasseln
  kaching: () => { tone(1568, 0, 0.12, { type: 'triangle', vol: 0.14 }); tone(2093, 0.09, 0.35, { type: 'triangle', vol: 0.12 }); [0.18, 0.24, 0.3, 0.37, 0.44].forEach((d, i) => tone(2600 + i * 180, d, 0.05, { type: 'square', vol: 0.03 })); },
  // v0.64 Figuren-Theater
  step: () => [0, 0.12, 0.24, 0.36].forEach((d, i) => tone(i % 2 ? 260 : 220, d, 0.05, { type: 'triangle', vol: 0.07 })), // Watschel-Schritte
  haha: () => [0, 0.13, 0.26, 0.39, 0.52].forEach((d, i) => tone(520 - i * 30, d, 0.09, { type: 'square', vol: 0.06, slide: -120 })),
  heart: () => [988, 1319, 1568].forEach((f, i) => tone(f, i * 0.09, 0.14, { type: 'sine', vol: 0.07 })),
  lighter: () => { noise(0, 0.03, { freq: 4000, vol: 0.35 }); noise(0.05, 0.35, { freq: 900, vol: 0.12, q: 0.5 }); },
  puff: () => noise(0, 0.5, { freq: 500, vol: 0.12, q: 0.4 }),
  // v2.10 Waffen-Schaden
  zap: () => { [0, .05, .1, .15].forEach((d, i) => tone(1800 - i * 300, d, 0.06, { type: 'sawtooth', vol: 0.07, slide: -600 })); noise(0, 0.2, { freq: 3500, vol: 0.2 }); },
  freeze: () => { noise(0, 0.3, { freq: 5000, vol: 0.18 }); [2093, 2637, 3136].forEach((f, i) => tone(f, 0.05 + i * 0.07, 0.25, { type: 'sine', vol: 0.06 })); },
  fire: () => { noise(0, 0.8, { freq: 400, vol: 0.25, q: 0.3 }); noise(0.1, 0.6, { freq: 1200, vol: 0.12, q: 0.5 }); },
  laser: () => tone(1400, 0, 0.35, { type: 'sawtooth', vol: 0.08, slide: -1100 }),
  puke: () => { tone(180, 0, 0.4, { type: 'square', vol: 0.06, slide: -80 }); noise(0.15, 0.3, { freq: 600, vol: 0.12 }); },
  thunder: () => { noise(0, 0.9, { freq: 160, vol: 0.5, q: 0.3 }); noise(0, 0.15, { freq: 2500, vol: 0.3 }); tone(60, 0, 0.6, { type: 'square', vol: 0.12, slide: -30 }); },
  sob: () => [0, 0.35, 0.7].forEach((d) => tone(520, d, 0.3, { type: 'triangle', vol: 0.07, slide: -220 })),
};

// Echte Geräusche aus sounds/ (js/voices.js) haben Vorrang vor den erzeugten Tönen.
// v2.33: über den AudioContext statt <audio> – startet ohne Verzögerung und hört auf den Lautstärke-Knopf (auch auf dem iPhone).
import { VOICES } from './voices.js';
const voiceBuf = {};
const voiceLoad = {};
function loadVoice(kind) {
  const url = VOICES[kind];
  if (!url || !ctx || voiceLoad[url]) return;
  voiceLoad[url] = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
    .then((b) => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)))
    .then((buf) => { voiceBuf[url] = buf; })
    .catch(() => { voiceBuf[url] = null; }); // Datei fehlt → Platzhalter-Ton
}
// Alle Geräusche vorladen, sobald Ton erlaubt ist (klein: zusammen ~350 KB)
export function preloadVoices() { if (ctx) { Object.keys(VOICES).forEach(loadVoice); preloadClips(); } }
document.addEventListener('pointerdown', () => setTimeout(preloadVoices, 0), { passive: true, once: true });
// v2.34.4 Tierlaute lauter als Musik + Musik kurz leiser (ducken), solange ein Tier ruft
const LOUD = { drum: 1.5, muh: 1.3, iah: 1.3, kikeriki: 1.3, grunz: 1.3, wuff: 1.3, miau: 1.3, maeh: 1.3, meck: 1.3, schnatter: 1.3, wieher: 1.3 };
// Schleifen: '~name' spielt endlos (Ausschnitt ohne Anfangs-/Schlussschlag), bis '-name' kommt – höchstens LOOP_MAX Sekunden
const LOOPS = { drum: [0.5, 2.9] };
const LOOP_OK = new Set(['laser_summen', 'feuer_fauchen', 'blitz_laden', 'w_blau', 'w_beben', 'gift_schleim']); // v2.36 gleichmäßige Geräusche, die für einen langen Strahl wiederholt werden dürfen
const LOOP_MAX = 600; // v2.35.5 (Alp: Variante A): läuft, bis aufgedeckt wird – egal wie lange (10 min nur als Notbremse)
// v2.48.1 (Alp: „das Timing einiger Sounds muss besser werden“): Stille am Anfang einer Datei überspringen (Muh 0,85 s, Kikeriki 0,43 s,
// Iah 0,32 s, Sieg/Selten 0,2 s …) – sonst kam der Ton spürbar nach der Animation. Gemessen einmal je Datei.
const leadCache = new WeakMap();
function leadOf(buf) {
  if (leadCache.has(buf)) return leadCache.get(buf);
  let lead = 0;
  try { const d = buf.getChannelData(0); let pk = 0; for (let i = 0; i < d.length; i += 4) { const v = Math.abs(d[i]); if (v > pk) pk = v; }
    const th = pk * 0.06; let i = 0; while (i < d.length && Math.abs(d[i]) < th) i++;
    lead = Math.max(0, i / buf.sampleRate - 0.015); if (lead < 0.04) lead = 0; } catch { lead = 0; }
  leadCache.set(buf, lead); return lead;
}
// Sounds, deren eigentlicher Höhepunkt später in der Datei liegt: so viel früher starten, dass er mit dem Bild zusammenfällt (Sekunden)
const HIT_AT = { kaching: 0.22 };
export const hitOffset = (kind) => Math.round((HIT_AT[kind] || 0) * 1000);
function playVoice(kind, loop = false, maxMs = 0, vol = 1) { // v2.36: maxMs = so lange spielen (kürzen mit Ausblenden, länger = Schleife), vol = Stufen-Lautstärke
  const url = VOICES[kind];
  if (!url || !ctx) return false;
  const buf = voiceBuf[url];
  if (!buf) { loadVoice(kind); return false; } // noch nicht geladen → diesmal Platzhalter
  if (!level) return true;
  try {
    const src = ctx.createBufferSource(); src.buffer = buf;
    const g = ctx.createGain(); g.gain.value = Math.min(1.6, level) * 0.9 * (LOUD[kind] || 1) * vol;
    src.connect(g).connect(ctx.destination);
    if (kind === 'drum') stopVoice(kind); // v2.34.1 Trommelwirbel nie übereinander
    let stopAt = 0; // v2.37.1: stop() erst NACH start() – vorher warf der Browser einen Fehler und der Ton blieb stumm (Trommelwirbel, gekürzte Attacken-Sounds)
    if (LOUD[kind]) window.dispatchEvent(new CustomEvent('kh-duck', { detail: buf.duration }));
    if (loop && LOOPS[kind]) { src.loop = true; [src.loopStart, src.loopEnd] = LOOPS[kind]; const t = ctx.currentTime; g.gain.setValueAtTime(g.gain.value, t + LOOP_MAX - 0.4); g.gain.linearRampToValueAtTime(0.0001, t + LOOP_MAX); stopAt = t + LOOP_MAX + 0.05; }
    if (maxMs > 0) { // v2.36 Attacken: Strahl so lang wie die Animation, schwere Knalle nicht länger als nötig
      const d = maxMs / 1000; const t = ctx.currentTime;
      if (LOOP_OK.has(kind) && d > buf.duration - 0.05 && buf.duration > 0.8) { src.loop = true; src.loopStart = Math.min(0.3, buf.duration / 4); src.loopEnd = buf.duration - Math.min(0.3, buf.duration / 4); }
      if (d < buf.duration || src.loop) { const f = Math.min(0.25, d / 3); g.gain.setValueAtTime(g.gain.value, t + d - f); g.gain.linearRampToValueAtTime(0.0001, t + d); stopAt = t + d + 0.03; }
    }
    const list = running[kind] || (running[kind] = []); const item = { src, g }; list.push(item);
    src.onended = () => { const i = list.indexOf(item); if (i >= 0) list.splice(i, 1); };
    const lead = loop ? 0 : leadOf(buf);
    src.start(0, lead); if (stopAt) src.stop(stopAt);
    return true;
  } catch { return false; }
}
// v2.34.1 laufende Aufnahme kurz ausblenden und stoppen (z. B. Trommelwirbel, sobald die Karte aufgedeckt ist)
const running = {};
function stopVoice(kind) {
  for (const { src, g } of running[kind] || []) {
    try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0.0001, t + 0.12); src.stop(t + 0.14); } catch { /* egal */ }
  }
  running[kind] = [];
}
export const hasVoice = (kind) => !!(VOICES[kind] && voiceBuf[VOICES[kind]]);

// v2.38 eigene Stimmen (Sprach-Studio): 'v:n100+n30#Samen|Ersatz' – fehlt die Aufnahme, kommt der Ersatz-Sound
import { playLine, playFx, bindAudio, preloadClips, voiceSpeaking } from './stimmen.js';
bindAudio(() => ctx, () => level);

// v2.39 (Alp, Variante B): jede Sound-Gruppe einzeln aus / leise / laut – pro Gerät, im Spiel unter ☰ → 🔊 Ton & Sounds
export const SOUND_CATS = [
  ['stimmen', '🎙️', 'Eure Stimmen', 'Ansagen, Sprüche, Countdown aus dem Sprach-Studio', 'v:verkauft#*|sold'],
  ['tiere', '🐮', 'Tierlaute', 'Beim Aufdecken – eure und die echten', 'muh'],
  ['spiel', '🔨', 'Spielgeräusche', 'Hammer, Münzen, Karten, Bieten', 'gavel'],
  ['jingles', '🏆', 'Jingles', 'Gewonnen, Verloren, Fanfare, Quartett, Schmiede', 'fanfare'],
  ['reaktionen', '💬', 'Reaktionen', 'Emojis, Sprüche, Torte & Co. am Tisch', 'haha'],
  ['attacken', '⚔️', 'Attacken', 'Waffen-Effekte und Kampfschreie', 'atk:fire@900@1'],
  ['ticken', '⏱️', 'Ticken & Buzzer', 'Letzte Sekunden, Buzzer, „Warte“-Ping', 'tick'],
];
export const CAT_LEVELS = { off: 0, low: 0.4, high: 1 };
// v2.49 (Alp): alle Sounds einzeln – anhören, aus/leise/normal/laut (pro Gerät), Sprung ins Sprach-Studio, wo Einsprechen Sinn macht
export const SOUND_LIST = [
  ['🐮', 'Tiere', [['muh', 'Kuh – Muh'], ['iah', 'Esel – I-Ah'], ['kikeriki', 'Hahn – Kikeriki'], ['grunz', 'Schwein – Grunzen'], ['wuff', 'Hund – Wuff'], ['miau', 'Katze – Miau'], ['maeh', 'Schaf – Mäh'], ['meck', 'Ziege – Meck'], ['schnatter', 'Gans – Schnattern'], ['wieher', 'Pferd – Wiehern'], ['quiek', 'Ratte – Quieken'], ['ratte_piep', 'Du hast die Ratte']]],
  ['🔨', 'Versteigerung & Geld', [['aufdecken', 'Karte aufdecken'], ['flipcard', 'Karte schnippen'], ['flip', 'Karte umdrehen'], ['bid', 'Gebot (Klick)'], ['outbid', 'Überboten'], ['passen', 'Passen'], ['gavel', 'Hammer'], ['sold', 'Verkauft-Hammer'], ['coins', 'Münzen'], ['kaching', 'Kaching (Geld bekommen)'], ['money_draw', 'Geld ziehen'], ['batzen', 'Zeig Batzen'], ['step', 'Schritte (Tier läuft)'], ['last', 'Letzte Karten']]],
  ['🤝', 'Kuhhandel & Aktionen', [['trade', 'Kuhhandel-Wisch'], ['intro', 'VS-Auftritt'], ['gewonnen', 'Kuhhandel/Duell gewonnen'], ['verloren', 'Kuhhandel/Duell verloren'], ['pfaendung', 'Pfändung'], ['pfaend_alarm', 'Dein Tier wird gepfändet'], ['einspruch', 'Einspruch'], ['rps', 'Schnick-Schnack-Schnuck'], ['news', 'Börsen-News']]],
  ['🏆', 'Jingles', [['fanfare', 'Fanfare'], ['quartet', 'Quartett'], ['sieg', 'Du hast gewonnen'], ['letzter', 'Loser!'], ['wow', 'Wow'], ['glitz', 'Glitzer'], ['selten', 'Seltener Fund'], ['kiste', 'Kuh-Kiste'], ['amboss', 'Amboss'], ['schmiede_ok', 'Schmiede klappt'], ['schmiede_fail', 'Schmiede schiefgegangen'], ['bell', 'Glocke (Hinweis)'], ['join', 'Spieler kommt dazu'], ['start', 'Spielstart']]],
  ['⏱️', 'Uhr & Hinweise', [['tick', 'Ticken (Uhr)'], ['warte', 'Warte-Ansage'], ['warte_ping', 'Warte-Ping'], ['buzz', 'Abgelehnt'], ['buzzer', 'Buzzer (Spezialkarte)'], ['nudge', 'Anstupsen']]],
  ['💬', 'Reaktionen', [['react', 'Reaktion'], ['haha', 'Lachen'], ['heart', 'Kuss / Herz'], ['ehrlich', 'Ehrlich'], ['boo', 'Buh'], ['puff', 'Puff'], ['lighter', 'Feuerzeug'], ['crumple', 'Knüllen'], ['papierball', 'Papierball'], ['torte', 'Torte'], ['rain', 'Regen']]],
  ['⚔️', 'Attacken', [['thud', 'Treffer'], ['zap', 'Blitz'], ['blitz_laden', 'Blitz laden'], ['blitz_treffer', 'Blitz-Treffer'], ['freeze', 'Eis'], ['eis_zauber', 'Eis-Zauber'], ['eis_knacken', 'Eis knackt'], ['fire', 'Feuer'], ['feuer_fauchen', 'Feuer fauchen'], ['w_blau', 'Blaues Feuer'], ['puke', 'Seuche / Würgen'], ['gift_schleim', 'Gift-Schleim'], ['gift_knall', 'Gift-Knall'], ['laser', 'Laser'], ['laser_summen', 'Laser summt'], ['thunder', 'Explosion'], ['atombombe', 'Atombombe'], ['w_beben', 'Beben'], ['w_nova', 'Supernova lädt'], ['w_lade', 'Spezial laden'], ['w_wusch', 'Ausholen (Wusch)'], ['schritte_nah', 'Hinlaufen'], ['sob', 'K.o.']]],
  ['📣', 'Kampfschreie', [['w_schrei1', 'Kurzer Schrei'], ['w_schrei', 'Wut-Schrei'], ['w_schrei3', 'Kampfschrei'], ['w_schrei4', 'Urschrei']]],
];
export const ONE_LEVELS = { off: 0, low: 0.45, norm: 1, loud: 1.5 };
const oneStore = (k) => { try { return localStorage.getItem(`kh_snd1_${k}`); } catch { return null; } };
export const oneLevel = (k) => (ONE_LEVELS[oneStore(k)] != null ? oneStore(k) : 'norm');
export function setOneLevel(k, v) { try { if (v === 'norm') localStorage.removeItem(`kh_snd1_${k}`); else localStorage.setItem(`kh_snd1_${k}`, v); } catch { /* egal */ } }
const CAT_OF = {};
const tag = (cat, names) => names.split(' ').forEach((n) => { CAT_OF[n] = cat; });
tag('tiere', 'muh iah kikeriki grunz wuff miau maeh meck schnatter wieher quiek ratte_piep');
tag('jingles', 'fanfare quartet sieg letzter gewonnen verloren selten schmiede_ok schmiede_fail intro bell wow glitz amboss kiste');
tag('reaktionen', 'react ehrlich boo haha heart puff lighter crumple papierball torte nudge rps rain');
tag('ticken', 'tick buzz buzzer warte_ping last');
tag('stimmen', 'warte');
tag('attacken', 'thud zap freeze fire laser puke thunder sob gift_schleim gift_knall eis_zauber eis_knacken feuer_fauchen blitz_laden blitz_treffer laser_summen atombombe w_wusch w_blau w_beben w_lade schritte_nah w_schrei1 w_schrei w_schrei3 w_schrei4 w_nova');
const catStore = (c) => { try { return localStorage.getItem(`kh_snd_${c}`); } catch { return null; } };
export const catLevel = (c) => (CAT_LEVELS[catStore(c)] != null ? catStore(c) : 'high');
export function setCatLevel(c, v) { try { localStorage.setItem(`kh_snd_${c}`, v); } catch { /* egal */ } }
const catOf = (k) => CAT_OF[k.split('@')[0]] || 'spiel';
// Ton mit der Lautstärke seiner Gruppe abspielen (alles hier läuft sofort – danach gilt wieder die normale Lautstärke)
function withCat(cat, fn) {
  const f = CAT_LEVELS[catLevel(cat)];
  if (!f) return false;
  const saved = level; level = saved * f;
  try { return fn(); } finally { level = saved; }
}

// v2.47 Sprach-Studio: das Original-Geräusch zum Vergleich (ohne eingesprochene Varianten, ohne Kategorie-Lautstärke)
let noFx = false;
export function playOriginal(kind) { noFx = true; try { playOne(kind); } finally { noFx = false; } }
export function playSound(kind) {
  if (kind.startsWith('atk:')) { const k = kind.slice(4); duckFree = true; try { withCat('attacken', () => playSoundRaw(k, true)); } finally { duckFree = false; } return; }
  playSoundRaw(kind, false);
}
function playSoundRaw(kind, atk) {
  if (/^[~-]?drum/.test(kind)) return; // v2.38.1 (Alp): Trommelwirbel ganz raus – „zu anstrengend“
  if (kind.startsWith('v:')) {
    const [spec, fb] = kind.slice(2).split('|'); const [s, v] = spec.split('@');
    const cat = atk ? null : s.startsWith('t_') ? 'tiere' : 'stimmen'; // eure Stimmen: aus → dann eben der normale Ersatz-Ton
    if (cat ? withCat(cat, () => playLine(s, Number(v) || 1, !!fb)) : playLine(s, Number(v) || 1, !!fb)) return;
    if (!fb) return; kind = fb;
  }
  if (!atk) { const k = kind; return void withCat(k[0] === '-' ? 'spiel' : catOf(k.replace(/^~/, '')), () => playOne(k)); }
  playOne(kind);
}
function playOne(kind) {
  if (kind[0] === '-') { if (ctx) stopVoice(kind.slice(1)); return; } // '-drum' = Trommelwirbel beenden
  if (!noFx) { // v2.49: Lautstärke dieses einen Sounds (Ton & Sounds → Alle Sounds)
    const f = ONE_LEVELS[oneLevel(kind.replace(/^~/, '').split('@')[0])];
    if (!f) return;
    // v2.50.1 Ducken (Alp): spricht gerade eine Ansage/ein Spruch, starten Ereignisse mit 40 %, Klicks mit 60 % – Attacken bleiben laut
    const base = kind.replace(/^~/, '').split('@')[0];
    const d = !duckFree && voiceSpeaking() ? (CLICKS.has(base) ? 0.6 : 0.4) : 1;
    if (f * d !== 1) { const saved = level; level = saved * f * d; try { noFx1(kind); } finally { level = saved; } return; }
  }
  noFx1(kind);
}
let duckFree = false; // Attacken: nie ducken
// v2.50: derselbe Klick höchstens alle 0,1 s (gegen Klick-Gewitter beim schnellen Bieten/Bezahlen)
const CLICKS = new Set(['bid', 'outbid', 'coins', 'flip', 'flipcard', 'aufdecken', 'money_draw', 'tick', 'warte_ping', 'buzz', 'nudge']);
const lastClick = {};
function noFx1(kind) {
  const base = kind.replace(/^~/, '').split('@')[0];
  if (CLICKS.has(base)) { const n = performance.now(); if (n - (lastClick[base] || -1e9) < 100) return; lastClick[base] = n; }
  if (kind[0] === '~') { playVoice(kind.slice(1), true); return; } // '~drum' = Trommelwirbel in Schleife (nur mit Datei)
  if (!noFx && playFx(kind.split('@')[0], Number(kind.split('@')[2]) || 1)) return; // v2.47 eingesprochene Geräusche (Sprach-Studio → Spiel-Sounds)
  if (kind.includes('@')) { const [k, d, v] = kind.split('@'); if (playVoice(k, false, Number(d) || 0, Number(v) || 1)) return; kind = k; } // v2.36 'name@ms@lautstärke'
  if (playVoice(kind)) return;
  if (!ctx || !SOUNDS[kind]) return;
  try { SOUNDS[kind](); } catch { /* egal */ }
}
