// v2.38 Sprach-Studio: eure eigenen Stimmen im Spiel (Alp: „durchmixen“).
// Jeder nimmt im Sprach-Studio (js/studio.js) dieselben Sätze auf. Im Spiel wird für jede Ansage ein Sprecher ausgelost –
// gleich auf allen Handys (Zufall aus einem gemeinsamen „Samen“ wie Zeitpunkt der Versteigerung + Gebot).
// Jede Gebots-Summe 10 … 1000 wird ganz eingesprochen (nicht zusammengesetzt), der Countdown wechselt nach 1–3 Zahlen den Sprecher.
// Fehlt eine Aufnahme, kommt der normale Sound. Dateien: Supabase-Speicher „stimmen/<uid>/<satz>.wav“, Liste in public.voice_clips.

export const LINE_GROUPS = [
  // v2.38 (Alp): jede Summe ganz eingesprochen – nicht zusammengesetzt (klingt sonst nach Roboter)
  ['Gebote 10–500', '💰', Array.from({ length: 50 }, (_, i) => [`n${(i + 1) * 10}`, String((i + 1) * 10)])],
  ['Gebote 510–1000', '💰', Array.from({ length: 50 }, (_, i) => [`n${510 + i * 10}`, String(510 + i * 10)])],
  ['Tierlaute', '🐮', [['t_kuh', 'Kuh: Muuuh'], ['t_esel', 'Esel: I-Aah'], ['t_pferd', 'Pferd: Wiehern'], ['t_schwein', 'Schwein: Grunzen'], ['t_hund', 'Hund: Wuff'], ['t_katze', 'Katze: Miau'],
    ['t_schaf', 'Schaf: Mäh'], ['t_ziege', 'Ziege: Meck'], ['t_gans', 'Gans: Schnattern'], ['t_hahn', 'Hahn: Kikeriki']]],
  ['Countdown', '🚀', [['c9', 'Neun'], ['c8', 'Acht'], ['c7', 'Sieben'], ['c6', 'Sechs'], ['c5', 'Fünf'], ['c4', 'Vier'], ['c3', 'Drei'], ['c2', 'Zwei'], ['c1', 'Eins']]],
  ['Versteigerung', '🔨', [['passen', 'Passt schon!'], ['passen2', 'Ich bin raus!'], ['ueberboten', 'Überboten!'], ['verkauft', 'Verkauft!'], ['weg', 'Und weg!'], ['warte', 'Warte, warte, warte!']]],
  ['Ereignisse', '⚡', [['kuhhandel', 'Kuhhandel!'], ['ratte', 'Iiih, eine Ratte!'], ['einspruch', 'Einspruch!'], ['pfaendung', 'Pfändung!'], ['duell', 'Duell!'], ['quartett', 'Quartett!'], ['batzen', 'Zeig Batzen!']]],
  ['Spielende', '🏆', [['jubel', 'Gewonnen!'], ['loser', 'Loser!'], ['lachen', 'Auslachen']]],
  ['Kampfschreie', '⚔️', [['schrei1', 'Kurzer Ruf'], ['schrei2', 'Wut-Schrei'], ['schrei3', 'Kampfschrei'], ['schrei4', 'Urschrei']]],
];
// v2.38 (Alp): je Satz ein Hinweis, wo er kommt und wie lang er sein soll – damit alle ungefähr gleich klingen.
// [Ziel in Sekunden, höchstens (länger wird ausgeblendet), wo im Spiel]
const GROUP_INFO = {
  'Gebote 10–500': [1, 1.5, 'Wenn jemand bietet – laut und deutlich, wie ein Auktionator'],
  'Gebote 510–1000': [1.2, 1.8, 'Wenn jemand bietet – je höher, desto aufgeregter'],
  Tierlaute: [1.2, 1.8, 'Wenn das Tier aufgedeckt wird (statt des echten Tierlauts). Ruhig albern!'],
  Countdown: [0.6, 0.9, 'Raketen-Countdown bei der Spezialkarte (eine Zahl pro Sekunde!) – kurz und knackig'],
};
const LINE_INFO = {
  passen: [1, 1.5, 'Wenn jemand bei der Versteigerung passt'], passen2: [1, 1.5, 'Wenn jemand passt (abwechselnd mit „Passt schon!“)'],
  ueberboten: [0.9, 1.3, 'Hört nur, wer gerade überboten wurde'],
  verkauft: [1, 1.5, 'Nach dem Hammer, wenn ein Tier verkauft ist'], weg: [1, 1.5, 'Nach dem Hammer (abwechselnd mit „Verkauft!“)'],
  warte: [1.5, 2.2, 'Wenn jemand „Warte, warte, warte!“ drückt'],
  kuhhandel: [1, 1.5, 'Wenn jemand einen Kuhhandel startet'], ratte: [1.3, 2, 'Wenn eine Ratte aufgedeckt wird – angeekelt!'],
  einspruch: [1, 1.5, 'Wenn jemand Einspruch gegen eine Pfändung einlegt'], pfaendung: [1, 1.5, 'Wenn jemand pfändet'],
  duell: [0.8, 1.2, 'Wenn ein Duell startet'], quartett: [1, 1.5, 'Wenn jemand ein Quartett voll hat'], batzen: [1, 1.5, 'Wenn jemand „Zeig Batzen!“ drückt'],
  jubel: [1.3, 2, 'Spielende – hört der Sieger'], loser: [1, 1.5, 'Spielende – hört der Letzte'], lachen: [1.5, 2.2, 'Spielende – alle lachen den Letzten aus (Hahaha!)'],
  schrei1: [0.6, 1, 'Flächen-Angriff Stufe 0–2: kurzer Ruf („Ha!“)'], schrei2: [1.2, 1.6, 'Flächen-Angriff Stufe 3–5: Wut-Schrei'],
  schrei3: [1.8, 2.3, 'Flächen-Angriff Stufe 6–8: lauter Kampfschrei'], schrei4: [2.5, 3, 'Flächen-Angriff Stufe 9–10: riesiger Urschrei, alles raus'],
};
// v2.41 (Alp): Sprüche aus dem 💬-Fenster mit euren Stimmen – Satz-Name aus dem Text („s_“ + Kurzschlüssel)
export const sayLine = (text) => `s_${hash(String(text)).toString(36)}`;
let sayList = []; // [[satz, text]] – Standard-Sprüche + eigene/gekaufte (setzt app.js)
export function setSayings(texts) { sayList = [...new Set(texts)].map((t) => [sayLine(t), t]); }
export const sayings = () => sayList;
export function lineInfo(id) {
  if (id.startsWith('s_')) { const t = sayList.find(([x]) => x === id)?.[1]; return [1.5, 2.5, t ? `„${t}“ – kommt, wenn jemand diesen Spruch im 💬-Fenster schickt` : 'Spruch aus dem 💬-Fenster']; }
  if (LINE_INFO[id]) return LINE_INFO[id];
  const g = LINE_GROUPS.find(([, , l]) => l.some(([x]) => x === id));
  return GROUP_INFO[g?.[0]] || [1, 1.5, ''];
}
export const LINES = LINE_GROUPS.flatMap(([, , l]) => l.map(([id]) => id));
export const LINE_TEXT = Object.fromEntries(LINE_GROUPS.flatMap(([, , l]) => l));
// Mehrere Sätze für dasselbe Ereignis: es wird zusätzlich der Satz ausgelost (Abwechslung, Alp: „nicht 20× dasselbe Sold“)
export const GROUPS = { passen: ['passen', 'passen2'], verkauft: ['verkauft', 'weg'] };
// Countdown „Zehn“ = Gebot „Zehn“
export const COUNT_LINE = (n) => (n === 10 ? 'n10' : `c${n}`);

// Gebot → Satz (eine Aufnahme pro Summe, 10 … 1000). Andere Summen → null (dann nur der normale Ton)
export function numberParts(amount) {
  const a = Math.round(Number(amount) || 0);
  return a > 0 && a <= 1000 && a % 10 === 0 ? [`n${a}`] : null;
}

// kleiner, fester Zufall aus einem Text (gleich auf allen Geräten)
export function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
// Countdown: Sprecher wechselt nach 1–3 Zahlen, nie zweimal derselbe hintereinander
export function runSpeaker(stream, k, pool) {
  if (!pool.length) return null;
  let run = 0, left = 0, cur = -1;
  for (let i = 0; i <= k; i++) {
    if (left <= 0) {
      const h = hash(`${stream}|run${run}`);
      left = 1 + (h % 3);
      let next = (h >>> 3) % pool.length;
      if (pool.length > 1 && next === cur) next = (next + 1 + ((h >>> 9) % (pool.length - 1))) % pool.length;
      cur = next; run++;
    }
    left--;
  }
  return pool[cur];
}
// Sprecher für einen Satz auslosen. seed: 'S' = fester Zufall · 'S~k' = Countdown-Läufe · '*' = echter Zufall.
// avoid = wer zuletzt gesprochen hat → möglichst jemand anderes (Alp: „durchmixen“). Alle Handys hören dieselbe Reihenfolge,
// also kommt überall derselbe Sprecher heraus.
export function pickSpeaker(have, seed, pool = have, avoid = null) {
  if (!have.length) return null;
  if (seed.includes('~')) {
    const [s, k] = seed.split('~');
    const who = runSpeaker(s, Number(k) || 0, pool);
    return have.includes(who) ? who : have[hash(seed) % have.length];
  }
  let i = seed === '*' ? Math.floor(Math.random() * have.length) : hash(seed) % have.length;
  if (avoid && have.length > 1 && have[i] === avoid) i = (i + 1 + (hash(`${seed}!`) % (have.length - 1))) % have.length;
  return have[i];
}

// ---------- Laufzeit (nur im Browser) ----------
// v2.42 (Alp): bis zu 3 Aufnahmen pro Satz und Person („zweimal das Schwein einsprechen“) – nicht bei Zahlen und Countdown
export const maxTakes = (line) => (/^(n|c)\d/.test(line) ? 1 : 3);
export const clipPath = (uid, line, take = 1) => `${uid}/${line}${take > 1 ? `_t${take}` : ''}.wav`;
let clips = {}; // Satz → [{ uid, ver, take }] (nach uid, dann Nummer sortiert)
let speakers = []; // alle, die irgendwas aufgenommen haben
const bufs = {}; // 'uid/satz_tN.wav?v' → AudioBuffer | null
const loads = {};
let sbRef = null;
let lastSpk = null; // wer zuletzt gesprochen hat
const DEF = '_normal'; // Platzhalter-Sprecher: der normale Ton
const names = {}; // uid → Name (für das Studio)
export const speakerName = (uid) => names[uid] || '';
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* egal */ } } };
export const voicesOn = () => store.get('kh_stimmen') !== 'off';
export function setVoicesOn(on) { store.set('kh_stimmen', on ? 'on' : 'off'); }
export const clipList = () => clips;
export const speakerList = () => speakers;
const byUidTake = (a, b) => (a.uid < b.uid ? -1 : a.uid > b.uid ? 1 : a.take - b.take);

// Liste der Aufnahmen holen (nach dem Anmelden, beim Spielstart und nach dem Speichern im Studio)
export async function refreshVoices(sb) {
  if (sb) sbRef = sb;
  if (!sbRef) return;
  try {
    const { data, error } = await sbRef.from('voice_clips').select('*'); // „*“: klappt auch, solange die Spalte take noch fehlt
    if (error || !data) return;
    const c = {};
    for (const r of data) (c[r.line] || (c[r.line] = [])).push({ uid: r.user_id, ver: r.ver, take: r.take || 1 });
    for (const k in c) c[k].sort(byUidTake);
    clips = c;
    speakers = [...new Set(data.map((r) => r.user_id))].sort();
    for (const r of data) if (r.name) names[r.user_id] = r.name;
    preloadClips();
  } catch { /* offline: dann eben ohne Stimmen */ }
}

let ctxFn = () => null;
let levelFn = () => 1;
export function bindAudio(getCtx, getLevel) { ctxFn = getCtx; levelFn = getLevel; }
const key = (uid, line, ver, take = 1) => `${clipPath(uid, line, take)}?v=${ver}`;
async function loadClip(uid, line, ver, take = 1) {
  const k = key(uid, line, ver, take);
  if (k in bufs || loads[k] || !sbRef) return loads[k];
  const ac = ctxFn();
  if (!ac) return null;
  loads[k] = (async () => {
    let ab = null;
    const cacheUrl = `https://stimmen.kuhhandel/${k}`;
    let cache = null;
    try { cache = await caches.open('kh-stimmen'); const hit = await cache.match(cacheUrl); if (hit) ab = await hit.arrayBuffer(); } catch { /* kein Cache */ }
    if (!ab) {
      const { data, error } = await sbRef.storage.from('stimmen').download(clipPath(uid, line, take));
      if (error || !data) throw new Error('fehlt');
      ab = await data.arrayBuffer();
      try { cache?.put(cacheUrl, new Response(ab.slice(0), { headers: { 'content-type': 'audio/wav' } })); } catch { /* egal */ }
    }
    bufs[k] = await new Promise((ok, no) => ac.decodeAudioData(ab, ok, no));
  })().catch(() => { bufs[k] = null; });
  return loads[k];
}
export function preloadClips() {
  if (!voicesOn() || !ctxFn()) return;
  for (const line in clips) for (const { uid, ver, take } of clips[line]) loadClip(uid, line, ver, take);
}
// neue eigene Aufnahme sofort benutzbar machen (ohne neu zu laden)
export function putClip(uid, line, ver, buf, take = 1) {
  bufs[key(uid, line, ver, take)] = buf;
  const l = (clips[line] || []).filter((c) => !(c.uid === uid && c.take === take));
  l.push({ uid, ver, take }); l.sort(byUidTake);
  clips = { ...clips, [line]: l };
  if (!speakers.includes(uid)) speakers = [...speakers, uid].sort();
}
export function dropClip(uid, line, take = 1) {
  clips = { ...clips, [line]: (clips[line] || []).filter((c) => !(c.uid === uid && c.take === take)) };
}
export const takesOf = (uid, line) => (clips[line] || []).filter((c) => c.uid === uid);
// Puffer einer Aufnahme; ohne Nummer die erste geladene dieser Person
export function clipBuffer(uid, line, take = null) {
  const l = takesOf(uid, line).filter((c) => take == null || c.take === take);
  for (const c of l) { const b = bufs[key(uid, line, c.ver, c.take)]; if (b) return b; }
  return null;
}
const loadedTakes = (uid, line) => takesOf(uid, line).map((c) => bufs[key(uid, line, c.ver, c.take)]).filter(Boolean);

// Ansage-Text für sounds.js: 'v:n100+n30#Samen|Ersatz'
export const vline = (lines, seed, fallback = '', vol = 1) => `v:${Array.isArray(lines) ? lines.join('+') : lines}#${String(seed).replace(/[#|@+]/g, '')}${vol !== 1 ? `@${vol.toFixed(2)}` : ''}|${fallback}`;

// Ansage abspielen: Teile nacheinander, jeder Teil eigener Sprecher (möglichst nicht derselbe wie davor). false = nichts da → Ersatz-Sound
export function playLine(spec, vol = 1, withDefault = false) { // v2.39 withDefault: der normale Ton losen mit (Alp: „Nico, ich und der Sound von vorher“)
  const ac = ctxFn();
  if (!ac || !voicesOn()) return false;
  const level = levelFn();
  const [body, seed = '*'] = spec.split('#');
  let parts = body.split('+');
  if (parts.length === 1 && GROUPS[parts[0]]) { // Satz auslosen (nur unter denen, die jemand aufgenommen hat)
    const opts = GROUPS[parts[0]].filter((l) => clips[l]?.length);
    if (!opts.length) return false;
    parts = [opts[hash(`${seed}|satz`) % opts.length]];
  }
  const picked = []; const caps = [];
  let avoid = lastSpk;
  for (let i = 0; i < parts.length; i++) {
    const all = clips[parts[i]] || [];
    // v2.38.1: nur unter den schon geladenen auslosen – sonst kam beim ersten Mal noch der alte Sound (Alp: „beim Esel kommt manchmal der alte“)
    all.forEach((c) => { if (!(key(c.uid, parts[i], c.ver, c.take) in bufs)) loadClip(c.uid, parts[i], c.ver, c.take); });
    const have = [...new Set(all.map((c) => c.uid))].filter((u) => clipBuffer(u, parts[i])); // erst die Person losen (jeder gleich oft), dann ihre Aufnahme
    if (withDefault && have.length && parts.length === 1) have.push(DEF); // der bisherige Ton ist einer von vielen Sprechern
    const uid = pickSpeaker(have, seed.includes('~') || seed === '*' ? seed : `${seed}.${i}`, withDefault ? [...speakers, DEF] : speakers, avoid);
    if (uid === DEF) { lastSpk = DEF; return false; }
    const tk = uid ? loadedTakes(uid, parts[i]) : [];
    const buf = tk.length ? tk[seed === '*' || seed.includes('~') ? Math.floor(Math.random() * tk.length) : hash(`${seed}.${i}|take`) % tk.length] : null;
    if (!buf) return false;
    picked.push(buf); caps.push(lineInfo(parts[i])[1]);
    avoid = uid;
  }
  lastSpk = avoid;
  if (!level) return true;
  try {
    let t = ac.currentTime + 0.02;
    const total = picked.reduce((a, b) => a + b.duration, 0);
    window.dispatchEvent(new CustomEvent('kh-duck', { detail: total + 0.3 })); // Musik kurz leiser
    picked.forEach((b, i) => {
      const src = ac.createBufferSource(); src.buffer = b;
      const g = ac.createGain(); const gv = Math.min(1.6, level) * 1.25 * vol; g.gain.value = gv;
      src.connect(g).connect(ac.destination);
      const d = Math.min(b.duration, caps[i]); // nie länger als vorgesehen (alle klingen gleich lang)
      src.start(t);
      if (d < b.duration) { g.gain.setValueAtTime(gv, t + d - 0.15); g.gain.linearRampToValueAtTime(0.0001, t + d); src.stop(t + d + 0.02); }
      t += Math.max(0.15, d - 0.04);
    });
    return true;
  } catch { return false; }
}

// nur für Screenshots (?modal=studio): ein paar Aufnahmen vortäuschen
export function demoVoices(meId) {
  const fake = { [meId]: 'Alp', nico: 'Nico', ben: 'Bennetto' };
  Object.assign(names, fake);
  LINES.slice(0, 63).forEach((l) => putClip(meId, l, 1, null));
  LINES.slice(0, 110).forEach((l) => putClip('nico', l, 1, null));
  LINES.slice(5, 47).forEach((l) => putClip('ben', l, 1, null));
  putClip(meId, 't_schwein', 1, null, 1); putClip(meId, 't_schwein', 1, null, 2); // v2.42 zwei Varianten
}
