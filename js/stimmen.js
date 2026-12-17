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
    ['t_schaf', 'Schaf: Mäh'], ['t_ziege', 'Ziege: Meck'], ['t_gans', 'Gans: Schnattern'], ['t_hahn', 'Hahn: Kikeriki'], ['t_ratte', 'Ratte: Quieken']]],
  ['Countdown', '🚀', [['c9', 'Neun'], ['c8', 'Acht'], ['c7', 'Sieben'], ['c6', 'Sechs'], ['c5', 'Fünf'], ['c4', 'Vier'], ['c3', 'Drei'], ['c2', 'Zwei'], ['c1', 'Eins']]],
  ['Versteigerung', '🔨', [['passen', 'Passt schon!'], ['passen2', 'Ich bin raus!'], ['ueberboten', 'Überboten!'], ['verkauft', 'Verkauft!'], ['weg', 'Und weg!'], ['warte', 'Warte, warte, warte!']]],
  ['Ereignisse', '⚡', [['kuhhandel', 'Kuhhandel!'], ['gegen', '… gegen …'], ['gepfaendet', '… wird gepfändet!'], ['ratte', 'Iiih, eine Ratte!'], ['rattenimm', 'Ich nehm die Ratte!'], ['rattenkoenig', 'Rattenkönig!'], ['einspruch', 'Einspruch!'], ['pfaendung', 'Pfändung!'], ['duell', 'Duell!'], ['quartett', 'Quartett!'], ['batzen', 'Zeig Batzen!']]],
  ['Spielende', '🏆', [['meinsieg', 'Dein Siegerspruch'], ['jubel', 'Gewonnen!'], ['loser', 'Loser!'], ['lachen', 'Auslachen']]],
  ['Kampfschreie', '⚔️', [['schrei1', 'Kurzer Ruf'], ['schrei2', 'Wut-Schrei'], ['schrei3', 'Kampfschrei'], ['schrei4', 'Urschrei']]],
  // v2.47 (Alp): jedes Geräusch des Spiels selbst einsprechen/nachmachen – bis 3 Aufnahmen, im Spiel gemischt mit dem Original
  ['Spiel-Sounds', '🔊', [['fx_kaching', 'Kaching (Geld bekommen)'], ['fx_trade', 'Kuhhandel-Wisch'], ['fx_gewonnen', 'Kuhhandel/Duell gewonnen'], ['fx_verloren', 'Kuhhandel/Duell verloren'], ['fx_quartet', 'Quartett-Jingle'], ['fx_fanfare', 'Fanfare'], ['fx_sieg', 'Du hast gewonnen'], ['fx_letzter', 'Loser!'], ['fx_last', 'Letzte Karten'], ['fx_news', 'Börsen-News'], ['fx_intro', 'VS-Auftritt'], ['fx_wow', 'Wow'], ['fx_tick', 'Ticken (Uhr)'], ['fx_warte', 'Warte-Ansage'], ['fx_warte_ping', 'Warte-Ping'], ['fx_buzz', 'Abgelehnt / Buzzer'], ['fx_pfaendung', 'Pfändung'], ['fx_pfaend_alarm', 'Dein Tier wird gepfändet'], ['fx_einspruch', 'Einspruch'], ['fx_ratte_piep', 'Du hast die Ratte'], ['fx_quiek', 'Ratten-Quieken'], ['fx_rps', 'Schnick-Schnack-Schnuck'], ['fx_nudge', 'Anstupsen'], ['fx_kiste', 'Kuh-Kiste'], ['fx_selten', 'Seltener Fund'], ['fx_schmiede_ok', 'Schmiede klappt'], ['fx_schmiede_fail', 'Schmiede schiefgegangen'], ['fx_amboss', 'Amboss']]],
  ['Spaß-Sounds', '🎉', [['fx_react', 'Reaktion'], ['fx_haha', 'Lachen'], ['fx_heart', 'Kuss / Herz'], ['fx_ehrlich', 'Ehrlich'], ['fx_boo', 'Buh'], ['fx_puff', 'Puff'], ['fx_lighter', 'Feuerzeug'], ['fx_crumple', 'Knüllen'], ['fx_papierball', 'Papierball'], ['fx_torte', 'Torte'], ['fx_glitz', 'Glitzer']]],
  ['Attacken-Sounds', '💥', [['fx_thud', 'Treffer'], ['fx_zap', 'Blitz'], ['fx_blitz_laden', 'Blitz laden'], ['fx_blitz_treffer', 'Blitz-Treffer'], ['fx_freeze', 'Eis'], ['fx_eis_zauber', 'Eis-Zauber'], ['fx_eis_knacken', 'Eis knackt'], ['fx_fire', 'Feuer'], ['fx_feuer_fauchen', 'Feuer fauchen'], ['fx_w_blau', 'Blaues Feuer'], ['fx_puke', 'Seuche / Würgen'], ['fx_gift_schleim', 'Gift-Schleim'], ['fx_gift_knall', 'Gift-Knall'], ['fx_laser', 'Laser'], ['fx_laser_summen', 'Laser summt'], ['fx_thunder', 'Explosion'], ['fx_atombombe', 'Atombombe'], ['fx_w_beben', 'Beben'], ['fx_w_nova', 'Supernova lädt'], ['fx_w_lade', 'Spezial laden'], ['fx_w_wusch', 'Ausholen (Wusch)'], ['fx_schritte_nah', 'Hinlaufen'], ['fx_sob', 'K.o.']]],
];
// v2.38 (Alp): je Satz ein Hinweis, wo er kommt und wie lang er sein soll – damit alle ungefähr gleich klingen.
// [Ziel in Sekunden, höchstens (länger wird ausgeblendet), wo im Spiel]
const GROUP_INFO = {
  'Gebote 10–500': [1, 1.5, 'Wenn jemand bietet – laut und deutlich, wie ein Auktionator'],
  'Gebote 510–1000': [1.2, 1.8, 'Wenn jemand bietet – je höher, desto aufgeregter'],
  Tierlaute: [1.2, 1.8, 'Wenn das Tier aufgedeckt wird (statt des echten Tierlauts). Ruhig albern!'],
  Countdown: [0.6, 0.9, 'Raketen-Countdown bei der Spezialkarte (eine Zahl pro Sekunde!) – kurz und knackig'],
  'Spiel-Sounds': [1, 2.5, 'Ersetzt dieses Geräusch im Spiel – kommt zufällig abwechselnd mit dem Original. Kurz halten!'],
  'Spaß-Sounds': [1, 2.5, 'Geräusch bei Reaktionen und Spaß-Szenen – kommt abwechselnd mit dem Original'],
  'Attacken-Sounds': [1, 2.5, 'Geräusch bei Angriffen – kommt abwechselnd mit dem Original. Ruhig übertreiben!'],
};
const LINE_INFO = {
  passen: [1, 1.5, 'Wenn jemand bei der Versteigerung passt'], passen2: [1, 1.5, 'Wenn jemand passt (abwechselnd mit „Passt schon!“)'],
  ueberboten: [0.9, 1.3, 'Hört nur, wer gerade überboten wurde'],
  verkauft: [1, 1.5, 'Nach dem Hammer, wenn ein Tier verkauft ist'], weg: [1, 1.5, 'Nach dem Hammer (abwechselnd mit „Verkauft!“)'],
  warte: [1.5, 2.2, 'Wenn jemand „Warte, warte, warte!“ drückt'],
  kuhhandel: [1, 1.5, 'Wenn jemand einen Kuhhandel startet'], ratte: [1.3, 2, 'Wenn eine Ratte aufgedeckt wird – angeekelt!'],
  rattenimm: [1, 1.5, 'Wenn jemand in der Rattenrunde die Ratte nimmt'], rattenkoenig: [1.2, 1.8, 'Wenn jemand alle Ratten hat – zur Rattenkönig-Show'],
  einspruch: [1, 1.5, 'Wenn jemand Einspruch gegen eine Pfändung einlegt'], pfaendung: [1, 1.5, 'Wenn jemand pfändet'],
  duell: [0.8, 1.2, 'Wenn ein Duell startet'],
  gegen: [0.5, 0.9, 'Zwischen zwei Namen: „Alp … gegen … Nico!“ (Kuhhandel, Duell)'], gepfaendet: [1, 1.4, 'Nach dem Namen: „Nico … wird gepfändet!“'],
  meinsieg: [2, 3, 'Dein persönlicher Jubel – kommt NUR, wenn du gewinnst (wie ein Einlaufsong)'], quartett: [1, 1.5, 'Wenn jemand ein Quartett voll hat'], batzen: [1, 1.5, 'Wenn jemand „Zeig Batzen!“ drückt'],
  jubel: [1.3, 2, 'Spielende – hört der Sieger'], loser: [1, 1.5, 'Spielende – hört der Letzte'], lachen: [1.5, 2.2, 'Spielende – alle lachen den Letzten aus (Hahaha!)'],
  schrei1: [0.6, 1, 'Flächen-Angriff Stufe 0–2: kurzer Ruf („Ha!“)'], schrei2: [1.2, 1.6, 'Flächen-Angriff Stufe 3–5: Wut-Schrei'],
  schrei3: [1.8, 2.3, 'Flächen-Angriff Stufe 6–8: lauter Kampfschrei'], schrei4: [2.5, 3, 'Flächen-Angriff Stufe 9–10: riesiger Urschrei, alles raus'],
};
// v2.41 (Alp): Sprüche aus dem 💬-Fenster mit euren Stimmen – Satz-Name aus dem Text („s_“ + Kurzschlüssel)
export const sayLine = (text) => `s_${hash(String(text)).toString(36)}`;
let sayList = []; // [[satz, text]] – Standard-Sprüche + eigene/gekaufte (setzt app.js)
export function setSayings(texts) { sayList = [...new Set(texts)].map((t) => [sayLine(t), t]); }
export const sayings = () => sayList;
// v2.43 (Alp): Namen einsprechen – „p_“ + Kurzschlüssel der Person
export const nameLine = (uid) => `p_${hash(String(uid)).toString(36)}`;
let people = []; // [[satz, Name]] – alle, die schon mitgespielt haben (setzt app.js)
export function setPeople(list) { people = (list || []).map(([uid, n]) => [nameLine(uid), n]); }
export const peopleLines = () => people;
export function lineInfo(id) {
  if (id.startsWith('p_')) { const n = people.find(([x]) => x === id)?.[1]; return [0.8, 1.2, `Der Name „${n || '?'}“ – für Ansagen wie „${n || 'Nico'} … gegen … Alp!“`]; }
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
export const maxTakes = () => 3; // v2.47.1 (Alp): bei allen Sätzen und Geräuschen bis zu 3 Aufnahmen – auch Zahlen und Countdown
export const clipPath = (uid, line, take = 1) => `${uid}/${line}${take > 1 ? `_t${take}` : ''}.wav`;
let clips = {}; // Satz → [{ uid, ver, take }] (nach uid, dann Nummer sortiert)
let speakers = []; // alle, die irgendwas aufgenommen haben
const bufs = {}; // 'uid/satz_tN.wav?v' → AudioBuffer | null
const loads = {};
let sbRef = null;
let lastSpk = null; // wer zuletzt gesprochen hat
let votes = {}; // v2.43 'owner|satz|nr' → { sum, by: { voter: ±1 } }
export const voteOf = (owner, line, take, voter) => votes[`${owner}|${line}|${take}`]?.by?.[voter] || 0;
export const voteSum = (owner, line, take) => votes[`${owner}|${line}|${take}`]?.sum || 0;
export function setVote(owner, line, take, voter, vote) {
  const k = `${owner}|${line}|${take}`; const e = votes[k] || (votes[k] = { sum: 0, by: {} });
  e.sum += vote - (e.by[voter] || 0); if (vote) e.by[voter] = vote; else delete e.by[voter];
}
const disliked = (uid, line, c) => voteSum(uid, line, c.take) < 0; // mehr 👎 als 👍
let table = []; // v2.43: wer gerade mitspielt – deren Stimmen zuerst
export function setTable(ids) { table = (ids || []).filter(Boolean); }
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
    const vq = await sbRef.from('voice_votes').select('voter, owner, line, take, vote').then((x) => x, () => ({ data: null })); // v2.43 Bewertungen (fehlt die Tabelle noch → egal)
    const vv = {}; for (const r of vq?.data || []) { const k = `${r.owner}|${r.line}|${r.take}`; const e = vv[k] || (vv[k] = { sum: 0, by: {} }); e.sum += r.vote; e.by[r.voter] = r.vote; }
    votes = vv;
  } catch { /* offline: dann eben ohne Stimmen */ }
}

let ctxFn = () => null;
let levelFn = () => 1;
export function bindAudio(getCtx, getLevel) { ctxFn = getCtx; levelFn = getLevel; }
const key = (uid, line, ver, take = 1) => `${clipPath(uid, line, take)}?v=${ver}`;

// v2.43 (Alp: „das Spiel darf durch die Sounds nicht beeinträchtigt werden“):
// - Aufnahmen bleiben als kleine 16-Bit-Daten im Speicher (eigener WAV-Leser) und werden erst beim Abspielen zu Ton –
//   decodeAudioData hätte jede Aufnahme auf 48 kHz aufgeblasen (bis zu 3× mehr Speicher)
// - Laden über eine Warteschlange: höchstens 2 gleichzeitig, wichtige Sätze zuerst, große Zahlen erst bei Bedarf
// - einmal geladen, liegt jede Aufnahme im Handy-Speicher (Cache) – Supabase wird pro Gerät nur einmal gefragt
export function parseWav(ab) {
  try {
    const v = new DataView(ab); if (v.getUint32(0) !== 0x52494646 || v.getUint32(8) !== 0x57415645) return null; // RIFF … WAVE
    let p = 12, rate = 0, fmt = 0, ch = 0, bits = 0;
    while (p + 8 <= v.byteLength) {
      const id = v.getUint32(p), size = v.getUint32(p + 4, true); const b = p + 8;
      if (id === 0x666d7420) { fmt = v.getUint16(b, true); ch = v.getUint16(b + 2, true); rate = v.getUint32(b + 4, true); bits = v.getUint16(b + 14, true); }
      if (id === 0x64617461) { if (fmt !== 1 || ch !== 1 || bits !== 16 || !rate) return null; const n = Math.floor(Math.min(size, v.byteLength - b) / 2); return { rate, pcm: new Int16Array(ab.slice(b, b + n * 2)) }; }
      p = b + size + (size & 1);
    }
  } catch { /* kaputt */ }
  return null;
}
function asBuffer(e) {
  if (!e) return null;
  if (!e.pcm) return e; // schon ein AudioBuffer (frisch im Studio aufgenommen)
  // v2.47.2 (Alp: „alte Aufnahmen sind nicht zu hören“): Safari auf dem iPhone baut keine Ton-Puffer unter 22,05 kHz –
  // unsere Aufnahmen haben 16 kHz. Dann vorher hochrechnen (×2 = 32 kHz, weich verbunden), sonst blieb es still.
  const k = e.rate < 22050 ? Math.ceil(22050 / e.rate) : 1;
  try {
    const n = e.pcm.length, len = n * k;
    const b = new AudioBuffer({ length: len, sampleRate: e.rate * k, numberOfChannels: 1 });
    const d = b.getChannelData(0);
    if (k === 1) for (let i = 0; i < n; i++) d[i] = e.pcm[i] / 32768;
    else for (let i = 0; i < len; i++) { const x = i / k, a = Math.floor(x), f = x - a; const p0 = e.pcm[a], p1 = a + 1 < n ? e.pcm[a + 1] : p0; d[i] = (p0 + (p1 - p0) * f) / 32768; }
    return b;
  } catch { return null; }
}
const queue = []; let running = 0; const MAX_LOADS = 2; const inflight = {};
function enqueue(uid, line, ver, take, front = false) {
  const k = key(uid, line, ver, take);
  if (k in bufs || loads[k] || !sbRef) return;
  loads[k] = true;
  const job = { k, uid, line, take };
  if (front) queue.unshift(job); else queue.push(job);
  pump();
}
function pump() {
  while (running < MAX_LOADS && queue.length) {
    const job = queue.shift(); running++;
    inflight[job.k] = loadJob(job).catch(() => { bufs[job.k] = null; }).finally(() => { running--; delete inflight[job.k]; setTimeout(pump, 40); }); // kleine Pause: Spiel hat Vorrang
  }
}
async function loadJob({ k, uid, line, take }) {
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
  const w = parseWav(ab);
  if (w) { bufs[k] = w; return; }
  const ac = ctxFn(); if (!ac) throw new Error('kein Ton');
  bufs[k] = await new Promise((ok, no) => ac.decodeAudioData(ab, ok, no)); // Notfall: anderes Format
}
const loadClip = (uid, line, ver, take = 1, front = false) => enqueue(uid, line, ver, take, front);
// wichtig zuerst: Sprüche, Ereignisse, Tiere, Countdown, Schreie; dann Gebote bis 300; größere Zahlen erst, wenn sie gebraucht werden
const prio = (line) => (/^n\d/.test(line) ? (Number(line.slice(1)) <= 300 ? 1 : 9) : 0);
let preloadAt = 0;
export function preloadClips() {
  if (!voicesOn() || !ctxFn() || Date.now() - preloadAt < 3000) return;
  preloadAt = Date.now();
  const all = []; for (const line in clips) { const pr = prio(line); if (pr < 9) for (const c of clips[line]) all.push([pr, line, c]); }
  all.sort((a, b) => a[0] - b[0]).forEach(([, line, c]) => loadClip(c.uid, line, c.ver, c.take));
}
// v2.45.1 (Alp: „eigene Sounds anhören geht nicht“): im Studio sofort laden, statt auf die Warteschlange zu warten
export async function fetchClip(uid, line, take = null) {
  const c = takesOf(uid, line).find((x) => take == null || x.take === take); if (!c) return null;
  const k = key(uid, line, c.ver, c.take);
  if (!bufs[k] && sbRef) {
    if (inflight[k]) await inflight[k];
    else {
      const qi = queue.findIndex((j) => j.k === k); if (qi >= 0) queue.splice(qi, 1);
      delete bufs[k]; loads[k] = true;
      inflight[k] = loadJob({ k, uid, line, take: c.take }).catch(() => { bufs[k] = null; }).finally(() => { delete inflight[k]; });
      await inflight[k];
    }
  }
  return asBuffer(bufs[k]);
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
export const hasClip = (line, uid) => takesOf(uid, line).some((c) => has(uid, line, c)); // schon geladen?
export const takesOf = (uid, line) => (clips[line] || []).filter((c) => c.uid === uid);
const has = (uid, line, c) => !!bufs[key(uid, line, c.ver, c.take)];
// Ton einer Aufnahme; ohne Nummer die erste geladene dieser Person
export function clipBuffer(uid, line, take = null) {
  for (const c of takesOf(uid, line).filter((x) => take == null || x.take === take)) { const e = bufs[key(uid, line, c.ver, c.take)]; if (e) return asBuffer(e); }
  return null;
}
// geladene Aufnahmen; abgelehnte (mehr 👎 als 👍) nur, wenn es sonst keine gibt – und dann nur jedes 4. Mal (seltener, nicht weg)
const loadedTakes = (uid, line, seed = '') => {
  const all = takesOf(uid, line).filter((c) => has(uid, line, c));
  const good = all.filter((c) => !disliked(uid, line, c));
  if (good.length && good.length < all.length && hash(`${seed}|bad`) % 4) return good;
  return all;
};

// Ansage-Text für sounds.js: 'v:n100+n30#Samen|Ersatz'
export const vline = (lines, seed, fallback = '', vol = 1) => `v:${Array.isArray(lines) ? lines.join('+') : lines}#${String(seed).replace(/[#|@+]/g, '')}${vol !== 1 ? `@${vol.toFixed(2)}` : ''}|${fallback}`;

// Ansage abspielen: Teile nacheinander, jeder Teil eigener Sprecher (möglichst nicht derselbe wie davor). false = nichts da → Ersatz-Sound
// v2.47: Geräusch „kind“ – hat jemand es eingesprochen (fx_kind), wird zwischen Aufnahmen und Original gelost
// v2.48.1 (Alp): bei diesen häufigen Klick-Geräuschen nervt eine Stimme – immer nur das Original
const FX_OFF = new Set(['aufdecken', 'flipcard', 'bid', 'outbid', 'coins', 'bell', 'gavel', 'sold', 'passen', 'money_draw', 'step']); // v2.49.1: Hammer/Verkauft/Passen gibt es als Ansage, Geld ziehen/Schritte zu häufig
export function playFx(kind, vol = 1) { const l = `fx_${kind}`; return !FX_OFF.has(kind) && clips[l]?.length ? playLine(`${l}#*`, vol, true) : false; }
export function playLine(spec, vol = 1, withDefault = false) { // v2.39 withDefault: der normale Ton losen mit (Alp: „Nico, ich und der Sound von vorher“)
  const ac = ctxFn();
  if (!ac || !voicesOn()) return false;
  const level = levelFn();
  const [body, seed = '*'] = spec.split('#');
  let parts = body.split('+');
  const only = seed.startsWith('=') ? seed.slice(1) : null; // v2.43 Siegerspruch: nur diese Person
  if (parts.length === 1 && GROUPS[parts[0]]) { // Satz auslosen (nur unter denen, die jemand aufgenommen hat)
    const opts = GROUPS[parts[0]].filter((l) => clips[l]?.length);
    if (!opts.length) return false;
    parts = [opts[hash(`${seed}|satz`) % opts.length]];
  }
  const picked = []; const caps = []; const who = [];
  let avoid = lastSpk;
  for (let i = 0; i < parts.length; i++) {
    const all = clips[parts[i]] || [];
    // v2.38.1: nur unter den schon geladenen auslosen – sonst kam beim ersten Mal noch der alte Sound (Alp: „beim Esel kommt manchmal der alte“)
    all.forEach((c) => loadClip(c.uid, parts[i], c.ver, c.take, true)); // fehlt noch → sofort vorne in die Warteschlange
    if (/^n\d/.test(parts[i])) { const n = Number(parts[i].slice(1)); for (let k = n + 10; k <= Math.min(1000, n + 150); k += 10) for (const c of clips[`n${k}`] || []) loadClip(c.uid, `n${k}`, c.ver, c.take); } // die nächsten Gebote schon mal holen
    let have = [...new Set(all.map((c) => c.uid))].filter((u) => takesOf(u, parts[i]).some((c) => has(u, parts[i], c))); // erst die Person losen (jeder gleich oft), dann ihre Aufnahme
    if (only) have = have.filter((u) => u === only);
    { const ok = have.filter((u) => takesOf(u, parts[i]).some((c) => has(u, parts[i], c) && !disliked(u, parts[i], c))); if (ok.length && ok.length < have.length && hash(`${seed}.${i}|badp`) % 4) have = ok; } // v2.43 nur Abgelehntes von jemandem → seltener
    const atTable = have.filter((u) => table.includes(u)); if (atTable.length) have = atTable; // v2.43 (Alp): Stimmen der Mitspieler zuerst
    if (withDefault && have.length && parts.length === 1) have.push(DEF); // der bisherige Ton ist einer von vielen Sprechern
    const uid = pickSpeaker(have, seed.includes('~') || seed === '*' ? seed : `${seed}.${i}`, withDefault ? [...speakers, DEF] : speakers, avoid);
    if (uid === DEF) { lastSpk = DEF; return false; }
    const tk = uid ? loadedTakes(uid, parts[i], `${seed}.${i}`) : [];
    const pick = tk.length ? tk[seed === '*' || seed.includes('~') ? Math.floor(Math.random() * tk.length) : hash(`${seed}.${i}|take`) % tk.length] : null;
    const buf = pick ? asBuffer(bufs[key(uid, parts[i], pick.ver, pick.take)]) : null;
    if (!buf) return false;
    picked.push(buf); caps.push(lineInfo(parts[i])[1]); who.push(uid);
    avoid = uid;
  }
  lastSpk = avoid;
  if (!level) return true;
  // v2.50 (Alp): Stimmen haben Vorrang – nur eine Stimme gleichzeitig. Spiel-Ansagen kommen sofort (blenden andere aus),
  // Sprüche warten höchstens 0,8 s, sonst entfallen sie. Tierlaute und eingesprochene Geräusche laufen wie bisher.
  const prio = voicePrio(parts);
  if (prio && prioOn()) {
    const now = ac.currentTime; const busy = cur && cur.endAt > now + 0.05;
    if (busy && prio === 'spruch') {
      const wait = cur.endAt - now;
      if (wait > VOICE_WAIT) return true; // entfällt
      setTimeout(() => { const n2 = ac.currentTime; if (cur && cur.endAt > n2 + 0.05) return; startVoice(ac, picked, caps, who, vol, levelFn(), prio); }, Math.ceil(wait * 1000) + 20);
      return true;
    }
    if (busy) fadeCur(ac); // Ansage hat Vorfahrt
  }
  return startVoice(ac, picked, caps, who, vol, level, prio);
}
// v2.50 Vorfahrt der Stimmen
const VOICE_WAIT = 0.8;
let cur = null; // { nodes: [{ src, g }], endAt, prio }
export const voicePrio = (parts) => (parts.some((p) => /^(t_|fx_)/.test(p)) ? null : parts.every((p) => p.startsWith('s_')) ? 'spruch' : 'ansage');
const prioOn = () => { try { return localStorage.getItem('kh_snd_prio') !== 'off'; } catch { return true; } };
export const voicePrioOn = prioOn;
// v2.50.1: spricht gerade eine Ansage oder ein Spruch? (fürs Ducken der anderen Sounds; Schalter „Stimmen haben Vorrang“ gilt mit)
export function voiceSpeaking() { const ac = ctxFn?.(); return !!(cur && ac && prioOn() && cur.endAt > ac.currentTime + 0.05); }
export function setVoicePrio(on) { try { if (on) localStorage.removeItem('kh_snd_prio'); else localStorage.setItem('kh_snd_prio', 'off'); } catch { /* egal */ } }
function fadeCur(ac) {
  if (!cur) return; const t = ac.currentTime;
  for (const { src, g } of cur.nodes) { try { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0.0001, t + 0.15); src.stop(t + 0.17); } catch { /* schon vorbei */ } }
  cur = null;
}
function startVoice(ac, picked, caps, who, vol, level, prio) {
  if (!level) return true;
  try {
    let t = ac.currentTime + 0.02;
    const total = picked.reduce((a, b) => a + b.duration, 0);
    const nodes = [];
    window.dispatchEvent(new CustomEvent('kh-duck', { detail: total + 0.3 })); // Musik kurz leiser
    window.dispatchEvent(new CustomEvent('kh-voice', { detail: { names: [...new Set(who.map((u) => names[u] || ''))].filter(Boolean), ms: Math.round(total * 1000) + 600 } })); // v2.43 Namensschild „🎙️ Nico“
    picked.forEach((b, i) => {
      const src = ac.createBufferSource(); src.buffer = b;
      const g = ac.createGain(); const gv = Math.min(1.6, level) * 1.25 * vol; g.gain.value = gv;
      src.connect(g).connect(ac.destination);
      const d = Math.min(b.duration, caps[i]); // nie länger als vorgesehen (alle klingen gleich lang)
      src.start(t);
      if (d < b.duration) { g.gain.setValueAtTime(gv, t + d - 0.15); g.gain.linearRampToValueAtTime(0.0001, t + d); src.stop(t + d + 0.02); }
      t += Math.max(0.15, d - 0.04);
      nodes.push({ src, g });
    });
    if (prio) cur = { nodes, endAt: t, prio };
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
