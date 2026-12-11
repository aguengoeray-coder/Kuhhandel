// v2.33 Hintergrundmusik wie bei Balatro: ruhiger Loop im normalen Spiel,
// bei spannenden Momenten (teure Versteigerung, Kuhhandel, Spezialkarte, Einspruch) wird zum Beat-Loop übergeblendet.
// Alle Loops von freesound.org, Lizenz CC0. Pro Partie wird je ein ruhiger und ein Beat-Loop ausgelost.
// Quellen (Freesound-ID): ruhig-1 699241, ruhig-2 625532, ruhig-3 509925, beat-1 704532, beat-2 628765, beat-3 443865.
import { audio } from './sounds.js';

export const CALM = ['music/ruhig-1.mp3', 'music/ruhig-2.mp3', 'music/ruhig-3.mp3'];
export const BEAT = ['music/beat-1.mp3', 'music/beat-2.mp3', 'music/beat-3.mp3'];
const FADE = 1.6; // Sekunden Überblenden
const BASE = 0.26; // Musik leiser als die Geräusche (v2.34.4: etwas leiser, Tierlaute klar darüber)

let level = 0; // 0 = aus
let pair = null; // { key, calm, beat }
let want = null; // 'calm' | 'beat' | null
const bufs = {}; // url → AudioBuffer (nur die zwei der laufenden Partie)
const loading = {};
const voices = {}; // 'calm'|'beat' → { src, gain }
let master = null;

export function setMusicLevel(v) {
  level = v;
  const ac = audio();
  if (master && ac) master.gain.setTargetAtTime(BASE * level, ac.currentTime, 0.2);
  if (!level) stopAll();
  else sync();
}

// Wird bei jedem Neuzeichnen des Tisches aufgerufen. key = Partie (fürs Auslosen), intense = spannender Moment.
export function musicUpdate(key, intense) {
  if (!key) { want = null; stopAll(); return; }
  if (!pair || pair.key !== key) {
    stopAll();
    let h = 0; for (const c of String(key)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    pair = { key, calm: CALM[h % CALM.length], beat: BEAT[(h >>> 3) % BEAT.length] };
    for (const u of Object.keys(bufs)) if (u !== pair.calm && u !== pair.beat) delete bufs[u]; // Speicher frei machen
  }
  want = intense ? 'beat' : 'calm';
  sync();
}

function load(url) {
  const ac = audio();
  if (!ac || loading[url]) return;
  loading[url] = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
    .then((b) => new Promise((ok, no) => ac.decodeAudioData(b, ok, no)))
    .then((buf) => { bufs[url] = buf; delete loading[url]; sync(); })
    .catch(() => { delete loading[url]; });
}

// Stille am Anfang/Ende des MP3 (Encoder-Polster) überspringen, damit der Loop ohne Lücke läuft
function loopRange(buf) {
  const d = buf.getChannelData(0); const th = 0.0015; const n = d.length;
  let a = 0; while (a < n && Math.abs(d[a]) < th) a++;
  let b = n - 1; while (b > a && Math.abs(d[b]) < th) b--;
  return [a / buf.sampleRate, (b + 1) / buf.sampleRate];
}

function sync() {
  const ac = audio();
  if (!ac || !level || !pair || !want) return;
  if (ac.state === 'suspended') return; // erst nach der ersten Berührung
  if (!master) { master = ac.createGain(); master.gain.value = BASE * level; master.connect(ac.destination); }
  for (const part of ['calm', 'beat']) {
    const url = pair[part];
    if (!bufs[url]) { load(url); continue; }
    let v = voices[part];
    if (!v || v.url !== url) {
      if (v) stopVoice(part);
      const src = ac.createBufferSource(); src.buffer = bufs[url]; src.loop = true;
      const [ls, le] = loopRange(src.buffer); src.loopStart = ls; src.loopEnd = le;
      const gain = ac.createGain(); gain.gain.value = 0.0001;
      src.connect(gain).connect(master); src.start(0, ls);
      v = voices[part] = { src, gain, url, on: false };
    }
    const on = part === want;
    if (on !== v.on) { v.on = on; v.gain.gain.setTargetAtTime(on ? 1 : 0.0001, ac.currentTime, FADE / 4); }
  }
}

function stopVoice(part) {
  const v = voices[part]; if (!v) return;
  const ac = audio();
  try { v.gain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.25); v.src.stop(ac.currentTime + 1.2); } catch { /* egal */ }
  delete voices[part];
}
function stopAll() { stopVoice('calm'); stopVoice('beat'); }

// v2.34.4 Tierlaut: Musik kurz auf 40 % ducken
window.addEventListener('kh-duck', (e) => {
  const ac = audio(); if (!master || !ac || !level) return;
  const t = ac.currentTime; const d = Math.min(3, Number(e.detail) || 1.5);
  master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(BASE * level * 0.4, t + 0.08);
  master.gain.setValueAtTime(BASE * level * 0.4, t + d); master.gain.linearRampToValueAtTime(BASE * level, t + d + 0.6);
});
// Bildschirm aus / App im Hintergrund: Musik pausieren
document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); else sync(); });
document.addEventListener('pointerdown', () => setTimeout(sync, 50), { passive: true });
