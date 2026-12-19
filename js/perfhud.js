// v2.32 (Alp: „flüssig und zuverlässig“): Leistungsanzeige im Spiel – nur für Admins zuschaltbar (Menü → 📊 Leistung)
// Zeigt, was das Handy gerade schafft: Bilder pro Sekunde, Ruckler, Zeichenzeit, Antwortzeit vom Server, Verzögerung der Echtzeit.
// Liegt außerhalb von #app (wird nie mit neu gezeichnet) und rechnet nur, solange sie an ist.
const W = 10000; // Fenster für die Werte: die letzten 10 Sekunden
const now = () => performance.now();
const pick = (arr, t) => arr.filter((x) => t - x.t <= W);
const avg = (a) => (a.length ? a.reduce((s, x) => s + x.v, 0) / a.length : 0);
const max = (a) => (a.length ? Math.max(...a.map((x) => x.v)) : 0);

const st = { silent: false, on: false, frames: [], jank: [], render: [], server: [], sync: [], conflicts: [], el: null, raf: 0, last: 0, timer: 0, onSend: null };

export function hudRender(ms) { if (st.on) st.render.push({ t: now(), v: ms }); }
export function hudServer(ms, conflict = false) { if (!st.on) return; st.server.push({ t: now(), v: ms }); if (conflict) st.conflicts.push({ t: now(), v: 1 }); }
export function hudSync(ms) { if (st.on && Number.isFinite(ms) && ms > -5000 && ms < 60000) st.sync.push({ t: now(), v: Math.max(0, ms) }); }
export const hudOn = () => !!st.el; // sichtbar? (v2.59: stilles Mitmessen zählt nicht)

function loop(t) {
  if (!st.on) return;
  if (st.last) { const d = t - st.last; st.frames.push({ t, v: d }); if (d > 100) st.jank.push({ t, v: d }); }
  st.last = t; st.raf = requestAnimationFrame(loop);
}
export function hudStats() {
  const t = now();
  for (const k of ['frames', 'jank', 'render', 'server', 'sync', 'conflicts']) st[k] = pick(st[k], t);
  const fr = st.frames; const span = fr.length ? Math.min(W, t - fr[0].t) / 1000 : 0;
  return {
    fps: span ? Math.round(fr.length / span) : 0,
    jank: st.jank.length, worst: Math.round(max(st.jank.length ? st.jank : fr)),
    renderAvg: Math.round(avg(st.render)), renderMax: Math.round(max(st.render)), renders: st.render.length,
    serverAvg: Math.round(avg(st.server)), serverMax: Math.round(max(st.server)), conflicts: st.conflicts.length,
    syncAvg: Math.round(avg(st.sync)), syncN: st.sync.length,
  };
}
const col = (v, ok, warn) => (v <= ok ? 'ok' : v <= warn ? 'warn' : 'bad');
function paint() {
  if (!st.el) return;
  const s = hudStats();
  st.el.innerHTML = `<b class="${col(60 - s.fps, 10, 25)}">${s.fps} fps</b>`
    + `<span class="${col(s.jank, 1, 4)}" title="Ruckler (>0,1 s) in 10 s">⚠️ ${s.jank}${s.jank ? ` · ${s.worst} ms` : ''}</span>`
    + `<span class="${col(s.renderMax, 40, 100)}" title="Zeichnen Ø / max">🖌️ ${s.renderAvg}/${s.renderMax} ms</span>`
    + `<span class="${col(s.serverAvg, 250, 600)}" title="Server: eigener Zug gespeichert Ø / max">📡 ${s.serverAvg || '–'}${s.serverMax ? `/${s.serverMax}` : ''} ms${s.conflicts ? ` · ${s.conflicts}× schneller` : ''}</span>`
    + `<span class="${col(s.syncAvg, 400, 1000)}" title="Züge der anderen: Verzögerung (ungefähr)">🔁 ${s.syncN ? s.syncAvg + ' ms' : '–'}</span>`
    + (st.onSend ? '<button type="button" data-hudsend>📤</button>' : '');
}
// v2.59 (Alp: Messabend): still mitmessen ohne Anzeige – für „Leistung messen (alle Handys)“
export function hudMeasure(on) {
  st.silent = !!on;
  if (on && !st.on) { st.on = true; st.last = 0; cancelAnimationFrame(st.raf); st.raf = requestAnimationFrame(loop); }
  if (!on && st.on && !st.el) { st.on = false; cancelAnimationFrame(st.raf); for (const k of ['frames', 'jank', 'render', 'server', 'sync', 'conflicts']) st[k] = []; }
}
// v2.59: schlechteste Sekunde im Fenster (niedrigste FPS)
export function hudFpsMin() { const t = now(); const b = {}; for (const f of pick(st.frames, t)) { const k = Math.floor((t - f.t) / 1000); b[k] = (b[k] || 0) + 1; } const v = Object.entries(b).filter(([k]) => +k < 9).map(([, n]) => n); return v.length ? Math.min(...v) : 0; }
export function hudToggle(on, onSend = null) {
  st.on = on || st.silent; st.onSend = onSend;
  if (on) {
    if (!st.el) {
      st.el = document.createElement('div'); st.el.id = 'perfhud'; st.el.setAttribute('role', 'status');
      st.el.addEventListener('click', (e) => { if (e.target.closest('[data-hudsend]') && st.onSend) { st.onSend(hudStats()); e.target.textContent = '✓'; } });
      document.body.appendChild(st.el);
    }
    st.last = 0; cancelAnimationFrame(st.raf); st.raf = requestAnimationFrame(loop);
    clearInterval(st.timer); st.timer = setInterval(paint, 1000); paint();
  } else {
    clearInterval(st.timer);
    if (st.el) { st.el.remove(); st.el = null; }
    if (!st.silent) { cancelAnimationFrame(st.raf); for (const k of ['frames', 'jank', 'render', 'server', 'sync', 'conflicts']) st[k] = []; }
  }
}
