import { dingArt } from './outfits.js'; // v2.10 Waffen-Schaden: die geworfene Waffe
// v0.64 Figuren-Theater (Alps Wunsch): Die Figuren verlassen ihren Platz, laufen (wackelnd wie Pappfiguren,
// links-rechts) zu einem Ort, spielen eine kleine Szene und gehen zurück.
// Reine Anzeige – keine Spiellogik. Eine Szene besteht aus
//   • Spuren je Figur: [[ms, Ort, Pose], …]  – ändert sich der Ort, wird dazwischen gelaufen
//   • Requisiten: an der Figur (bewegen sich mit) oder frei an einem Ort (Sprechblasen, Schale, Joint …)
// Orte: 'seat' = eigener Platz (in Platzgröße) · 'near:<pid>' = neben dem Platz von pid (in dessen Größe)
//       'mid:<k>/<n>' = Platz k im Kreis in der Tischmitte (alle gleich groß) · 'midx:<dx>,<dy>' = Punkt in der Mitte
//       'seat:<pid>' = Platz von pid · 'head:<Ort>' = Kopfhöhe über dem Ort
// Alle Geräte spielen dieselbe Szene, jedes aus der eigenen Sitzposition (Orte werden erst beim Zeichnen gemessen).

export const MID_SCALE = 0.82;
export const FIG_W = 72, FIG_H = 120;
// Szenen, die jeder auslösen darf (Auswahl beim Antippen) – Prügeln läuft über das gekaufte Emote
export const FREE_SCENES = ['laugh', 'schleim', 'verschwoerung', 'torte', 'baum', 'waffe', 'waffe2'];
export const SCENE_KINDS = ['flaeche', 'spezial', 'waffe', 'waffe2', 'kaching', 'punch', 'laugh', 'schleim', 'verschwoerung', 'torte', 'baum', 'cheer', 'pleite'];
export const SCENE_LABEL = { laugh: '😂 Auslachen', schleim: '🍯 Schleimen', verschwoerung: '🤫 Verschwörung', torte: '🥧 Torte ins Gesicht', baum: '🌿 Baum-Runde', waffe: '⚔️ Nahkampf-Angriff', waffe2: '🎯 Fernkampf-Angriff', spezial: '💥 Spezialattacke', flaeche: '🌋 Flächenschaden' };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = (arr, seed, k = 0) => arr[Math.abs((seed | 0) + k * 7) % arr.length];

// Requisit an der Figur: erscheint ab t0 für d ms (eigene Animation über die Klasse)
const tp = (cls, t0, d, inner = '', style = '') => `<i class="tp ${cls}" style="--t0:${t0}ms;--d:${d}ms;${style}">${inner}</i>`;
// freies Requisit an einem Ort; path = mehrere Orte (bewegt sich), tt = Zeitpunkte dazu
const free = (cls, pos, t0, d, inner = '', extra = {}) => {
  const a = [`data-tpos="${esc(pos)}"`];
  if (extra.path) a.push(`data-tpath="${esc(extra.path.join('>'))}" data-tt="${extra.tt.join(',')}"`);
  if (extra.beam) a.push(`data-tbeam="${esc(extra.beam)}"${extra.lead ? ` data-tlead="${extra.lead}"` : ''}`); // v2.11: Strahl von pos bis beam (Länge/Winkel misst theaterFx)
  if (extra.dx || extra.dy) a.push(`data-tdx="${extra.dx || 0}" data-tdy="${extra.dy || 0}"`);
  return `<div class="tprop ${cls}" ${a.join(' ')} style="--t0:${t0}ms;--d:${d}ms;${extra.style || ''}">${inner ? `<span class="tin">${inner}</span>` : ''}</div>`;
};
const bubble = (pos, t0, d, text, cls = '') => free(`tbub ${cls}`, `head:${pos}`, t0, d, `<span>${esc(text)}</span>`);

// v2.14 (Alp): Treffer der geheimen Stufen +7 … +10 (für Nahkampf und Fernkampf gleich) – stärker als +6, +10 übertrifft alles
const BOLT = '<svg viewBox="0 0 30 90"><path d="M18 0L4 44h10L8 90 28 34H17L24 0z" fill="#FFD400" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/></svg>';
const FLAME_SVG = (cls = '') => `<svg class="spfl ${cls}" viewBox="0 0 60 70"><path class="f1" d="M8 70C2 52 10 40 14 30c2 10 6 12 8 14 0-12 6-24 12-34 2 14 10 22 12 34 2-6 4-10 4-16 6 10 8 22 6 42z"/><path class="f2" d="M16 70c-4-12 2-20 6-26 1 6 4 8 6 10 0-8 4-14 8-20 2 10 8 14 8 24 2-4 3-6 3-10 4 8 4 14 2 22z"/><path class="f3" d="M24 70c-2-6 1-10 4-14 1 4 3 5 4 6 1-4 2-7 5-10 1 6 4 8 4 12 1-2 2-3 2-5 2 4 2 8 1 11z"/></svg>`;
// v2.22: Spezialattacke ab +7 mit eigenem großen Moment (Atompilz, Plasma-Kugel, Urknall) – +9 bleibt das Höllentor
function specialHit(L, to, T, ks, seed, from) {
  const S = `seat:${to}`, F = `face:seat:${to}`;
  const say = (t0, d, lines) => bubble(S, t0, d, pick(lines, seed, 1), 'small');
  const ko = (t) => free('wko', S, t, 14000 - t, '<b>K.O.</b><span>💫</span><em>Z</em><em>z</em><em>z</em>', { style: ks });
  if (L === 7) return free('nuke', S, T, 3600, '<i></i><b></b><u></u>', { style: ks }) + free('sptoxcloud', S, T + 300, 3600, '<i></i><i></i><i></i>', { style: ks })
    + free('tbang big', `head:${F}`, T + 200, 1200, 'ATOMPILZ!') + say(T + 1600, 1700, ['Ich glühe im Dunkeln!', 'Bin ich jetzt ein Superheld?', 'Strahlend schön…']) + ko(T + 2600);
  if (L === 8) return free('plball grow', F, T - 900, 1500, '<i></i><b></b>', { style: ks }) + free('plball burst', F, T + 500, 1300, '<i></i><b></b>', { style: ks })
    + free('wimpact wb8', F, T + 500, 1600, '<i></i><i></i>', { style: ks }) + free('tbang big', `head:${F}`, T + 520, 1100, 'PLASMA-BOMBE!') + say(T + 1800, 1700, ['Alles pink!', 'Ich seh Neon…', 'Das war eine Bombe?!']) + ko(T + 2600);
  // v2.23 (Alp: „+10 muss alles kombinieren – Laserstrahl, gigantische Explosion, am Ende bleibt ein schwarzes Loch“)
  const COIL = '<i></i><b class="wcoil"></b><b class="wcoil c2"></b>';
  const giant = (from ? free('wbeam wb10 kame giant', `face:seat:${from}`, T - 1100, 1350, COIL, { beam: F, style: ks }) + free('wcharge wb10 giant', `face:seat:${from}`, T - 1500, 500, '<i></i>', { beam: F, style: ks }) : '')
    + free('megaboom', S, T, 2600, '<i></i><i></i><i></i><i></i><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b>', { style: ks })
    + free('blackhole', `near:${to}`, T + 1500, 7200, '<i></i><b></b><b></b><u></u>', { style: '--k:1.05;' }) /* näher zur Mitte, nicht riesig am Rand */
    + `<i class="tquake" data-qt="${T}" data-ql="13" data-hs="1" hidden></i><i class="tquake" data-qt="${T + 500}" data-ql="10" hidden></i>`;
  return giant + free('bigbang tight', S, T - 400, 3600, '<i></i><i></i><i></i><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b>', { style: ks })
    + free('spflash', 'midx:0,0', T + 200, 600, '<i></i>', { style: '--gc:#fff;' }) + free('tbang big', `head:${F}`, T + 300, 1200, 'URKNALL!')
    + say(T + 2200, 1700, ['Ich bin ein neues Universum!', 'Wo… wann… WAS?!', 'Ich hab den Anfang von allem gesehen!']) + ko(T + 2800);
}
const EXC = (L) => ({ 2: ' ice', 4: ' tox', 7: ' tox', 8: ' plasma', 10: ' cosmic', 5: ' blue' }[L] || ''); // v2.22: Explosionsfarbe passend zur Stufe
function secretHit(L, to, T, dur, ks, seed) {
  const S = `seat:${to}`, F = `face:seat:${to}`, HD = `head:seat:${to}`;
  const say = (t0, d, lines) => bubble(S, t0, d, pick(lines, seed, 1), 'small');
  const ko = (t) => free('wko', S, t, 14000 - t, '<b>K.O.</b><span>💫</span><em>Z</em><em>z</em><em>z</em>', { style: ks });
  if (L === 7) return free('wtox', S, T, dur + 1600, '<i></i><b></b><b></b><b></b><b></b>', { style: ks }) + free('wzap g7', F, T, dur, '<i></i><i></i><i></i>', { style: ks })
    + free('tbang', `head:${F}`, T + 150, 900, 'ZZZAPP!') + say(T + 700, 1600, ['Ich leuchte grün!', 'Bin ich jetzt radioaktiv?!', 'Mir wachsen Antennen…']) + ko(T + dur + 400);
  if (L === 8) return free('w8hit', S, T, dur + 1400, '<i></i><i></i><i></i><i></i><i></i><u></u>', { style: ks }) + free('wimpact wb8', F, T, dur, '<i></i><i></i>', { style: ks })
    + free('tbang', `head:${F}`, T + 150, 900, 'PLASMA!') + say(T + 700, 1600, ['Alles kribbelt!', 'Ich seh Farben…', 'Das war Plasma?!']) + ko(T + dur + 400);
  if (L === 9) return free('w9pillar', S, T, dur + 900, '<i></i><b></b>', { style: ks }) + free('wburn hell', S, T + 150, dur + 1400, '<i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i>', { style: ks })
    + free('wsmoke', HD, T + dur, 1800, '💨') + free('tbang', `head:${F}`, T + 150, 1000, 'HÖLLENFEUER!') + say(T + 900, 1600, ['AAAAH!', 'Das ist die Hölle!', 'Feuerwehr!!']) + ko(T + dur + 400);
  return free('w10void', S, T - 200, dur + 2200, '', { style: ks }) + free('w10portal', S, T, dur + 1500, '<i></i><i></i>', { style: ks })
    + [0, 1, 2, 3, 4, 5, 6, 7].map((n) => free('w10star', S, T + n * 120, 1100, '<i></i>', { style: `${ks}--a:${n * 45}deg` })).join('')
    + [0, 1, 2].map((n) => free('wbolt6 w10b', `head:${S}`, T + dur - 600 + n * 160, 520, BOLT, { dx: (n - 1) * 22, style: ks })).join('')
    + free('tbang', `head:${F}`, T + 200, 1100, 'KOSMOS!') + free('tbang', `head:${F}`, T + dur - 400, 1000, 'BIG BANG!') + say(T + dur + 300, 1600, ['Wo… bin ich?', 'Ich hab Sterne gesehen…', 'Mama, das Universum!']) + ko(T + dur + 600);
}

// ---------- Die Szenen ----------
// s = { kind, from, to, seed, order (alle Spieler-IDs im Uhrzeigersinn) }; liefert { ms, actors, props }
// v2.19 (Alp): Beim Einschlag bebt das Spielfeld – je stärker die Waffe, desto stärker; die Spezialattacke noch eine Stufe mehr
export function sceneScript(s) {
  const sc = sceneScript0(s);
  if (sc && ['waffe', 'waffe2', 'spezial', 'punch'].includes(s.kind) && sc.ouch && sc.ouch.length) {
    const L = s.kind === 'punch' ? 1 : Math.max(0, Math.min(10, s.lvl | 0)) + (s.kind === 'spezial' ? 3 : 0);
    const t = (sc.ouch && sc.ouch[0] && sc.ouch[0][1]) || 1300;
    sc.props += `<i class="tquake" data-qt="${t}" data-ql="${L}"${s.kind === 'spezial' ? ' data-hs="1"' : ''} hidden></i>`;
    // v2.19.3 (Alp: „Explosionen nach einem Einschlag größer und gewaltiger, zusammen mit Wackeln und Vibration“): Explosion am Getroffenen, je Stufe größer
    const to = sc.ouch[0][0];
    const L0 = Math.max(0, Math.min(10, s.lvl | 0));
    if (s.kind !== 'punch' && to) sc.props += free(`spexplo e${Math.min(13, L)}${EXC(L0)}`, `seat:${to}`, t, 1300, '<i></i><i></i><i></i><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b>', { style: `--q:${Math.min(13, L)};` });
  }
  // v2.22.2 (Alp: „Während K.o. soll es normal weitergehen“): bei K.o.-Szenen kehren die Figuren gleich nach ihrem Auftritt an den Platz zurück
  // (vorher blieb der Platz bis zum Ende der langen K.o.-Zeit leer – eigene Figur/💬 nicht antippbar). Der Getroffene liegt dann am Platz (.ko).
  if (sc && sc.ko) {
    sc.actors.forEach((a) => {
      const tr = a.track.slice();
      while (tr.length > 1 && tr[tr.length - 1][0] >= sc.ms - 1 && tr[tr.length - 1][1] === tr[tr.length - 2][1]) tr.pop();
      let end = tr[tr.length - 1][0] + 400;
      if (a.pid === sc.ko[0]) end = Math.max(end, sc.ko[1]);
      if (end < sc.ms) { a.track = tr; a.end = end; }
    });
  }
  return sc;
}
function sceneScript0(s) {
  const { from, to, seed = 0 } = s;
  if (s.kind === 'punch') {
    return {
      ms: 3600,
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [120, 'seat', 'walk'], [1000, `near:${to}`, 'punch'], [2600, `near:${to}`, 'walk'], [3480, 'seat', 'stand']] }],
      props: '', ouch: [[to, 1100, 2700]],
    };
  }
  if (s.kind === 'laugh') {
    const line = pick(['HAHAHA!', 'Muhahaha!', 'Hihihi, Loser!', 'Pffff – HAHA!'], seed);
    return {
      ms: 4800,
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [120, 'seat', 'walk'], [1000, `near:${to}`, 'point'], [1700, `near:${to}`, 'laugh'], [2500, `near:${to}`, 'roll'], [3500, `near:${to}`, 'laugh'], [3800, `near:${to}`, 'walk'], [4680, 'seat', 'stand']] }],
      props: bubble(`near:${to}`, 1000, 1500, line)
        + [0, 1, 2, 3, 4].map((k) => free('tha', `head:near:${to}`, 1700 + k * 330, 1100, 'HA', { dx: (k % 2 ? 18 : -14), style: `--hx:${k % 2 ? 26 : -24}px` })).join('')
        + free('tfinger', `head:seat:${to}`, 1000, 1500, '👇')
        + free('tangry', `head:seat:${to}`, 2300, 1900, '💢')
        + bubble(`seat:${to}`, 3000, 1300, pick(['Hey!', 'Sehr witzig…', 'Na warte!', 'Pfff.'], seed, 1), 'small'),
    };
  }
  if (s.kind === 'schleim') {
    const line = pick(['Du bist der Beste! 😍', 'Wahnsinn, wie du handelst!', 'Mein Lieblingsspieler!', 'So ein kluger Kopf!'], seed);
    return {
      ms: 5000,
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [120, 'seat', 'walk'], [1000, `near:${to}`, 'pat'], [3800, `near:${to}`, 'walk'], [4880, 'seat', 'stand']] }],
      props: bubble(`near:${to}`, 1050, 1600, line)
        + [0, 1, 2, 3, 4, 5].map((k) => free('theart', `head:near:${to}`, 1150 + k * 380, 1300, '❤', { dx: (k % 3 - 1) * 16, style: `--hx:${(k % 2 ? 1 : -1) * (10 + k * 3)}px` })).join('')
        + free('tbill', `near:${to}`, 2600, 900, '<b>10</b>', { path: [`near:${to}`, `seat:${to}`], tt: [2650, 3200], dy: -40 })
        + bubble(`seat:${to}`, 3200, 1300, pick(['Hmm… danke?', 'Was willst du?', 'Aww 🥰', 'Schleimer!'], seed, 1), 'small'),
    };
  }
  if (s.kind === 'verschwoerung') {
    // Anstifter + Komplize treffen sich in der Mitte, tuscheln, zeigen auf das Opfer, tun unschuldig
    const p2 = s.partner;
    if (!p2 || !to) return null;
    const A = 'midx:-38,0', B = 'midx:38,0';
    return {
      ms: 6400,
      actors: [
        { pid: from, track: [[0, 'seat', 'stand'], [120, 'seat', 'walk'], [1100, A, 'lean-r'], [3000, A, 'point'], [4300, A, 'whistle'], [5200, A, 'walk'], [6200, 'seat', 'stand']] },
        { pid: p2, track: [[0, 'seat', 'stand'], [220, 'seat', 'walk'], [1150, B, 'lean-l'], [3000, B, 'point'], [4300, B, 'whistle'], [5250, B, 'walk'], [6280, 'seat', 'stand']] },
      ],
      props: bubble(A, 1200, 800, 'Psst…', 'small') + bubble(B, 1750, 800, 'Tuschel tuschel…', 'small') + bubble(A, 2300, 700, pick(['Der hat zu viel Geld.', 'Den nehmen wir uns vor.', 'Hast du den gesehen?'], seed), 'small')
        + free('tfinger', `head:seat:${to}`, 3000, 1400, '👇')
        + bubble(A, 3050, 1100, pick(['DER da!', 'Der war’s!', 'Genau der!'], seed, 1))
        + free('tsweat', `head:seat:${to}`, 3300, 1500, '😰')
        + bubble(`seat:${to}`, 3800, 1200, pick(['Was guckt ihr so?', 'Hä?!', 'Ich hab euch gehört!'], seed, 2), 'small')
        + [0, 1, 2].map((k) => free('tnote', `head:${k % 2 ? B : A}`, 4350 + k * 260, 900, '♪', { dx: k % 2 ? 8 : -8, style: `--hx:${k % 2 ? 18 : -18}px` })).join('')
        + bubble(B, 4400, 800, 'Wir? Nichts!', 'small'),
    };
  }
  if (s.kind === 'torte') {
    // mit Torte hinlaufen, ins Gesicht werfen, Sahne bleibt kurz kleben, vor Lachen kringeln, zurück
    return {
      ms: 4800,
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [120, 'seat', 'walk'], [1000, `near:${to}`, 'windup'], [1250, `near:${to}`, 'laugh'], [2900, `near:${to}`, 'walk'], [3800, 'seat', 'stand']],
        inner: tp('apie', 0, 1080, '<i></i>') }],
      props: free('tpie', `hand:near:${to}`, 1050, 300, '<i></i>', { path: [`hand:near:${to}`, `face:seat:${to}`], tt: [1050, 1300] })
        + free('tsplat', `face:seat:${to}`, 1280, 3300, '<i></i>')
        + [0, 1, 2, 3, 4].map((k) => free('tdrop', `face:seat:${to}`, 1300 + k * 40, 700, '', { style: `--hx:${(k - 2) * 14}px` })).join('')
        + bubble(`near:${to}`, 1400, 1200, pick(['Volltreffer!', 'Guten Appetit!', 'Lecker, oder?'], seed))
        + bubble(`seat:${to}`, 2700, 1400, pick(['Bäh!', 'Mmh… Sahne.', 'Das gibt Rache!'], seed, 1), 'small'),
      ouch: [[to, 1300, 2600]],
    };
  }
  if (s.kind === 'waffe') {
    // v2.10 (Alp): „Waffen-Schaden“ – Angriff je nach Stufe der getragenen Waffe; Seltenheit (k) macht ihn größer. Nur Show.
    const L = Math.max(0, Math.min(10, s.lvl | 0)); const k = Math.max(0.6, Math.min(1.45, Number(s.k) || 1)); const ks = `--k:${k};`;
    const W = s.ding ? `<svg class="wthrow-w" viewBox="62 16 68 146"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient></defs>${dingArt(s.ding)}</svg>` : '🗡️';
    const H = `hand:near:${to}`, F = `face:seat:${to}`, S = `seat:${to}`, HD = `head:seat:${to}`;
    const shot = (cls, inner, t0 = 1080, t1 = 1330) => free(`wshot ${cls}`, H, t0, t1 - t0 + 60, inner, { path: [H, F], tt: [t0, t1], style: ks });
    const back = L >= 6 ? 3600 : 2900; const ms = L >= 6 ? 13000 : L >= 4 ? 4600 : 4000;
    const actor = { pid: from, track: [[0, 'seat', 'stand'], [120, 'seat', 'walk'], [950, `near:${to}`, 'windup'], [1250, `near:${to}`, 'stand'], [back, `near:${to}`, 'walk'], [back + 880, 'seat', 'stand']] };
    let props = '', ouch = [[to, 1350, 2700]];
    const say = (t0, d, lines, n = 1) => bubble(S, t0, d, pick(lines, seed, n), 'small');
    if (L === 0) props = free('wthrow', H, 1050, 420, W, { path: [H, F], tt: [1050, 1400] }) + free('tbang', `head:${F}`, 1400, 700, 'KLONK!') + say(1900, 1100, ['Aua!', 'Hey!', 'Spinnst du?']);
    else if (L === 1) props = shot('wz1', '<i></i>') + free('wzap', F, 1330, 900, '<i></i><i></i><i></i>', { style: ks }) + say(1900, 1100, ['Bzzzt!', 'Autsch!', 'Das kribbelt!']);
    else if (L === 2) props = shot('wz2', '❄️') + free('wfreeze', S, 1350, 2500, '<i></i>', { style: ks }) + free('tsweat', HD, 1500, 2300, '🥶') + say(2200, 1300, ['Br-br-brrr…', 'Kalt! Kalt!', 'Ich bin ein Eis am Stiel!']);
    else if (L === 3) props = shot('wz3', '🔥') + free('wburn', S, 1330, 2500, '<i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i>', { style: ks }) + free('wsmoke', HD, 2200, 1600, '💨') + say(1800, 1300, ['HEISS! HEISS!', 'Mein Fell brennt!', 'Wasser!!']);
    else if (L === 4) { props = shot('wz4 wlaser', '<i></i>', 1080, 1260) + free('wdizzy', HD, 1350, 2800, '💫', { style: ks }) + free('wpuke', F, 1900, 1900, '🤢<i></i><i></i><i></i>', { style: ks }) + say(1500, 1200, ['Mir ist schlecht…', 'Alles dreht sich…', 'Wo bin ich?']); ouch = [[to, 1300, 3600]]; }
    else if (L === 5) { props = shot('wz5 wfireshot blue', '<i></i><b></b>', 1080, 1240) + free('wtorn l', S, 1300, 2800, '<i></i>', { style: ks }) + free('wtorn r', S, 1450, 2700, '<i></i>', { style: ks }) + free('wburn blue', S, 1330, 2900, '<i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i>', { style: ks }) + say(2100, 1300, ['AAAAH! Blaues Feuer!', 'Das brennt ja doppelt!', 'Hilfeee!']); ouch = [[to, 1300, 3800]]; }
    else if (L >= 7) { props = (L === 9 ? shot('wz9 wfireshot hell wb9', '<i></i><b></b>', 1080, 1260) : shot(`wz${L} wlaser big wb${L}`, '<i></i>', 1080, 1260)) /* v2.33.2 (Alp): +9 ein Feuerball statt Laser */ + secretHit(L, to, 1300, 2000, ks, seed); ouch = [[to, 1300, 13000]]; }
    else {
      props = free('wflash', S, 1150, 500, '') + [0, 1, 2, 3].map((n) => free('wbolt6', `head:${S}`, 1150 + n * 140, 520, '<svg viewBox="0 0 30 90"><path d="M18 0L4 44h10L8 90 28 34H17L24 0z" fill="#FFD400" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/></svg>', { dx: (n - 1.5) * 16, style: ks })).join('')
        + free('tbang', `head:${F}`, 1250, 900, 'KRAWUMM!') + bubble(S, 1700, 1500, pick(['BUHUUUU! 😭', 'Waaaah! Mamaaa!', 'Das war zu viel… 😭'], seed, 1), 'small')
        + free('wko', S, 3000, 10000, '<b>K.O.</b><span>💫</span><em>Z</em><em>z</em><em>z</em>', { style: ks });
      ouch = [[to, 1300, 13000]];
    }
    // v2.35 Stufen-Schicht auch im Nahkampf: Stempel über dem Angreifer, Funkenregen beim Schlag, Druckwellen, ab +6 Randglühen, ab +8 Nachbeben
    if (L) props += free(`wlvl wb${L}`, `head:near:${to}`, 950, 1300, `<b>+${L}</b>`, { style: `--lv:${L};` })
      + Array.from({ length: L }, (_, n) => free(`wdot wb${L}`, H, 1080 + n * 25, 520, '<i></i>', { path: [H, F], tt: [1080 + n * 25, 1300 + n * 25], dx: ((n * 37) % 21) - 10, dy: ((n * 53) % 21) - 10, style: ks + `--lv:${L};` })).join('')
      + Array.from({ length: Math.ceil(L / 3) }, (_, n) => free(`wring wb${L}`, F, 1330 + n * 240, 1100, '<i></i>', { style: ks + `--lv:${L};` })).join('')
      + (L >= 6 ? free(`wvig wb${L}`, 'midx:0,0', 1250, 1800, '<i></i>', { style: `--lv:${L};` }) : '')
      + (L >= 8 ? [0, 1].map((n) => free(`wring wb${L} big`, F, 2300 + n * 300, 1300, '<i></i>', { style: ks + `--lv:${L};` })).join('') : '');
    return { ms, actors: [actor], props, ouch, ko: L >= 6 ? [to, L === 6 ? 3000 : 3700, 13000] : null };
  }
  if (s.kind === 'flaeche') {
    // v2.20 (Alp: „Flächenschaden – alle Spieler werden angegriffen, der Charakter schreit, es vibriert und wackelt, danach ein gewaltiger Angriff auf alle anderen“)
    const L = Math.max(0, Math.min(10, s.lvl | 0)); const k = Math.max(0.6, Math.min(1.45, Number(s.k) || 1));
    const COL = ['#FFFFFF', '#FFE45C', '#7CC8FF', '#FF7A1F', '#C04CFD', '#2E7BFF', '#FFD400', '#39FF6A', '#FF3CE0', '#FF2A00', '#9B4DFF'][L];
    const ks = `--k:${k};--gc:${COL};`; const kb = `--k:${(k * 1.5).toFixed(2)};--gc:${COL};`;
    const S0 = `seat:${from}`; const others = (s.order || []).filter((id) => id !== from);
    const C = 2400, T = C + 700; // Schrei + Beben, dann Entladung
    const qk = (t, q) => `<i class="tquake" data-qt="${t}" data-ql="${q}" data-hs="1" hidden></i>`;
    const FL = `<svg class="spfl ${L === 9 ? 'h' : L === 5 ? 'b' : ''}" viewBox="0 0 60 70"><path class="f1" d="M8 70C2 52 10 40 14 30c2 10 6 12 8 14 0-12 6-24 12-34 2 14 10 22 12 34 2-6 4-10 4-16 6 10 8 22 6 42z"/><path class="f2" d="M16 70c-4-12 2-20 6-26 1 6 4 8 6 10 0-8 4-14 8-20 2 10 8 14 8 24 2-4 3-6 3-10 4 8 4 14 2 22z"/><path class="f3" d="M24 70c-2-6 1-10 4-14 1 4 3 5 4 6 1-4 2-7 5-10 1 6 4 8 4 12 1-2 2-3 2-5 2 4 2 8 1 11z"/></svg>`;
    const scream = pick(['AAAAAARGH!!!', 'IHR ALLE!!!', 'JETZT REICHT’S!!!', 'RAAAAAH!!!'], seed);
    let props = free('spdark', 'midx:0,0', 0, T + 900, '<i></i>', { style: ks })
      + free('spcharge', S0, 0, C + 200, '<i></i><i></i><i></i><b></b>', { style: kb })
      + free('flscream', `head:${S0}`, 200, C - 200, `<span>${esc(scream)}</span>`, { style: ks })
      + free('spname', 'midx:0,-30', C - 500, 1400, ['DONNERSCHLAG!', 'BLITZGEWITTER!', 'EISSTURM!', 'FEUERSTURM!', 'GIFTREGEN!', 'BLAUES INFERNO!', 'WELTENBEBEN!', 'SEUCHENSTURM!', 'PLASMAFLUT!', 'HÖLLENSTURM!', 'SUPERNOVA!'][L], { style: ks })
      + qk(500, 4) + qk(1300, 7) + qk(2000, 9) + qk(T, 13)
      + free('flwave', `face:${S0}`, T, 1400, '<i></i><i></i><i></i>', { style: ks }) + free('spflash', 'midx:0,0', T, 500, '<i></i>', { style: ks });
    if (L === 2) props += free('flstorm', 'midx:0,0', C - 900, 4600, '<b></b>' + Array.from({ length: 150 }, (_, m) => `<i style="--y:${(m * 37) % 100}%;--dl:${((m * 29) % 40) / 40 * 1.2}s;--sz:${10 + (m % 5) * 6}px;--w:${40 + (m % 4) * 30}px"></i>`).join(''), { style: ks }); // v2.23 (Alp): echter Eissturm, zieht einmal über die ganze Karte
    const HDs = (id) => `head:head:seat:${id}`; const RAIN = (n) => Array.from({ length: n }, (_, m) => `<i style="--x:${(m * 37) % 100}%;--dl:${((m * 7) % 10) / 12}s"></i>`).join('');
    if (L === 10) props += free('supernova', 'midx:0,0', T - 700, 2400, '<i></i><b></b><b></b><b></b>', { style: ks }); // v2.22 (Alp): Supernova in der Tischmitte
    if (L === 7) props += free('flacid', 'midx:0,0', T - 900, 4200, '<b></b>' + Array.from({ length: 70 }, (_, m) => `<i style="--x:${37 + ((m * 53) % 100) * .26}%;--dl:${((m * 17) % 30) / 30}s;--sp:${.5 + (m % 3) * .12}s"></i>`).join('') + Array.from({ length: 18 }, (_, m) => `<u style="--x:${(m * 41) % 100}%;--y:${55 + (m * 23) % 40}%;--dl:${((m * 11) % 20) / 10}s"></u>`).join(''), { style: ks }); // v2.23 (Alp): Neongift regnet überall
    if (L === 10) { others.forEach((id, n) => { props += free('wbeam wb10 kame giant', `face:${S0}`, T - 300 + n * 120, 1300, '<i></i><b class="wcoil"></b><b class="wcoil c2"></b>', { beam: `face:seat:${id}`, style: ks }) + free('megaboom', `seat:${id}`, T + 700 + n * 140, 2400, '<i></i><i></i><i></i><i></i><b></b><b></b><b></b><b></b><b></b><b></b>', { style: ks }); });
      props += free('blackhole', 'midx:0,0', T + 1900, 4800, '<i></i><b></b><b></b><u></u>', { style: ks }) + qk(T + 800, 13); } // v2.23 (Alp): Laser auf alle, gigantische Explosionen, schwarzes Loch bleibt
    if (L === 8) { const ring = [from, ...others]; ring.slice(0, -1).forEach((id, m) => { props += free('wbeam wb8 chain kame', `face:seat:${id}`, T + 150 + m * 140, 900, '<i></i><b class="wcoil"></b><b class="wcoil c2"></b>', { beam: `face:seat:${ring[m + 1]}`, style: ks }); }); } // Kettenblitz von Spieler zu Spieler
    const ouch = [];
    others.forEach((id, n) => {
      const S = `seat:${id}`, F = `face:seat:${id}`, t = T + 150 + n * 140;
      props += (L === 8 || L === 10 ? '' : free(`wbeam wb${Math.max(1, L)}${L === 7 ? ' kame' : ''}`, `face:${S0}`, T, 1500, '<i></i>' + (L === 7 ? '<b class="wcoil"></b><b class="wcoil c2"></b>' : ''), { beam: F, style: ks }))
        + free(`spexplo e${Math.min(13, L + 3)}${EXC(L)}`, S, t, 1300, '<i></i><i></i><i></i><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b>', { style: `--q:${Math.min(13, L + 3)};` })
        + free('tbang big', `head:${F}`, t + 80, 1100, pick(['BOOM!', 'KRACH!', 'WUMMS!', 'ZACK!', 'PENG!'], seed, n + 2));
      if (L === 2) props += free('flcomet', F, t - 420, 600, '<i></i><b></b>', { style: kb }) + free('wfreeze', S, t, 3400, '<i></i>', { style: kb }) + [0, 1, 2, 3, 4].map((m) => free('spice', S, t + m * 40, 3000, '<i></i>', { style: `${kb}--a:${-60 + m * 30}deg` })).join(''); // v2.20 (Alp): Eis-Kometen
      else if (L === 9) props += free('flrain lava', HDs(id), t - 500, 2600, RAIN(14), { style: kb }) + free('spflames on', F, t, 3200, FL, { style: kb }) + free('spchar', S, t, 3200, '<i></i>', { style: kb }); // v2.22 Lavaregen
      else if (L === 7) props += free('flrain acid', HDs(id), t - 500, 2600, RAIN(16), { style: kb }) + free('sptoxcloud', S, t, 3200, '<i></i><i></i><i></i>', { style: kb }); // v2.22 Säureregen
      else if (L === 8) props += free('wzap', F, t, 2600, '<i></i><i></i><i></i>', { style: kb }) + free('plball burst', F, t, 1100, '<i></i><b></b>', { style: kb }); // v2.22 Kettenblitz (Blitze unten)
      else if (L === 10) props += free('spexplo e13 cosmic', S, t + 200, 1300, '<i></i><i></i><i></i>', { style: '--q:13;' }) + free('w10star', S, t, 1100, '<i></i>', { style: `${kb}--a:${n * 60}deg` }); // v2.22 Supernova-Splitter
      else if ([3, 5].includes(L)) props += free('spflames on', F, t, 3200, FL, { style: kb }) + free('spchar', S, t, 3200, '<i></i>', { style: kb });
      else if (L === 4) props += free('sptoxcloud', S, t, 3200, '<i></i><i></i><i></i>', { style: kb });
      else if (L === 1 || L === 6) props += free('wzap', F, t, 2600, '<i></i><i></i><i></i>', { style: kb });
      props += bubble(S, t + 1300, 1700, pick(['Was war DAS?!', 'Alle auf einmal?!', 'Mein Platz brennt!', 'Unfair!!', 'Ich seh Sterne…'], seed, n + 5), 'small');
      ouch.push([id, t, t + 2600]);
    });
    const actors = [{ pid: from, track: [[0, 'seat', 'charge'], [C, 'seat', 'float'], [T + 1500, 'seat', 'stand']] },
      ...others.map((id, n) => ({ pid: id, track: [[0, 'seat', 'stand'], [T + 150 + n * 140, 'seat', 'flyhit'], [T + 1300 + n * 140, 'seat', 'stand'], [T + 3200, 'seat', 'stand']] }))];
    return { ms: T + (L === 10 ? 7000 : 3400), actors, props: props + bubble(S0, T + 1800, 1600, pick(['Das war für alle!', 'Noch Fragen?', 'Hehe. Alle erwischt.'], seed), 'small'), ouch, ko: null, cls: `k-spez sp${L}` };
  }
  if (s.kind === 'spezial') {
    // v2.19 (Alp: „Spezialattacke – wesentlich spektakulärer, die Figur lädt sich auf, leuchtet in der Farbe der Waffe und führt dann ihren übertriebenen Angriff aus“)
    const L = Math.max(0, Math.min(10, s.lvl | 0)); const k = Math.max(0.6, Math.min(1.45, Number(s.k) || 1));
    const COL = ['#FFFFFF', '#FFE45C', '#7CC8FF', '#FF7A1F', '#C04CFD', '#2E7BFF', '#FFD400', '#39FF6A', '#FF3CE0', '#FF2A00', '#9B4DFF'][L];
    const ks = `--k:${k};--gc:${COL};`; const kb = `--k:${(k * 1.7).toFixed(2)};--gc:${COL};`; // v2.19.3 (Alp: „übertriebener und größer“): Einschläge 1,7× so groß
    const S0 = `seat:${from}`, S = `seat:${to}`, F = `face:seat:${to}`, HD = `head:seat:${to}`, N = `near:${to}`;
    const C = 1700; // Aufladen
    const say = (t0, d, lines) => bubble(S, t0, d, pick(lines, seed, 1), 'small');
    const FL = (cls) => `<svg class="spfl ${cls}" viewBox="0 0 60 70"><path class="f1" d="M8 70C2 52 10 40 14 30c2 10 6 12 8 14 0-12 6-24 12-34 2 14 10 22 12 34 2-6 4-10 4-16 6 10 8 22 6 42z"/><path class="f2" d="M16 70c-4-12 2-20 6-26 1 6 4 8 6 10 0-8 4-14 8-20 2 10 8 14 8 24 2-4 3-6 3-10 4 8 4 14 2 22z"/><path class="f3" d="M24 70c-2-6 1-10 4-14 1 4 3 5 4 6 1-4 2-7 5-10 1 6 4 8 4 12 1-2 2-3 2-5 2 4 2 8 1 11z"/></svg>`;
    const charge = free('spcharge', S0, 0, C + 300, '<i></i><i></i><i></i><b></b>', { style: ks }) + bubble(S0, 250, 1300, pick(s.auto ? ['So billig? Das muss gefeiert werden!', 'Danke für das Schnäppchen!', 'Für ein Butterbrot!', 'Zu billig – das tut weh!'] : ['Jetzt wird’s ernst!', 'Volle Kraft!', 'Spürst du das?', 'Das wird gewaltig!', 'Ich lade auf …'], seed), 'small')
      + free('spname', 'midx:0,-30', C - 300, 1300, ['FUNKENSTURM!', 'SUPERSTROM!', 'EISZEIT!', 'FEUERSPRUNG!', 'SCHATTENSTICH!', 'BLAUER WIRBEL!', 'DONNERSTURZ!', 'TODESLASER!', 'PLASMAREGEN!', 'HÖLLENTOR!', 'URKNALL!'][L], { style: ks });
    const pay = s.auto ? free('sppay', `head:${S0}`, 150, 1800, 'SCHNÄPPCHEN!', { style: ks }) : ''; // v2.19.3: Spezialattacke kostet nichts mehr pro Einsatz
    const dark = free('spdark', 'midx:0,0', 0, C + 500, '<i></i>', { style: ks });
    const revenge = (t) => say(t, 1700, ['Das gibt Rache!', 'Na warte!', 'Das merk ich mir!', 'Das zahl ich dir heim!']);
    const T = C + 650; // Einschlag
    let track, props = '', ko = null, ms = 6400, ouch = [[to, T, T + 2600]];
    const home = (t) => [[t, N, 'walk'], [t + 900, 'seat', 'stand']];
    const boom = (t, at = S) => free('spflash', 'midx:0,0', t, 450, '<i></i>', { style: ks }) + free('spshock big', at, t, 1100, '<i></i><i></i><i></i>', { style: kb }) + free('spcrater', at, t, 3600, '<i></i>', { style: kb }) + free('spdebris', at, t, 1300, '<i></i><i></i><i></i><i></i><i></i><i></i>', { style: kb });
    // v2.19.5 (Alp: „Flammen müssen auf dem gegnerischen Charakter sein, nicht zu weit drunter“): Flammen sitzen auf der Figur (Gesicht als Mitte)
    const fire = (t, at, cls, d = 3600) => at === S ? [-30, 0, 30].map((dx, n) => free('spflames on', F, t + n * 90, d - n * 90, FL(cls), { dx, style: kb })).join('')
      : free('spflames', at, t, d, FL(cls), { style: ks }); // am Einschlagsort eine kleinere Flamme
    if ([2, 3, 6, 9].includes(L)) { // Sprungangriff
      track = [[0, 'seat', 'charge'], [C, 'seat', 'leap'], [T, N, 'slam'], [T + 350, N, 'stand'], ...home(T + 2200)];
      props += boom(T, S) + boom(T, N) + free('tbang big', `head:${F}`, T + 50, 1200, L === 6 ? 'KRAWUMM!' : L === 2 ? 'KLIRR!' : L === 9 ? 'HÖLLENTOR!' : 'WUMMS!');
      if (L === 2) props += free('wfreeze', S, T, 3600, '<i></i>', { style: kb }) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => free('spice', S, T + n * 40, 3300, '<i></i>', { style: `${kb}--a:${-100 + n * 25}deg` })).join('') + [0, 1, 2, 3, 4].map((n) => free('spice', N, T + n * 50, 3000, '<i></i>', { style: `${kb}--a:${-60 + n * 30}deg` })).join('') + say(T + 900, 1700, ['Ich bin ein Eiswürfel!', 'K-k-kalt!!', 'Taut mich auf!']);
      if (L === 3 || L === 9) props += fire(T, S, L === 9 ? 'h' : '') + fire(T + 120, N, L === 9 ? 'h' : '', 3200) + free('spchar', S, T, 3600, '<i></i>', { style: kb }) + say(T + 900, 1700, L === 9 ? ['Die Hölle!', 'ICH BRENNE!', 'Feuerwehr!!'] : ['HEISS! HEISS!', 'Mein Fell!', 'Wasser! Wasser!']);
      if (L === 9) props += free('w9pillar', S, T - 100, 2800, '<i></i><b></b>', { style: kb }) + free('w9pillar', N, T, 2600, '<i></i><b></b>', { style: kb });
      if (L === 6) { props += [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => free('wbolt6', `head:${n % 2 ? N : S}`, T - 260 + n * 110, 560, BOLT, { dx: (n % 3 - 1) * 34, style: kb })).join('') + free('spchar', S, T, 3800, '<i></i>', { style: kb }) + free('wko', S, T + 1600, 7000, '<b>K.O.</b><span>💫</span><em>Z</em><em>z</em><em>z</em>', { style: ks }); ko = [to, T + 1500, T + 8600]; ms = 10000; ouch = [[to, T, T + 8600]]; }
    } else if (L === 4) { // hinterhältig: anschleichen, von hinten zustechen
      track = [[0, 'seat', 'charge'], [C, 'seat', 'sneak'], [T + 400, N, 'windup'], [T + 700, N, 'stand'], ...home(T + 2400)];
      props += free('spsmoke', S0, C, 900, '<i></i><i></i><i></i>', { style: ks }) + free('tbang big', `head:${F}`, T + 650, 1100, 'GIFTSTICH!') + boom(T + 650, S) + free('sptoxcloud', S, T + 650, 3600, '<i></i><i></i><i></i>', { style: kb }) + free('sptox', S, T + 650, 3400, '<i></i><i></i><i></i><i></i>', { style: kb }) + free('wdizzy', HD, T + 800, 3000, '💫', { style: kb })
        + bubble(S0, C + 100, 1100, pick(['Psst…', 'Schhh…', 'Hehehe…'], seed), 'small') + say(T + 1100, 1700, ['Hinterhältig!', 'Von HINTEN?!', 'Mir wird so grün…']);
      ouch = [[to, T + 700, T + 3600]];
    } else if ([0, 1, 5].includes(L)) { // Blitz-Sprint / Wirbel
      track = [[0, 'seat', 'charge'], [C, 'seat', L === 5 ? 'spin' : 'dash'], [C + 380, N, L === 5 ? 'spin' : 'windup'], [T + 500, N, 'stand'], ...home(T + 2000)];
      props += free('sptrail', S0, C, 700, '', { path: [S0, N], tt: [C, C + 380], style: ks }) + free('spburst', S, C + 400, 1300, '<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>', { style: kb }) + boom(C + 400, S) + free('tbang big', `head:${F}`, C + 420, 1100, L === 5 ? 'BLAUER WIRBEL!' : L === 1 ? 'SUPERSTROM!' : 'ZACK!') + (L === 1 ? free('wzap', F, C + 420, 2600, '<i></i><i></i><i></i>', { style: kb }) : '');
      if (L === 5) props += fire(C + 450, S, 'b', 3200) + fire(C + 520, N, 'b', 2900) + free('spchar', S, C + 450, 3200, '<i></i>', { style: kb });
      props += say(C + 1200, 1600, ['Was war DAS?', 'Zu schnell!', 'Autsch!!']);
      ouch = [[to, C + 420, C + 3200]];
    } else { // 7, 8, 10: schweben und vom Himmel herab
      track = [[0, 'seat', 'charge'], [C, 'seat', 'float'], [T + 2600, 'seat', 'stand']];
      props += free('spaura', S0, C, 3400, '<i></i>', { style: kb }) + boom(T, S) + specialHit(L, to, T, kb, seed, from); // v2.22: eigene Spezial-Treffer
      ko = [to, T + 2400, T + 9000]; ms = 11000; ouch = [[to, T, T + 9000]];
    }
    // v2.19 (Alp): der Getroffene fliegt durch die Luft und landet wieder auf seinem Platz; danach schwört er Rache
    const hitT = ouch[0][1], vic = [[0, 'seat', 'stand'], [hitT, 'seat', 'flyhit'], [hitT + 1100, 'seat', ko ? 'sad' : 'stand'], [ms, 'seat', 'stand']];
    props += ko ? '' : revenge(Math.min(ms - 1800, hitT + 2300));
    return { ms, actors: [{ pid: from, track }, { pid: to, track: vic }], props: dark + pay + charge + props, ouch, ko, cls: `k-spez sp${L}` };
  }
  if (s.kind === 'waffe2') {
    // v2.11 (Alp): „Waffen-Schaden +“ – Fernkampf vom Platz. v2.12: Figur zielt mit der echten Waffe, sagt einen Spruch,
    // dann kommt der Strahl aus der Waffenspitze und hält 2–3 s. Seltenheit (k) = dicker, länger, größerer Einschlag.
    const L = Math.max(0, Math.min(10, s.lvl | 0)); const k = Math.max(0.6, Math.min(1.45, Number(s.k) || 1)); const ks = `--k:${k};`;
    const W = s.ding ? `<svg class="wthrow-w" viewBox="62 16 68 146"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient></defs>${dingArt(s.ding)}</svg>` : '🗡️';
    const O = `hand:seat:${from}`, F = `face:seat:${to}`, S = `seat:${to}`, HD = `head:seat:${to}`;
    const FIRE = 1500; const BEAM = Math.round([0, 2000, 2200, 2400, 2600, 2800, 3000, 3000, 3100, 3200, 3400][L] * (0.8 + 0.2 * k));
    const ms = L >= 6 ? 14000 : FIRE + Math.max(1500, BEAM) + 2000;
    const actor = { pid: from, track: [[0, 'seat', 'stand'], [150, 'seat', 'windup'], [FIRE + Math.max(900, BEAM), 'seat', 'stand']] };
    const say = (t0, d, lines, n = 1) => bubble(S, t0, d, pick(lines, seed, n), 'small');
    const LINES = [['Fang!', 'Achtung, Bumerang!'], ['Bleib ganz ruhig…', 'Kleiner Stromschlag gefällig?'], ['Zeit für eine Abkühlung!', 'Bleib cool!'], ['Feuer frei!', 'Gleich wird’s heiß!'], ['Schau mal hier…', 'Ziel erfasst!'], ['Sag Tschüss!', 'Volle Ladung!'], ['Das war’s für dich!', 'Hasta la vista!'], ['Strahlung an!', 'Grün ist die Hoffnung!'], ['Plasma marsch!', 'Gleich knistert’s!'], ['Willkommen in der Hölle!', 'Brenn, Baby, brenn!'], ['Sieh die Sterne!', 'Ab ins Universum!']][L];
    const aimEnd = L ? FIRE + BEAM : FIRE + 200;
    // Waffe in der Hand, auf den Gegner gerichtet (Winkel misst theaterFx wie beim Strahl)
    const gun = L ? free(`waim wb${L}`, O, 150, aimEnd - 150, `<span class="wgun">${W}</span>`, { beam: F, style: ks }) : '';
    const shout = bubble(`seat:${from}`, 250, FIRE - 250, pick(LINES, seed));
    const charge = L ? free(`wcharge wb${L}`, O, 800, FIRE - 750, '<i></i>', { beam: F, lead: 56, style: ks }) : '';
    const COIL = [7, 8, 10].includes(L) ? '<b class="wcoil"></b><b class="wcoil c2"></b>' + [12, 34, 55, 78].map((x, n) => `<u class="wspark" style="--x:${x}%;--d:${n * .23}s;--r:${n % 2 ? 1 : -1}"></u>`).join('') : ''; // v2.22 (Alp: „wie ein starkes Kamehameha“): Blitze in der Gegenfarbe winden sich um den Strahl
    const beam = L ? free(`wbeam wb${L}${[7, 8, 10].includes(L) ? ' kame' : ''}${L === 8 ? ' twin' : ''}${L === 5 || L === 9 ? ' flame' : ''}${L === 9 ? ' hlaser' : ''}`, O, FIRE, BEAM, '<i></i>' + (L === 9 ? '<s></s>' : '') + COIL, { beam: F, lead: 56, style: ks + (L === 8 ? '--oy:-13px;' : '') }) + free(`wimpact wb${L}`, F, FIRE + 60, BEAM, '<i></i><i></i>', { style: ks }) : '';
    const T = FIRE + 120; // Treffer
    // v2.35 (Alp: „Steigerung von +1 bis +10 – Zusätze, nichts wegnehmen“): Stufen-Schicht über jedem Fernkampf-Angriff
    //  · Stufen-Stempel „+L“ am Angreifer (wächst mit der Stufe) · Funken fliegen den Strahl entlang (L Stück)
    //  · Druckwellen-Ringe am Ziel (1 bei +1…+3, 2 bei +4…+6, 3 bei +7…+9, 4 bei +10) · ab +6 Farbschein am Bildschirmrand, ab +8 Nachbeben
    const tier = !L ? '' : free(`wlvl wb${L}`, `head:seat:${from}`, 300, FIRE + 600, `<b>+${L}</b>`, { style: `--lv:${L};` })
      + Array.from({ length: L }, (_, n) => free(`wdot wb${L}`, O, FIRE + 40 + n * Math.round(BEAM * 0.55 / L), 520, '<i></i>', { path: [O, F], tt: [FIRE + 40 + n * Math.round(BEAM * 0.55 / L), FIRE + 460 + n * Math.round(BEAM * 0.55 / L)], style: ks + `--lv:${L};` })).join('')
      + Array.from({ length: Math.ceil(L / 3) }, (_, n) => free(`wring wb${L}`, F, T + n * 260, 1100, '<i></i>', { style: ks + `--lv:${L};` })).join('')
      + (L >= 6 ? free(`wvig wb${L}`, 'midx:0,0', FIRE, BEAM + 300, '<i></i>', { style: `--lv:${L};` }) : '')
      + (L >= 8 ? [0, 1].map((n) => free(`wring wb${L} big`, F, T + BEAM - 200 + n * 300, 1300, '<i></i>', { style: ks + `--lv:${L};` })).join('') : '');
    let props = shout + gun + charge + beam + tier, ouch = [[to, T, T + BEAM + 1200]];
    if (L === 0) props = shout + free('wthrow boom', O, FIRE - 100, 1500, W, { path: [O, F, O], tt: [FIRE - 100, FIRE + 450, FIRE + 1300] }) + free('tbang', `head:${F}`, FIRE + 450, 700, 'KLONK!') + say(FIRE + 900, 1200, ['Aua! Von da drüben?!', 'Bumerang?!', 'Hey!']);
    else if (L === 1) props += free('wzap', F, T, BEAM + 400, '<i></i><i></i><i></i>', { style: ks }) + say(T + 700, 1500, ['Bzzzzzt!', 'Meine Haare!', 'Ferngesteuert?!']);
    else if (L === 2) props += free('wfreeze', S, T + 300, BEAM + 1500, '<i></i>', { style: ks }) + free('tsweat', HD, T + 500, 2400, '🥶') + say(T + 1000, 1500, ['Br-br-brrr…', 'Eiszeit!', 'Ich spür nix mehr…']);
    else if (L === 3) props += free('wburn', S, T, BEAM + 1300, '<i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i>', { style: ks }) + free('wsmoke', HD, T + BEAM, 1600, '💨') + say(T + 600, 1500, ['Flammenwerfer?!', 'HEISS! HEISS!', 'Wasser!!']);
    else if (L === 4) props += free('wdizzy', HD, T + 200, BEAM + 1500, '💫', { style: ks }) + free('wpuke', F, T + BEAM - 400, 1900, '🤢<i></i><i></i><i></i>', { style: ks }) + say(T + 700, 1500, ['Mir ist schlecht…', 'Alles dreht sich…', 'Wo bin ich?']);
    else if (L === 5) props += free('wtorn l', S, T + 100, BEAM + 1200, '<i></i>', { style: ks }) + free('wtorn r', S, T + 250, BEAM + 1100, '<i></i>', { style: ks }) + free('wburn blue', S, T, BEAM + 1400, '<i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i><i>🔥</i>', { style: ks }) + say(T + 900, 1500, ['Blaues Feuer?!', 'Das ist unfair!', 'AAAAH!']);
    else if (L >= 7) { // v2.22 (Alp: „die Angriffe müssen sich unterscheiden“): Fernkampf ab +7 eigene Geschosse – die alten Treffer bleiben beim Nahkampf
      const kb = `--k:${(k * 1.3).toFixed(2)};`; const KO = (t) => free('wko', S, t, 14000 - t, '<b>K.O.</b><span>💫</span><em>Z</em><em>z</em><em>z</em>', { style: ks });
      if (L === 7) { props = shout + gun + charge + tier + [0, 1, 2, 3, 4].map((n) => free('flarrow', O, FIRE + n * 160, 520, '<i></i>', { path: [O, F], tt: [FIRE + n * 160, FIRE + n * 160 + 380], style: ks })).join('')
        + [0, 1, 2, 3, 4].map((n) => free('spexplo e6 tox', F, FIRE + 380 + n * 160, 900, '<i></i><i></i><i></i>', { dx: (n - 2) * 9, style: '--q:6;' })).join('')
        + free('sptoxcloud', S, T + 600, 3400, '<i></i><i></i><i></i>', { style: kb }) + free('tbang big', `head:${F}`, T + 500, 1000, 'GIFTPFEILE!') + say(T + 1400, 1600, ['Fünf Stück?!', 'Ich bin ein Nadelkissen!', 'Mir wird so grün…']); }
      else if (L === 8) { props += free('wbeam wb8 twin kame', O, FIRE + 40, BEAM, '<i></i>' + COIL, { beam: F, lead: 56, style: ks + '--oy:13px;--cc:#39FF6A;' }) /* v2.33.2 (Alp): beide Plasma-Strahlen mit Gegenfarben-Blitzen, nebeneinander */ + free('plball burst', F, T + BEAM - 500, 1200, '<i></i><b></b>', { style: kb })
        + free('tbang big', `head:${F}`, T + 150, 1000, 'PLASMA-KANONE!') + say(T + BEAM + 300, 1600, ['Ich bin neon!', 'Alles kribbelt!', 'Das war eine KANONE?!']); }
      else if (L === 9) { props += [0, 1].map((n) => free('spexplo e10', S, T + 300 + n * 520, 1200, '<i></i><i></i><i></i><b></b><b></b><b></b><b></b>', { style: '--q:10;' })).join('') /* v2.34.1 (Alp): +9 Höllenlaser – Laser-Kern im Flammenstrahl */
        + free('spflames on', F, T + 400, 3000, FLAME_SVG('h'), { style: kb }) + free('spchar', S, T + 400, 3000, '<i></i>', { style: kb }) + free('tbang big', `head:${F}`, T + 150, 1000, 'HÖLLENLASER!') + say(T + BEAM + 300, 1600, ['Laser UND Feuer?!', 'Ich bin ein Grillwürstchen!', 'FEUERWEHR!!']); }
      else { props = shout + gun + charge + tier + free('flsky', 'midx:0,0', FIRE - 200, BEAM + 900, '<i></i>', { style: ks }) + [0, 1, 2, 3, 4, 5].map((n) => free('flcomet cosmic', F, FIRE + n * 220, 600, '<i></i><b></b>', { dx: (n % 3 - 1) * 26, style: kb })).join('')
        + [0, 1, 2, 3, 4, 5].map((n) => free('spexplo e11 cosmic', S, FIRE + 560 + n * 220, 1000, '<i></i><i></i><i></i>', { dx: (n % 3 - 1) * 26, style: '--q:11;' })).join('')
        + free('tbang big', `head:${F}`, T + 700, 1100, 'KOMETENHAGEL!') + say(T + BEAM + 200, 1600, ['Der Himmel fällt runter!', 'Sternschnuppen?! AUA!', 'Ich wünsch mir … Ruhe!']); }
      props += KO(T + BEAM + 400); ouch = [[to, T, 14000]]; }
    else {
      props += free('wflash', S, T, 700, '') + free('wflash', S, T + BEAM - 500, 700, '') + [0, 1, 2, 3, 4, 5, 6, 7].map((n) => free('wbolt6', `head:${S}`, T + n * Math.round(BEAM / 8), 520, '<svg viewBox="0 0 30 90"><path d="M18 0L4 44h10L8 90 28 34H17L24 0z" fill="#FFD400" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/></svg>', { dx: ((n * 37) % 7 - 3) * 14, style: ks })).join('')
        + free('tbang', `head:${F}`, T + 200, 1000, 'KRAWUMM!') + free('tbang', `head:${F}`, T + BEAM - 600, 900, 'BOOOM!') + bubble(S, T + BEAM, 1500, pick(['BUHUUUU! 😭', 'Waaaah! Mamaaa!', 'Das war zu viel… 😭'], seed, 1), 'small')
        + free('wko', S, T + BEAM + 400, 14000 - (T + BEAM + 400), '<b>K.O.</b><span>💫</span><em>Z</em><em>z</em><em>z</em>', { style: ks });
      ouch = [[to, T, 14000]];
    }
    return { ms, actors: [actor], props, ouch, ko: L >= 6 ? [to, T + BEAM + 400, 14000] : null };
  }
  if (s.kind === 'pfaend') {
    // v0.65 Zwangsversteigerung: mit Gerichtsvollzieher-Hut hin, Kuckuck-Siegel aufs Tier, Hammer, zurück (≈ 3 s, dann wird geboten)
    return {
      ms: 3200,
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [80, 'seat', 'walk'], [900, `near:${to}`, 'windup'], [1150, `near:${to}`, 'stand'], [2150, `near:${to}`, 'walk'], [3050, 'seat', 'stand']], inner: tp('ahat', 0, 3200, '<i></i>') }],
      props: free('tseal', `face:seat:${to}`, 1100, 2100, '<b>⚖</b><small>GEPFÄNDET</small>')
        + free('tbang', `head:near:${to}`, 1120, 600, 'KLONK!')
        + bubble(`near:${to}`, 1300, 900, pick(['Im Namen des Gesetzes!', 'Das wird versteigert!', 'Pfändung!'], seed)),
      ouch: [[to, 1150, 2200]],
    };
  }
  if (s.kind === 'einspruch') {
    // v0.65 Einspruch: Gerichtsvollzieher kommt, Opfer hält das Schild hoch, Vollzieher zieht beleidigt ab
    return {
      ms: 3600,
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [80, 'seat', 'walk'], [900, `near:${to}`, 'stand'], [1500, `near:${to}`, 'sad'], [2400, `near:${to}`, 'walk'], [3400, 'seat', 'stand']], inner: tp('ahat', 0, 3600, '<i></i>') }],
      props: free('tshield', `face:seat:${to}`, 1000, 1800, '🛡️')
        + bubble(`seat:${to}`, 1050, 1300, 'EINSPRUCH!')
        + bubble(`near:${to}`, 1700, 800, pick(['Na gut…', 'Mist!', 'Formfehler…'], seed), 'small'),
    };
  }
  if (s.kind === 'baum') {
    // alle in die Mitte, hinsetzen; Mischschale, Gras, Drehen, Anzünden, reihum weitergeben, zurück
    const ord = s.order && s.order.length ? s.order : [from];
    const i0 = Math.max(0, ord.indexOf(from));
    const ring = ord.map((_, k) => ord[(i0 + k) % ord.length]); // Starter zuerst
    const n = ring.length;
    const spot = (k) => `mid:${k}/${n}`;
    const roller = 0, bowlK = 1 % n, weedK = 2 % n;
    const SIT = 1250, LIGHT = 4700, PASS0 = 5000, HOLD = Math.round(1700 / n), BACK = 7000;
    const actors = ring.map((pid, k) => ({
      pid,
      track: [[0, 'seat', 'stand'], [80 + k * 110, 'seat', 'walk'], [SIT - 150 + k * 40, spot(k), 'sit'], [SIT + 200, spot(k), 'relax'], [BACK - 200, spot(k), 'stand'], [BACK + k * 60, spot(k), 'walk'], [BACK + 1000 + k * 60, 'seat', 'stand']],
    }));
    const passPath = []; const passT = [];
    for (let j = 0; j <= n; j++) { passPath.push(`hand:${spot((roller + j) % n)}`); passT.push(PASS0 + j * (HOLD + 160)); passPath.push(`hand:${spot((roller + j) % n)}`); passT.push(PASS0 + j * (HOLD + 160) + HOLD); }
    const smoke = ring.map((_, j) => [0, 1].map((m) => free('tsmoke', `head:${spot((roller + j) % n)}`, PASS0 + j * (HOLD + 160) + 200 + m * 260, 1500, '', { dx: 6 + m * 6, dy: 8 })).join('')).join('');
    const props = free('tbowl', 'midx:0,6', 1500, 3300, '<i></i>', { path: [`hand:${spot(bowlK)}`, 'midx:0,6', 'midx:0,6'], tt: [1500, 1900, 4600] })
      + free('tbag', `hand:${spot(weedK)}`, 2000, 1400, '🌿', { path: [`hand:${spot(weedK)}`, 'midx:0,-14', 'midx:0,-14', `hand:${spot(weedK)}`], tt: [2000, 2400, 3050, 3400] })
      + [0, 1, 2, 3, 4, 5, 6].map((k) => free('tcrumb', 'midx:0,-6', 2450 + k * 80, 500, '', { dx: (k % 3 - 1) * 5 })).join('')
      + free('tpaper', `hand:${spot(roller)}`, 3300, 1400, '<i></i>')
      + [0, 1, 2, 3].map((k) => free('tcrumb fly', 'midx:0,6', 3400 + k * 90, 450, '', { path: ['midx:0,6', `hand:${spot(roller)}`], tt: [3400 + k * 90, 3800 + k * 90] })).join('')
      + free('tjoint', `hand:${spot(roller)}`, 4300, BACK - 4300 - 150, '<i class="jtip"></i>', { path: passPath, tt: passT })
      + free('tflame', `hand:${spot(roller)}`, LIGHT - 200, 650, '🔥', { dx: 10, dy: -6 })
      + smoke
      + bubble(spot(roller), 3600, 1000, pick(['Ich dreh einen.', 'Schale her!', 'Ich bau.'], seed))
      + bubble(spot(weedK), 1950, 1000, pick(['Hab was dabei 🌿', 'Gras ist da!'], seed, 1))
      + bubble(spot(bowlK), 1450, 900, 'Schale!')
      + bubble(spot((roller + 1) % n), 6500, 900, pick(['Läuft bei uns.', 'Puuuh… 😌', 'Entspannt.'], seed, 2), 'small');
    return { ms: BACK + 1200 + n * 60, actors, props };
  }
  const D = s.delay || 0; // Jubel/Pleite: Start später (z. B. nach dem Ergebnis-Fenster)
  if (s.kind === 'cheer') {
    return {
      ms: D + 2400, cls: 'k-cheer',
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [D, 'seat', 'hop'], [D + 2300, 'seat', 'stand']], inner: `<b class="ameins" style="animation-delay:${D + 150}ms">Meins!</b>${[0, 1, 2, 3, 4, 5].map((k) => `<i class="aconf c${k}" style="animation-delay:${D + 100 + k * 40}ms"></i>`).join('')}` }],
      props: '',
    };
  }
  if (s.kind === 'kaching') {
    // v0.68 „Ka-ching!“ (Alp): wer Geld bekommt, dem regnen Münzen in den Kopf, Dollar-Glanz, Betrag + Kassen-Klingeln
    const amt = s.amount != null ? String(s.amount) : '';
    return {
      ms: D + 2600, cls: 'k-kaching',
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [D, 'seat', 'stand'], [D + 650, 'seat', 'hop'], [D + 1500, 'seat', 'stand'], [D + 2500, 'seat', 'stand']],
        inner: [0, 1, 2, 3, 4, 5].map((k) => `<i class="kcoin c${k}" style="animation-delay:${D + k * 110}ms"></i>`).join('')
          + `<b class="kching" style="animation-delay:${D + 620}ms">KA-CHING!</b>${amt ? `<b class="kamt" style="animation-delay:${D + 760}ms">${esc(amt)}</b>` : ''}`
          + [0, 1, 2, 3].map((k) => `<i class="kspark s${k}" style="animation-delay:${D + 640 + k * 90}ms">✦</i>`).join('') }],
      props: '',
    };
  }
  if (s.kind === 'pleite') {
    return {
      ms: D + 3300, cls: 'k-pleite',
      actors: [{ pid: from, track: [[0, 'seat', 'stand'], [D, 'seat', 'sad'], [D + 3200, 'seat', 'stand']], inner: `<i class="ptasche l" style="animation-delay:${D}ms"></i><i class="ptasche r" style="animation-delay:${D}ms"></i><i class="pstaub" style="animation-delay:${D}ms"></i>${[0, 1, 2].map((k) => `<i class="pmotte m${k}" style="animation-delay:${D + 700 + k * 260}ms">${s.moth || ''}</i>`).join('')}<b class="pstempel" style="animation-delay:${D + 500}ms">PLEITE!</b>` }],
      props: '',
    };
  }
  return null;
}

// Wann ist eine Figur nicht auf ihrem Platz? (Platz zeigt dann nichts – die Figur steht auf der Bühne)
export function sceneHtml(s, sc, figOf, meId) {
  // Bühne: Tisch wird kurz abgedunkelt, damit die Figuren gut zu sehen sind (nur bei Szenen mit Laufwegen)
  return sc.actors.map((a) => `<div class="actor ${sc.cls || ''} ${a.pid === meId ? 'mine' : ''}" data-actor="${esc(a.pid)}" data-track="${esc(JSON.stringify(a.track))}" data-ms="${a.end || sc.ms}"${a.end ? ' data-end="1"' : ''} aria-hidden="true">
    <div class="abody">${figOf(a.pid)}${a.inner || ''}</div></div>`).join('') + sc.props;
}

// ---------- Posen (innere Bewegung, Füße bleiben am Boden) ----------
const MOVE_POSES = ['leap', 'sneak', 'dash', 'spin'];
function poseFrames(pose, t0, t1) {
  const f = []; const step = (ms, a, b) => { let k = 0; for (let t = t0; t < t1; t += ms, k++) f.push([t, k % 2 ? b : a]); f.push([t1, 'none']); };
  switch (pose) {
    case 'walk': step(120, 'rotate(-9deg) translateY(0)', 'rotate(9deg) translateY(-5px)'); break; // wackeln wie eine Pappfigur
    case 'punch': step(85, 'translateX(-7px) rotate(-12deg)', 'translateX(7px) translateY(-6px) rotate(12deg)'); break;
    case 'laugh': step(105, 'rotate(-12deg) translateY(1px) scaleY(.96)', 'rotate(10deg) translateY(-4px) scaleY(1.03)'); break;
    case 'roll': step(140, 'translateY(-6px) rotate(84deg)', 'translateY(-10px) rotate(74deg)'); break; // vor Lachen am Boden
    case 'point': step(260, 'rotate(-6deg) translateY(-4px)', 'rotate(-2deg) translateY(0)'); break;
    case 'lean-l': step(300, 'rotate(-11deg) translateX(-3px)', 'rotate(-8deg) translateX(-2px) translateY(-2px)'); break; // zum Nachbarn rüberbeugen (tuscheln)
    case 'lean-r': step(300, 'rotate(11deg) translateX(3px)', 'rotate(8deg) translateX(2px) translateY(-2px)'); break;
    case 'whistle': step(380, 'rotate(-4deg)', 'rotate(4deg) translateY(-2px)'); break; // unschuldig pfeifen
    case 'windup': f.push([t0, 'rotate(-14deg) translateX(-4px)'], [t1, 'rotate(10deg) translateX(6px)']); break; // ausholen
    case 'hop': step(230, 'translateY(-16px) scaleY(1.05)', 'translateY(0) scaleY(.94)'); break;
    case 'pat': step(220, 'rotate(7deg) translateY(-4px)', 'rotate(2deg) translateY(0)'); break;
    case 'sit': f.push([t0, 'translateY(10px) scaleY(.84)'], [t1, 'translateY(12px) scaleY(.82)']); break;
    case 'relax': step(650, 'translateY(12px) scaleY(.82) rotate(-4deg)', 'translateY(12px) scaleY(.82) rotate(4deg)'); f.pop(); f.push([t1, 'translateY(12px) scaleY(.82)']); break;
    case 'sad': f.push([t0, 'rotate(-5deg) translateY(4px) scaleY(.93)'], [t1, 'rotate(-5deg) translateY(4px) scaleY(.93)']); break;
    // v2.19 Spezialattacke
    case 'charge': step(70, 'translateX(-2px) scale(1.02)', 'translateX(2px) scale(1.05)'); break; // zittert vor Kraft
    case 'leap': { const d = t1 - t0; f.push([t0, 'translateY(0) scaleY(.85)'], [t0 + d * .12, 'translateY(-40px) scaleY(1.1)'], [t0 + d * .5, 'translateY(-150px) rotate(-20deg) scale(1.15)'], [t0 + d * .85, 'translateY(-30px) rotate(10deg)'], [t1, 'translateY(0) scaleY(.8)']); break; }
    case 'sneak': step(260, 'translateY(10px) scaleY(.8) rotate(-4deg)', 'translateY(12px) scaleY(.78) rotate(4deg)'); break; // geduckt anschleichen
    case 'dash': f.push([t0, 'skewX(-20deg) scaleX(1.25)'], [t1, 'skewX(-20deg) scaleX(1.25)']); break; // Blitz-Sprint
    case 'spin': step(90, 'rotate(0deg)', 'rotate(180deg)'); break;
    case 'float': step(400, 'translateY(-34px) rotate(-3deg)', 'translateY(-42px) rotate(3deg)'); break;
    case 'flyhit': { const d = t1 - t0; f.push([t0, 'translateY(0) rotate(0)'], [t0 + d * .35, 'translateY(-110px) rotate(-260deg) scale(1.1)'], [t0 + d * .7, 'translateY(-40px) rotate(-520deg)'], [t0 + d * .88, 'translateY(4px) rotate(-720deg) scaleY(.8)'], [t1, 'translateY(0) rotate(-720deg)']); break; } // v2.19: weggeschleudert
    case 'slam': f.push([t0, 'translateY(0) scaleY(.7) scaleX(1.2)'], [t1, 'none']); break;
    default: f.push([t0, 'none'], [t1, 'none']);
  }
  return f;
}

// ---------- Messen + Abspielen (nach jedem Zeichnen) ----------
function stageOf(root) {
  const stage = root.querySelector('#stage');
  if (!stage) return null;
  const sr = stage.getBoundingClientRect(); const sc = sr.width / stage.offsetWidth || 1;
  return { stage, sr, sc, W: stage.offsetWidth, H: stage.offsetHeight };
}
function seatFeet(root, S, pid) {
  const me = root.dataset.me;
  let el = null;
  if (pid === me) el = root.querySelector('.meplate .mefig > :not(i):not(.ouchh):not(.ouchs)');
  else el = root.querySelector(`.prow[data-pid="${CSS.escape(pid)}"] .seatfig > div`);
  if (!el) return { x: S.W / 2, y: S.H - 20, s: 0.6 };
  const r = el.getBoundingClientRect();
  return { x: (r.left + r.width / 2 - S.sr.left) / S.sc, y: (r.bottom - S.sr.top) / S.sc, s: Math.max(0.3, (r.height / S.sc) / FIG_H) };
}
function midCenter(root, S) {
  const c = root.querySelector('.tcenter');
  if (c) { const r = c.getBoundingClientRect(); return { x: S.W / 2, y: (r.top + r.height * 0.5 - S.sr.top) / S.sc + 70 }; }
  return { x: S.W / 2, y: S.H * 0.62 };
}
export function placePoint(root, S, place, actorPid) {
  if (place.startsWith('head:')) { const p = placePoint(root, S, place.slice(5), actorPid); return { ...p, y: p.y - FIG_H * p.s - 6 }; }
  if (place.startsWith('face:')) { const p = placePoint(root, S, place.slice(5), actorPid); return { ...p, y: p.y - FIG_H * p.s * 0.78 }; }
  if (place.startsWith('hand:')) { const p = placePoint(root, S, place.slice(5), actorPid); return { ...p, y: p.y - FIG_H * p.s * 0.42 }; }
  if (place === 'seat') return seatFeet(root, S, actorPid);
  if (place.startsWith('seat:')) return seatFeet(root, S, place.slice(5));
  if (place.startsWith('near:')) {
    const t = seatFeet(root, S, place.slice(5)); const c = midCenter(root, S);
    let dx = c.x - t.x, dy = (c.y - t.y) * 0.35; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const off = FIG_W * t.s * 1.05 + 14;
    let x = t.x + dx * off, y = t.y + dy * off + (t.y < S.H * 0.35 ? 34 * t.s : 0);
    x = Math.max(FIG_W * t.s / 2 + 4, Math.min(S.W - FIG_W * t.s / 2 - 4, x));
    return { x, y, s: t.s };
  }
  if (place.startsWith('mid:')) {
    // Sitzkreis um den Stapel wie um ein Lagerfeuer: links und rechts im Bogen, keiner steht mitten auf dem Stapel
    const [k, n] = place.slice(4).split('/').map(Number); const c = midCenter(root, S);
    const ARC = { 1: [[0, 0]], 2: [[-70, 0], [70, 0]], 3: [[-165, -2], [-85, 26], [125, 14]], 4: [[-180, -6], [-98, 24], [98, 24], [180, -6]] };
    const [dx, dy] = (ARC[n] || ARC[4])[k % (ARC[n] || ARC[4]).length];
    return { x: c.x + dx, y: c.y + dy, s: MID_SCALE };
  }
  if (place.startsWith('midx:')) { const [dx, dy] = place.slice(5).split(',').map(Number); const c = midCenter(root, S); return { x: c.x + dx, y: c.y + dy, s: MID_SCALE }; }
  return { x: S.W / 2, y: S.H / 2, s: MID_SCALE };
}

const QUAKED = new Set();
function quakeFx(root, S) {
  root.querySelectorAll('.tquake').forEach((q) => {
    const at = Number(q.closest('[data-fxat]')?.dataset.fxat) || 0; if (!at) return;
    const t = Number(q.dataset.qt) || 0, L = Math.max(0, Math.min(12, Number(q.dataset.ql) || 0)), key = `${at}:${t}`;
    if (QUAKED.has(key)) return; QUAKED.add(key); if (QUAKED.size > 60) QUAKED.delete(QUAKED.values().next().value);
    const wait = at + t - Date.now(); if (wait < -150) return; // schon vorbei (z. B. nach Neuladen)
    try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch { /* egal */ }
    const wrap = q.closest('[data-fxat]');
    setTimeout(() => {
      const st = document.querySelector('#stage'); if (!st) return;
      if (q.dataset.hs && wrap && wrap.isConnected) { // v2.19: kurzer „Hit-Stop“ (fast Standbild) beim Einschlag der Spezialattacke
        let an = []; try { an = wrap.getAnimations({ subtree: true }); an.forEach((a) => { a.playbackRate = .08; }); } catch { /* egal */ }
        setTimeout(() => an.forEach((a) => { try { a.playbackRate = 1; } catch { /* egal */ } }), 300);
      }
      const a = 3 + L * 1.6, ms = 420 + L * 90, n = 8 + Math.round(L * .9), kf = []; // v2.19.3: kräftiger
      try { if (navigator.vibrate) navigator.vibrate(L >= 10 ? [120, 40, 160, 40, 220] : L >= 6 ? [90, 40, 140] : [40 + L * 12]); } catch { /* iPhone kann nicht vibrieren */ }
      for (let i = 0; i <= n; i++) { const f = 1 - i / n, r = a * f * (i % 2 ? 1 : -1); kf.push({ translate: i === n ? '0 0' : `${(r).toFixed(1)}px ${(a * f * (Math.random() - .5) * 1.2).toFixed(1)}px` }); }
      try { st.animate(kf, { duration: ms, easing: 'ease-out' }); } catch { /* ältere Browser */ }
      if (L >= 8) { const fl = document.createElement('div'); fl.className = 'tquakeflash'; fl.style.setProperty('--ql', L); st.appendChild(fl); setTimeout(() => fl.remove(), 500); }
    }, Math.max(0, wait));
  });
}
const FLAG_UNTIL = {};
function htmlFlag(cls, a, b) { // Klasse an <html> von jetzt+a bis jetzt+b (überlappende Szenen verlängern nur)
  if (b <= 0) return; const until = Date.now() + b; FLAG_UNTIL[cls] = Math.max(FLAG_UNTIL[cls] || 0, until);
  setTimeout(() => { if (Date.now() < (FLAG_UNTIL[cls] || 0)) document.documentElement.classList.add(cls); }, Math.max(0, a));
  setTimeout(() => { if (Date.now() >= (FLAG_UNTIL[cls] || 0) - 5) document.documentElement.classList.remove(cls); }, b + 10);
}
export function theaterFx(root) {
  const S = stageOf(root);
  if (!S) return;
  quakeFx(root, S);
  // v2.19.5 (Alp: „es wird nur ein Rechteck dunkel, außen bleibt hell“): beim Aufladen auch alles um das Spielfeld herum abdunkeln
  // v2.22.2 (Alp: „das muss alles immer Vollbild sein“): Effekte dürfen während der Szene über den Spieltisch hinaus bis an den Bildschirmrand;
  // Schalter liegen an <html>, damit sie ein Neuzeichnen des Tisches überstehen
  root.querySelectorAll('.tprop').forEach((el) => {
    if (el._fullSet) return; el._fullSet = true;
    const at = Number(el.closest('[data-fxat]')?.dataset.fxat) || Date.now(); const t0 = parseFloat(el.style.getPropertyValue('--t0')) || 0, d = parseFloat(el.style.getPropertyValue('--d')) || 2000;
    const a = at + t0 - Date.now(), b = at + t0 + d + 150 - Date.now(); if (b <= 0) return;
    htmlFlag('tfull', a, b);
    if (el.classList.contains('spdark')) htmlFlag('tdim', a, at + t0 + d * .8 - Date.now());
  });
  // v2.19.3 (Alp: „die Figur bleibt stehen und eine zweite Version läuft hin“): solange eine Figur unterwegs ist, ihren Platz sicher leeren
  root.querySelectorAll('.actor[data-actor]').forEach((el) => {
    const pid = el.dataset.actor; const seat = root.querySelector(`[data-seatpid="${CSS.escape(pid)}"]`); if (!seat) return;
    const at = Number(el.closest('[data-fxat]')?.dataset.fxat) || Date.now(); const end = at + (Number(el.dataset.ms) || 3000);
    if (Date.now() >= end) return;
    seat.classList.add('tout'); clearTimeout(seat._tout); seat._tout = setTimeout(() => seat.classList.remove('tout'), end - Date.now() + 30);
  });
  root.querySelectorAll('.actor[data-track]').forEach((el) => {
    let track; try { track = JSON.parse(el.dataset.track); } catch { return; }
    const ms = Number(el.dataset.ms) || track[track.length - 1][0] || 1000;
    const pid = el.dataset.actor;
    const pts = track.map(([t, place]) => ({ t, ...placePoint(root, S, place, pid) }));
    el.style.left = '0px'; el.style.top = '0px';
    const tf = (p) => `translate(${Math.round(p.x - FIG_W / 2)}px, ${Math.round(p.y - FIG_H)}px) scale(${p.s.toFixed(3)})`;
    const kf = pts.map((p) => ({ transform: tf(p), offset: Math.min(1, p.t / ms) }));
    if (kf[0].offset > 0) kf.unshift({ transform: kf[0].transform, offset: 0 });
    if (kf[kf.length - 1].offset < 1) kf.push({ transform: kf[kf.length - 1].transform, offset: 1 });
    // Tiefe: wer weiter unten steht, ist vorn
    el.style.zIndex = String(40 + Math.round(Math.max(...pts.map((p) => p.y)) / 10));
    // innere Bewegung: laufen, wenn sich der Ort ändert, sonst die Pose
    const inner = [];
    for (let i = 0; i < track.length; i++) {
      const t0 = track[i][0], t1 = i + 1 < track.length ? track[i + 1][0] : ms;
      if (t1 <= t0) continue;
      const moving = i + 1 < track.length && track[i + 1][1] !== track[i][1];
      inner.push(...poseFrames(moving ? (MOVE_POSES.includes(track[i][2]) ? track[i][2] : 'walk') : track[i][2], t0, t1)); // v2.19: Sprung/Schleichen/Sprint behalten ihre Pose
    }
    const ikf = []; let last = -1;
    for (const [t, transform] of inner) { const off = Math.min(1, Math.max(0, t / ms)); if (off < last) continue; ikf.push({ transform, offset: off }); last = off; }
    if (!ikf.length || ikf[0].offset > 0) ikf.unshift({ transform: 'none', offset: 0 });
    if (ikf[ikf.length - 1].offset < 1) ikf.push({ transform: 'none', offset: 1 });
    try {
      el.animate(kf, { duration: ms, fill: 'both', easing: 'linear' });
      const body = el.querySelector('.abody'); if (body) body.animate(ikf, { duration: ms, fill: 'both', easing: 'linear' });
      if (el.dataset.end) el.animate([{ visibility: 'visible' }, { visibility: 'hidden' }], { duration: ms, fill: 'forwards', easing: 'step-end' }); // v2.22.2: früher zurück am Platz
    } catch { /* ältere Browser: Figur steht einfach */ }
  });
  root.querySelectorAll('.tprop[data-tpos]').forEach((el) => {
    const dx = Number(el.dataset.tdx) || 0; let dy = Number(el.dataset.tdy) || 0;
    const p = placePoint(root, S, el.dataset.tpos, '');
    // v2.11: Effekte, die nach oben wachsen (Blitze, Tornados, Flammen), bei Plätzen ganz oben nicht abschneiden
    if (/\b(wbolt6|wtorn|wburn|wdizzy|wflash|wtox|w9pillar|w8hit|w10portal)\b/.test(el.className) && p.y + dy < 74) dy = 74 - p.y;
    el.style.left = `${Math.round(p.x + dx)}px`; el.style.top = `${Math.round(p.y + dy)}px`;
    // nie über den Rand hinaus (Sprechblasen über Plätzen ganz oben/links/rechts)
    const tin = el.querySelector('.tin');
    if (el.dataset.tbeam) { // v2.11: Strahl vom Platz quer über den Tisch
      const q = placePoint(root, S, el.dataset.tbeam, '');
      const ang = Math.atan2(q.y - p.y - dy, q.x - p.x - dx); const lead = Number(el.dataset.tlead) || 0; // lead: Strahl beginnt an der Waffenspitze
      if (lead) { el.style.left = `${Math.round(p.x + dx + Math.cos(ang) * lead)}px`; el.style.top = `${Math.round(p.y + dy + Math.sin(ang) * lead)}px`; }
      el.style.setProperty('--bl', `${Math.max(0, Math.round(Math.hypot(q.x - p.x - dx, q.y - p.y - dy) - lead))}px`);
      el.style.setProperty('--ba', `${(ang * 180 / Math.PI).toFixed(1)}deg`);
    }
    if (tin && !el.dataset.tpath && !el.dataset.tbeam && !/\b(spflames|spexplo|spflash|spdark|spshock|spcrater|spdebris|spchar|sptoxcloud|sptox|spice|spburst|spaura|spcharge|w9pillar|wfreeze|flstorm|flacid|megaboom|blackhole|flblizzard|flsky|supernova|bigbang|nuke|plball|flrain|flwave)\b/.test(el.className)) { // v2.19.5: große Effekte bleiben auf der Figur (nicht nach unten schieben)
      const r = tin.getBoundingClientRect(); const L = (r.left - S.sr.left) / S.sc, T = (r.top - S.sr.top) / S.sc, Rr = (r.right - S.sr.left) / S.sc;
      let mx = 0, my = 0;
      if (L < 4) mx = 4 - L; else if (Rr > S.W - 4) mx = S.W - 4 - Rr;
      if (T < 14) my = 14 - T;
      if (mx || my) { el.style.left = `${Math.round(p.x + dx + mx)}px`; el.style.top = `${Math.round(p.y + dy + my)}px`; }
    }
    if (el.dataset.tpath && el.animate) {
      const path = el.dataset.tpath.split('>').map((pl) => placePoint(root, S, pl, ''));
      const tt = el.dataset.tt.split(',').map(Number);
      const t0 = tt[0], dur = Math.max(1, tt[tt.length - 1] - t0);
      const kf = path.map((q, i) => ({ translate: `${Math.round(q.x - p.x)}px ${Math.round(q.y - p.y)}px`, offset: Math.min(1, Math.max(0, (tt[i] - t0) / dur)) }));
      for (let i = 1; i < kf.length; i++) if (kf[i].offset < kf[i - 1].offset) kf[i].offset = kf[i - 1].offset;
      try { el.animate(kf, { duration: dur, delay: t0, fill: 'both', easing: 'ease-in-out' }); } catch { /* egal */ }
    }
  });
}

// Wie lange ist pid in dieser Szene unterwegs (Platz leer)?
export function sceneOut(sc) { return sc.actors.map((a) => ({ pid: a.pid, from: 0, until: sc.ms })); }
