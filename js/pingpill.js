// v2.54 (Alp): Ping & FPS für alle – kleine Pille oben rechts im Spiel („● 38ms 60fps“), im Menü abschaltbar (kh_ping)
// Ping: alle 4 s eine winzige Anfrage an Supabase (Health-Check), Mittel der letzten 3. FPS: Bilder der letzten Sekunde.
// Rechnet nur, solange das Spiel sichtbar ist (Tisch offen, App im Vordergrund).
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const st = { fake: false, on: false, el: null, raf: 0, frames: 0, fps: 0, pings: [], fail: false, t: 0, tick: 0 };
const live = () => st.on && !document.hidden && document.documentElement.classList.contains('in-stage');

function loop() { if (!st.on) return; st.frames++; st.raf = requestAnimationFrame(loop); }
async function ping() {
  if (!live()) return;
  if (st.fake) { st.pings = [38]; return; } // Demo/Screenshots: kein Netz
  const t0 = performance.now();
  try {
    const r = await fetch(`${SUPABASE_URL}/auth/v1/health`, { headers: { apikey: SUPABASE_KEY }, cache: 'no-store' });
    if (!r.ok) throw new Error(String(r.status));
    st.pings = [...st.pings.slice(-2), performance.now() - t0]; st.fail = false;
  } catch { st.fail = true; }
}
function paint() {
  if (!st.el) return;
  st.fps = st.frames; st.frames = 0;
  if (!live()) { st.el.hidden = true; return; }
  st.el.hidden = false;
  const ms = st.pings.length ? Math.round(st.pings.reduce((a, b) => a + b, 0) / st.pings.length) : null;
  const q = st.fail ? 'bad' : ms == null ? 'pend' : ms < 80 ? 'ok' : ms < 200 ? 'warn' : 'bad'; // v2.65: nicht 'wait' – die Klasse .wait (Warte-Fenster) machte die Pille zum großen dunklen Schatten
  st.el.className = q;
  st.el.innerHTML = `<i aria-hidden="true"></i>${st.fail ? 'offline' : ms == null ? '…' : `${ms}ms`} <span>${Math.min(st.fps, 120)}fps</span>`;
  st.el.setAttribute('aria-label', `Verbindung ${st.fail ? 'offline' : ms == null ? 'wird gemessen' : `${ms} Millisekunden`}, ${st.fps} Bilder pro Sekunde`);
  if (++st.tick % 4 === 1) ping();
}
export function pingToggle(on, fake = false) {
  st.on = on; st.fake = fake;
  cancelAnimationFrame(st.raf); clearInterval(st.t);
  if (on) {
    if (!st.el) { st.el = document.createElement('div'); st.el.id = 'pingpill'; st.el.setAttribute('role', 'status'); st.el.hidden = true; document.body.appendChild(st.el); }
    st.frames = 0; st.tick = 0; st.raf = requestAnimationFrame(loop); st.t = setInterval(paint, 1000);
  } else if (st.el) { st.el.remove(); st.el = null; }
}
export const pingOn = () => st.on;
