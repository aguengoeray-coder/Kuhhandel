// v2.38 Sprach-Studio: jeder nimmt seine Sätze selbst auf (Einstellungen → 🎙️ Sprach-Studio).
// Aufnahme im Browser (Mikrofon), danach automatisch: Stille vorn/hinten weg, gleiche Lautstärke, 22 kHz mono WAV (~40 KB je Satz).
// Gespeichert in Supabase („stimmen/<uid>/<satz>.wav“ + Zeile in voice_clips). Im Spiel mischt js/stimmen.js die Sprecher.
import { LINE_GROUPS, LINES, lineInfo, sayings, peopleLines, speakerName, clipList, refreshVoices, putClip, dropClip, clipBuffer, voicesOn, setVoicesOn, maxTakes, takesOf, clipPath, voteOf, voteSum, setVote, fetchClip } from './stimmen.js';
import { audio, setMicMode, playOriginal } from './sounds.js';

const RATE = 16000; // v2.43: 16 kHz reicht für Stimmen völlig – Dateien ~30 % kleiner
const recMax = (line) => (lineInfo(line)[1] + 1.2) * 1000; // Aufnahme stoppt kurz nach der Höchstlänge (Stille vorn wird ja abgeschnitten)
const sec = (x) => `${(Math.round(x * 10) / 10).toString().replace('.', ',')} s`;
const st = { rec: null, take: null, busy: null, err: '', open: null, target: 1 }; // target = welche Aufnahme (1–3) gerade entsteht
let deps = { sb: () => null, me: () => null, render: () => {}, ctx: () => null };
export function initStudio(d) { deps = { ...deps, ...d }; }
export function studioDemo(open, take) { st.open = open || null; if (take) st.take = { line: open, buf: null, wav: null }; } // Screenshots
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let stream = null, recorder = null, chunks = [], stopTimer = 0, recStart = 0;
export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
export function closeStudio() { // Mikrofon freigeben, sobald das Fenster zu ist
  st.flow = null;
  try { recorder?.state === 'recording' && recorder.stop(); } catch { /* egal */ }
  stream?.getTracks().forEach((t) => t.stop()); stream = null; recorder = null;
  setMicMode(false); // v2.45.2 nach dem Mikrofon wieder „mischen statt unterbrechen“
  st.rec = null; st.take = null; st.busy = null;
}
const ac = () => deps.ctx() || audio();
// v2.47.1 (Alp: „gespeicherte Aufnahmen kann man sich nicht anhören“): nach jeder Aufnahme das Mikrofon freigeben – solange es an ist,
// spielt das iPhone leise über die Hörmuschel statt über den Lautsprecher; jede neue Aufnahme holt es frisch
function releaseMic() { stream?.getTracks().forEach((t) => t.stop()); stream = null; setMicMode(false); }
// Ton im Moment des Tippens aufwecken (nach einem Warten auf das Netz erlaubt iOS das nicht mehr)
function wake() { const c = ac(); try { if (c && c.state !== 'running') c.resume().catch(() => {}); } catch { /* egal */ } }

async function startRec(line) {
  st.err = ''; st.take = null;
  setMicMode(true); // v2.46: sonst nimmt das iPhone im „ambient“-Modus nichts auf
  try {
    // v2.47.1 (Alp: „bei den höheren Geboten kann ich nicht mehr aufnehmen“): ein vom iPhone beendetes Mikrofon nicht wiederverwenden
    if (!stream || !stream.getAudioTracks().some((t) => t.readyState === 'live')) stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch { st.err = 'Kein Mikrofon-Zugriff. Erlaube das Mikrofon in den Handy-Einstellungen (Safari → Mikrofon).'; return deps.render(); }
  chunks = [];
  try { recorder = new MediaRecorder(stream); } catch { st.err = 'Aufnehmen geht in diesem Browser nicht.'; return deps.render(); }
  recorder.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };
  recorder.onstop = () => { const blob = new Blob(chunks, { type: recorder?.mimeType || 'audio/mp4' }); releaseMic(); finish(line, blob); };
  recorder.start();
  st.rec = line; recStart = Date.now();
  clearTimeout(stopTimer); stopTimer = setTimeout(stopRec, recMax(line));
  deps.render();
  tickRec();
}
function tickRec() { if (!st.rec) return; const bar = document.querySelector('.st-recbar i'); if (bar) bar.style.width = `${Math.min(100, ((Date.now() - recStart) / recMax(st.rec)) * 100)}%`; requestAnimationFrame(tickRec); }
function stopRec() { clearTimeout(stopTimer); try { if (recorder?.state === 'recording') recorder.stop(); } catch { /* egal */ } }

async function finish(line, blob) {
  st.rec = null; st.busy = line; deps.render();
  try {
    const raw = await decodeBlob(blob);
    const [, max] = lineInfo(line);
    const full = await clean(raw);
    const buf = full && full.duration > max ? cut(full, max) : full;
    if (!buf) { st.err = 'Nichts zu hören – bitte etwas lauter nochmal.'; st.busy = null; return deps.render(); }
    st.take = { line, buf, wav: toWav(buf), cut: full.duration > max ? full.duration : 0, target: st.target };
    st.busy = null;
    if (st.flow) { const cutAt = st.take.cut; await save(); if (!st.err && st.flow) { st.flow.last = { line, cut: cutAt }; st.flow.i++; } play(buf); return deps.render(); } // v2.43 am Stück: gleich speichern und weiter
    deps.render();
    play(buf);
  } catch { st.err = 'Aufnahme konnte nicht verarbeitet werden. Bitte nochmal.'; st.busy = null; deps.render(); }
}
async function decodeBlob(blob) { // v2.45: leere/kaputte Aufnahme → nur „bitte nochmal“, kein extra Fehlerbericht (Safari lehnte sonst zweimal ab)
  const ab = await blob.arrayBuffer(); if (!ab.byteLength) return null;
  return new Promise((ok) => { try { const p = ac().decodeAudioData(ab, ok, () => ok(null)); if (p?.catch) p.catch(() => ok(null)); } catch { ok(null); } });
}

// Stille abschneiden, Lautstärke angleichen, auf 22 kHz mono umrechnen
async function clean(src) {
  if (!src) return null;
  const d = new Float32Array(src.length);
  for (let c = 0; c < src.numberOfChannels; c++) { const x = src.getChannelData(c); for (let i = 0; i < x.length; i++) d[i] += x[i] / src.numberOfChannels; }
  let peak = 0; for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
  if (peak < 0.01) return null;
  const win = Math.round(src.sampleRate * 0.01); const thr = peak * 0.08;
  const loud = (i) => { let m = 0; for (let j = i; j < Math.min(d.length, i + win); j++) m = Math.max(m, Math.abs(d[j])); return m > thr; };
  let a = 0; while (a < d.length && !loud(a)) a += win;
  let b = d.length - win; while (b > a && !loud(b)) b -= win;
  a = Math.max(0, a - Math.round(src.sampleRate * 0.04)); b = Math.min(d.length, b + win + Math.round(src.sampleRate * 0.12));
  const len = b - a; if (len < src.sampleRate * 0.08) return null;
  const gain = 0.89 / peak;
  const tmp = new AudioBuffer({ length: len, sampleRate: src.sampleRate, numberOfChannels: 1 });
  const t = tmp.getChannelData(0); const fade = Math.min(len / 4, src.sampleRate * 0.015);
  for (let i = 0; i < len; i++) t[i] = d[a + i] * gain * Math.min(1, i / fade, (len - 1 - i) / fade);
  const off = new OfflineAudioContext(1, Math.ceil((len * RATE) / src.sampleRate), RATE);
  const s = off.createBufferSource(); s.buffer = tmp; s.connect(off.destination); s.start();
  return off.startRendering();
}
// zu lang → bei der Höchstlänge sanft ausblenden (alle Sprecher gleich lang)
function cut(buf, max) {
  const n = Math.round(max * buf.sampleRate); const out = new AudioBuffer({ length: n, sampleRate: buf.sampleRate, numberOfChannels: 1 });
  const x = buf.getChannelData(0); const y = out.getChannelData(0); const f = Math.round(0.15 * buf.sampleRate);
  for (let i = 0; i < n; i++) y[i] = x[i] * Math.min(1, (n - 1 - i) / f);
  return out;
}
function toWav(buf) {
  const x = buf.getChannelData(0); const n = x.length; const out = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (o, s) => [...s].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); out.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, buf.sampleRate, true); out.setUint32(28, buf.sampleRate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); w(36, 'data'); out.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 0x7fff, true);
  return new Blob([out], { type: 'audio/wav' });
}
// anhören: geladen → sofort, sonst erst holen (kurz „lädt …“)
async function hearClip(uid, line, take) {
  wake();
  const b = clipBuffer(uid, line, take); if (b) return play(b);
  st.err = ''; st.loading = true; deps.render();
  const got = await fetchClip(uid, line, take).catch(() => null);
  st.loading = false; if (!got) st.err = 'Aufnahme konnte nicht geladen werden – Internet prüfen und nochmal tippen.';
  deps.render(); if (got) play(got);
}
function play(buf) { const c = ac(); if (!c || !buf) return; try { if (c.state !== 'running') c.resume().catch(() => {}); const s = c.createBufferSource(); s.buffer = buf; const g = c.createGain(); g.gain.value = 1.2; s.connect(g).connect(c.destination); s.start(); } catch { /* egal */ } }

async function save() {
  const t = st.take; const sb = deps.sb(); const me = deps.me();
  if (!t || !sb || !me) return;
  st.busy = t.line; st.err = ''; deps.render();
  const n = t.target || 1;
  const path = clipPath(me.id, t.line, n);
  const up = await sb.storage.from('stimmen').upload(path, t.wav, { upsert: true, contentType: 'audio/wav', cacheControl: '60' });
  if (up.error) { st.err = 'Speichern hat nicht geklappt. Bitte nochmal.'; st.busy = null; return deps.render(); }
  const old = takesOf(me.id, t.line).find((c) => c.take === n);
  const ver = (old?.ver || 0) + 1;
  const { error } = await sb.from('voice_clips').upsert({ user_id: me.id, name: me.name || null, line: t.line, ...(n > 1 ? { take: n } : {}), ver, ms: Math.round(t.buf.duration * 1000), updated_at: new Date().toISOString() });
  if (error) { st.err = 'Speichern hat nicht geklappt. Bitte nochmal.'; st.busy = null; return deps.render(); }
  putClip(me.id, t.line, ver, t.buf, n);
  st.take = null; st.busy = null;
  // erste Aufnahme eines Satzes → gleich zum nächsten fehlenden Satz; eine weitere Variante → Satz bleibt offen
  if (!st.flow && n === 1 && takesOf(me.id, t.line).length === 1) { const next = VLINES.find((l) => !(clipList()[l] || []).some((c) => c.uid === me.id)); st.open = next || null; }
  deps.render();
}
async function remove(line, n = 1) {
  const sb = deps.sb(); const me = deps.me(); if (!sb || !me) return;
  st.busy = line; deps.render();
  let q = sb.from('voice_clips').delete().eq('user_id', me.id).eq('line', line);
  if (n > 1) q = q.eq('take', n); else if (takesOf(me.id, line).some((c) => c.take > 1)) q = q.eq('take', 1);
  await q;
  await sb.storage.from('stimmen').remove([clipPath(me.id, line, n)]);
  dropClip(me.id, line, n); st.busy = null; deps.render();
}
async function vote(spec) { // 'satz/owner/nr/±1' – nochmal tippen nimmt die Bewertung zurück
  const [line, owner, tk, vv] = spec.split('/'); const take = Number(tk) || 1; const me = deps.me(); const sb = deps.sb(); if (!me) return;
  const next = voteOf(owner, line, take, me.id) === Number(vv) ? 0 : Number(vv);
  setVote(owner, line, take, me.id, next); deps.render();
  if (!sb) return;
  const q = next ? sb.from('voice_votes').upsert({ voter: me.id, owner, line, take, vote: next, updated_at: new Date().toISOString() })
    : sb.from('voice_votes').delete().eq('voter', me.id).eq('owner', owner).eq('line', line).eq('take', take);
  const { error } = await q.then((x) => x, (e) => ({ error: e }));
  if (error) { st.err = 'Bewertung konnte nicht gespeichert werden.'; deps.render(); }
}
const freeTake = (uid, line) => { const used = takesOf(uid, line).map((c) => c.take); for (let k = 1; k <= maxTakes(line); k++) if (!used.includes(k)) return k; return 1; };

// Klicks aus dem Fenster (data-m="studio" data-v="aktion:satz")
export function studioAction(v) {
  const [a, line, nn] = String(v).split(':'); const n = Number(nn) || 0; const uid = deps.me()?.id;
  if (a === 'open') { st.open = st.open === line ? null : line; st.take = null; st.err = ''; return deps.render(); }
  if (a === 'rec') { if (st.rec) return stopRec(); st.target = n || freeTake(uid, line); return startRec(line); }
  if (a === 'again') { st.target = st.take?.target || st.target; st.take = null; return startRec(line); }
  if (a === 'save') return save();
  if (a === 'hear') return st.take?.line === line && !n ? play(st.take.buf) : hearClip(uid, line, n || null);
  if (a === 'orig') { wake(); return playOriginal(line.slice(3)); } // v2.47: Original-Geräusch zum Vergleich
  if (a === 'hearOf') { const [l, who, tk] = line.split('/'); return hearClip(who, l, tk ? Number(tk) : null); }
  if (a === 'vote') return vote(line);
  if (a === 'del') return remove(line, n || 1);
  if (a === 'flow') return flowStart();
  if (a === 'flowEnd') { if (st.rec) stopRec(); st.flow = null; return deps.render(); }
  if (a === 'flowSkip') { st.flow.i++; st.flow.last = null; return deps.render(); }
  if (a === 'flowBack') { const k = st.flow.list.findIndex((x) => x.id === st.flow.last?.line); if (k >= 0) st.flow.i = k; st.flow.last = null; return deps.render(); }
  if (a === 'toggle') { setVoicesOn(!voicesOn()); return deps.render(); }
  if (a === 'reload') { refreshVoices(deps.sb()); setTimeout(deps.render, 800); }
}

const VLINES = LINES.filter((l) => !l.startsWith('fx_')); // v2.47: Fortschritt zählt nur Sätze, Geräusche sind Zugabe
export function myCount(uid) { const c = clipList(); return VLINES.filter((l) => (c[l] || []).some((x) => x.uid === uid)).length; }

// alle Gruppen in der Reihenfolge des Studios (Sprüche und Namen kommen dynamisch dazu)
const allGroups = () => [...(sayings().length ? [['Sprüche', '💬', sayings()]] : []), ...(peopleLines().length ? [['Namen', '📛', peopleLines()]] : []), ...LINE_GROUPS];
// v2.43 (Alp): am Stück durchsprechen – nur was dir noch fehlt, Satz für Satz
function flowStart() {
  const uid = deps.me()?.id;
  const list = allGroups().flatMap(([title, icon, l]) => l.map(([id, txt]) => ({ id, txt, title, icon }))).filter((x) => !x.id.startsWith('fx_') && !takesOf(uid, x.id).length); // v2.47: Geräusche nur gezielt, nicht im Durchlauf
  st.flow = { list, i: 0, last: null }; st.open = null; st.take = null; st.err = ''; deps.render();
}
function flowBody() {
  const f = st.flow; const x = f.list[f.i];
  const top = `<div class="st-fhead"><span>🎙️ Am Stück · <b>${Math.min(f.i + 1, f.list.length)}/${f.list.length}</b></span><button type="button" class="pill pill-small" data-m="studio" data-v="flowEnd">✕ Beenden</button></div>
    <div class="st-pbar"><i style="width:${Math.round((f.i / Math.max(1, f.list.length)) * 100)}%"></i></div>`;
  const last = f.last ? `<p class="st-len ${f.last.cut ? 'warn' : ''}">${f.last.cut ? '⚠️ Letzte war zu lang und wurde gekürzt' : '✓ Gespeichert'}: „${esc(LINE_TXT(f.last.line))}“ <button type="button" class="st-mini" data-m="studio" data-v="flowBack">↺ nochmal</button></p>` : '';
  if (!x) return `<h2>🎙️ Sprach-Studio</h2>${top}${last}<div class="st-flow"><b class="st-ftxt">Fertig! 🎉</b><p class="st-hint">Alles eingesprochen, was dir gefehlt hat.</p><button type="button" class="pill pill-red st-big" data-m="studio" data-v="flowEnd">Zurück zur Liste</button></div>`;
  const [goal, max, where] = lineInfo(x.id);
  const ctl = st.rec === x.id ? `<div class="st-recbar"><i></i></div><button type="button" class="pill pill-red st-big st-on" data-m="studio" data-v="rec:${x.id}:1">⏹ Stopp</button>`
    : st.busy === x.id ? '<p class="st-hint">Speichert …</p>'
      : `<button type="button" class="pill pill-red st-big" data-m="studio" data-v="rec:${x.id}:1">🎙️ Aufnehmen</button><button type="button" class="pill pill-small" data-m="studio" data-v="flowSkip">Überspringen ›</button>`;
  return `<h2>🎙️ Sprach-Studio</h2>${top}${st.err ? `<div class="error" role="alert">${esc(st.err)}</div>` : ''}${last}
    <div class="st-flow"><small>${x.icon} ${esc(x.title)}</small><b class="st-ftxt">${esc(x.txt)}</b><div class="st-info"><b>${esc(where)}</b><span>⏱️ ca. ${sec(goal)} · höchstens ${sec(max)}</span></div><div class="st-row">${ctl}</div></div>`;
}
const LINE_TXT = (id) => (allGroups().flatMap(([, , l]) => l).find(([x]) => x === id) || [, id])[1];
export function studioBody() {
  if (st.flow) return flowBody();
  const me = deps.me(); const uid = me?.id; const c = clipList();
  const mine = myCount(uid);
  const others = {}; for (const l of LINES) for (const x of c[l] || []) if (x.uid !== uid) others[x.uid] = (others[x.uid] || 0) + 1;
  const who = Object.entries(others).map(([id, n]) => `<span class="st-who">${esc(speakerName(id) || 'Jemand')} <b>${n}</b></span>`).join('');
  const groups = allGroups(); // v2.43 Namen der Mitspieler // v2.41 Sprüche aus dem 💬-Fenster ganz oben
  const rows = groups.map(([title, icon, list]) => {
    const done = list.filter(([l]) => (c[l] || []).some((x) => x.uid === uid)).length;
    return `<section class="st-grp ${title.startsWith('Gebote') ? 'st-nums' : ''}"><h3>${icon} ${esc(title)} <small>${done}/${list.length}</small></h3>${list.map(([l, txt]) => {
      const has = (c[l] || []).some((x) => x.uid === uid); const isOpen = st.open === l; const rec = st.rec === l; const busy = st.busy === l; const take = st.take?.line === l;
      const oth = [...new Map((c[l] || []).filter((x) => x.uid !== uid).map((x) => [x.uid, x])).values()]; // je Person einmal
      const head = `<button type="button" class="st-line ${has ? 'done' : ''} ${isOpen ? 'open' : ''}" data-m="studio" data-v="open:${l}"><i>${has ? `✓${takesOf(uid, l).length > 1 ? takesOf(uid, l).length : ''}` : '○'}</i><span>${esc(txt)}</span><em>${oth.length ? `+${oth.length}` : ''}</em></button>`;
      if (!isOpen) return head;
      const ctl = rec ? `<div class="st-recbar"><i></i></div><button type="button" class="pill pill-red st-big st-on" data-m="studio" data-v="rec:${l}">⏹ Stopp</button>`
        : busy ? '<p class="st-hint">Einen Moment …</p>'
          : take ? `<div class="st-row"><button type="button" class="pill pill-small" data-m="studio" data-v="hear:${l}">▶ Anhören</button><button type="button" class="pill pill-small" data-m="studio" data-v="again:${l}">↺ Nochmal</button><button type="button" class="pill pill-red pill-small" data-m="studio" data-v="save:${l}">✓ Speichern</button></div>`
            : (() => { // v2.42: deine Aufnahmen (bis zu 3) – jede anhören, neu aufnehmen, löschen; „＋ Noch eine“
              const mine = takesOf(uid, l); const mx = maxTakes(l);
              const list = mine.map((c, k) => `<div class="st-take"><b>${mx > 1 ? `Aufnahme ${k + 1}` : 'Deine Aufnahme'}</b><button type="button" class="pill pill-small" data-m="studio" data-v="hear:${l}:${c.take}">▶</button><button type="button" class="pill pill-small" data-m="studio" data-v="rec:${l}:${c.take}">↺ Neu</button><button type="button" class="pill pill-small st-del" data-m="studio" data-v="del:${l}:${c.take}" aria-label="Aufnahme ${k + 1} löschen">🗑</button></div>`).join('');
              const orig = l.startsWith('fx_') ? `<button type="button" class="pill pill-small" data-m="studio" data-v="orig:${l}">▶ Original</button>` : '';
              const add = mine.length < mx ? `<button type="button" class="pill pill-red st-big" data-m="studio" data-v="rec:${l}">🎙️ ${mine.length ? `＋ Noch eine (${mine.length + 1}/${mx})` : 'Aufnehmen'}</button>` : '';
              return `${list ? `<div class="st-takes">${list}</div>` : ''}<div class="st-row">${orig}${add}</div>`;
            })();
      const [goal, max, where] = lineInfo(l);
      const tk = take && st.take.buf ? `<p class="st-len ${st.take.cut ? 'warn' : ''}">${st.take.cut ? `⚠️ ${sec(st.take.cut)} war zu lang – auf ${sec(max)} gekürzt. Lieber nochmal kürzer?` : `✓ ${sec(st.take.buf.duration)} – passt (Ziel ~${sec(goal)})`}</p>` : '';
      const info = `<div class="st-info"><b>${esc(where)}</b><span>⏱️ ca. ${sec(goal)} · höchstens ${sec(max)}</span></div>`;
      // v2.43 (Alp): Aufnahmen der anderen anhören und bewerten – 👎 kommt im Spiel seltener
      const othAll = (c[l] || []).filter((x) => x.uid !== uid);
      const othBtns = othAll.length ? `<div class="st-oth"><span>Schon drauf:</span>${othAll.map((x) => { const my = voteOf(x.uid, l, x.take, uid); const sum = voteSum(x.uid, l, x.take); const multi = othAll.filter((y) => y.uid === x.uid).length > 1;
        return `<span class="st-ov"><button type="button" data-m="studio" data-v="hearOf:${l}/${x.uid}/${x.take}">▶ ${esc(speakerName(x.uid) || 'Jemand')}${multi ? ` ${x.take}` : ''}</button><button type="button" class="st-vote ${my > 0 ? 'on' : ''}" data-m="studio" data-v="vote:${l}/${x.uid}/${x.take}/1" aria-label="Gefällt mir">👍</button><button type="button" class="st-vote ${my < 0 ? 'on bad' : ''}" data-m="studio" data-v="vote:${l}/${x.uid}/${x.take}/-1" aria-label="Gefällt mir nicht">👎</button>${sum ? `<em class="${sum < 0 ? 'bad' : ''}">${sum > 0 ? '+' : ''}${sum}</em>` : ''}</span>`; }).join('')}</div>` : '';
      return `${head}<div class="st-panel">${info}${tk}${ctl}${othBtns}</div>`;
    }).join('')}</section>`;
  }).join('');
  return `<h2>🎙️ Sprach-Studio</h2>
    <p class="mtext">Sprich die Sätze ein – im Spiel werden eure Stimmen <b>durchgemischt</b>: die 10 sagt vielleicht Nico, die 20 du, die 50 Bennetto – beim Countdown wechselt ihr euch ab. Fehlt eine Aufnahme, kommt der normale Sound.</p>
    <div class="st-top"><div class="st-prog"><b>${mine}/${VLINES.length}</b> von dir<div class="st-pbar"><i style="width:${Math.round((mine / VLINES.length) * 100)}%"></i></div></div>
      <button type="button" class="srow st-tog" data-m="studio" data-v="toggle"><span>Stimmen im Spiel</span><span class="stog ${voicesOn() ? 'on' : ''}"></span></button></div>
    ${who ? `<div class="st-whos">Auch dabei: ${who}</div>` : ''}
    ${canRecord() ? '<button type="button" class="pill pill-red st-big st-flowgo" data-m="studio" data-v="flow">▶ Alles am Stück durchsprechen</button>' : ''}
    ${!canRecord() ? '<div class="error">Dieser Browser kann nicht aufnehmen. Öffne das Spiel in Safari (iPhone/iPad).</div>' : ''}
    ${st.err ? `<div class="error" role="alert">${esc(st.err)}</div>` : ''}${st.loading ? '<p class="st-hint">⏳ Aufnahme wird geladen …</p>' : ''}
    <p class="st-hint">Tipp: Satz antippen → Aufnehmen → sprechen → Stopp. Unter jedem Satz steht, wo er kommt und wie lang er sein soll – zu lange Aufnahmen werden gekürzt, damit alle gleich klingen. Ruhig übertreiben!</p>
    ${rows}`;
}
