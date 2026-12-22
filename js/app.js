// Kuhhandel – Startseite, Lobby und Warteraum
import { snapScroll, restoreScroll } from './keepscroll.js';
import { hudRender, hudServer, hudSync, hudToggle, hudOn, hudMeasure, hudStats, hudFpsMin } from './perfhud.js';
import { pingToggle, pingOn } from './pingpill.js';
import { SUPABASE_URL, SUPABASE_KEY, PUSH_PUBLIC_KEY } from './config.js';
import { pauseClocks, isDuo, isBoerse, isTurbo, createGame, MIN_PLAYERS, MAX_PLAYERS, GameError, DONKEY_PAYOUTS, debugEnd, animalsOf, tradeTimerSec, logNo, startHandOf, START_HAND_MAX, NEWS_KINDS, NEWS_DEFAULT, newsCountsOf, NEWS_MAX } from '../src/engine.js';
import { renderGame, SEAT_COLORS, fitStage, miniCard, CALM_TYPES, calmFor, showBusy } from './game.js';
import { buildDemoState } from './demo.js';
import { botStep, whoMustAct, botDelay, PERSONAS, PERSONA_NAME } from './bots.js';
import { debugChips, debugPanel } from './debug.js';
import { audio, playSound, setVolume, hasVoice, SOUND_CATS, catLevel, setCatLevel, SOUND_LIST, oneLevel, setOneLevel, playOriginal } from './sounds.js';
import { refreshVoices, demoVoices, setSayings, sayLine, vline, setTable, setPeople, voicePrioOn, setVoicePrio } from './stimmen.js';
import { initStudio, studioBody, studioAction, closeStudio, myCount, studioDemo } from './studio.js'; // v2.38 Sprach-Studio
import { LINES as VOICE_LINES } from './stimmen.js';
// v2.49: welcher Satz im Sprach-Studio gehört zu diesem Sound? (nur wo Einsprechen Sinn macht – die Studio-Liste entscheidet)
const STUDIO_ALIAS = { muh: 't_kuh', iah: 't_esel', kikeriki: 't_hahn', grunz: 't_schwein', wuff: 't_hund', miau: 't_katze', maeh: 't_schaf', meck: 't_ziege', schnatter: 't_gans', wieher: 't_pferd', w_schrei1: 'schrei1', w_schrei: 'schrei2', w_schrei3: 'schrei3', w_schrei4: 'schrei4', batzen: 'batzen' };
const studioLineFor = (k) => [`fx_${k}`, STUDIO_ALIAS[k]].find((l) => l && VOICE_LINES.includes(l)) || null;
import { setMusicLevel, musicUpdate } from './music.js';
import { art } from './animals.js';
import { MODES, modeArt } from './modes.js';
import { haptic } from './haptics.js';
import { sceneScript } from './theater.js';
import { renderShop, SHOP_SAYINGS, SHOP_CUSTOM, SCENE_ITEM, SHOP_EMOTES, DUB } from './shop.js';
import { WHATS_NEW } from './whatsnew.js';
import { tutorialBody, TUT_STEPS } from './tutorial.js'; // v2.8 Tutorial (Börsen-Berta)
import { shopAvatar, shopAvatarHead, shopAvatarFull, SHOP_AVATARS, SHOP_AVATAR_CSS, SHOP_AVATAR_FULL_CSS } from './shopavatars.js';
import { dingArt, recipeList, RECIPES, RECIPE_NEED, BOX_ITEMS, RARITIES, BOX_PRICE, WAFFE_BOX_PRICE, BOX_SETS, setPrice, boxSetParts, setOf, fullOutfit, ENH, SALVAGE, LUCK_PRICE, LUCK_BIG_PRICE } from './outfits.js';
// v1.3 Startseite: Set-Name nur, wenn man das Set komplett trägt – sonst der eigene Name
function heroLabel(a) { const st = setOf(fullOutfit(a.id, shopMe.outfit || {})); return st ? (BOX_SETS[st]?.name || SHOP_AVATARS.find((x) => x.id === st)?.name || me?.name || '') : (me?.name || a.name); }
import { loadTheme, saveTheme, applyTheme, themeModal, PRESETS, SPECIAL_PRESETS, SHOP_DESIGNS, bgForTable, DEFAULT_THEME } from './theme.js';
import { scores, ANIMALS, ANIMAL_BY_ID, RAT, isSpecialCard, specialAnimal, ratCurrent, specialStage, specialTop, isMoneyCard, moneyValue, MONEY_VALUES, MAX_MONEY_CARDS, isNewsCard } from '../src/engine.js';

export const APP_VERSION = '2.69.0';
const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
const DEMO = params.get('demo'); // nur für Screenshots: ?demo=start oder ?demo=room

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* egal */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* egal */ } },
};

// Debug-Modus: ?debug=1 schaltet ihn auf diesem Gerät ein, ?debug=0 wieder aus
if (params.get('debug') === '1') store.set('kh_debug', '1');
if (params.get('debug') === '0') store.del('kh_debug');
const DEBUG = store.get('kh_debug') === '1';
let theme = loadTheme(store);
applyTheme(theme);
const perf = { n: 0, ms: 0, max: 0, slow: 0, state: () => ui.game?.state, apply: (st) => applyLocal(JSON.parse(JSON.stringify(st))) }; window.__khPerf = perf; // v2.31 Messung (Tests: Spielstände abspielen)
const dbg = { panel: false, viewAs: null, autoView: true, bots: false, fast: false, tempo: store.get('kh_bot_tempo') || 'echt', botAt: 0, botSeen: -1, errors: [], lastSync: null, reportText: '' };
const logError = (msg) => {
  dbg.errors.push(`${new Date().toISOString()} ${msg}`);
  if (dbg.errors.length > 30) dbg.errors.shift();
  if (!/^Regel:/.test(msg)) reportError(msg); // echte Fehler automatisch melden (Regel-Hinweise nicht)
};
// Fehler in Supabase speichern (Tabelle error_reports), höchstens 5 pro Sitzung, keine Doppelten
const reported = new Set();
function reportError(msg) {
  try {
    if (DEMO || !sb || !me.id || reported.size >= 5 || reported.has(msg)) return;
    reported.add(msg);
    const s = ui.game?.state;
    sb.from('error_reports').insert({
      version: APP_VERSION,
      message: String(msg).slice(0, 500),
      context: { screen: ui.screen, game: ui.game?.local ? 'testspiel' : ui.game?.id || null, phase: s?.phase || null, ua: navigator.userAgent.slice(0, 200) },
    }).then(() => {}, () => {});
  } catch { /* nie das Spiel stören */ }
}
// v2.32 Leistungsanzeige: an/aus; „📤“ schickt die Werte als Bericht (Tabelle error_reports, Nachricht „Leistung: …“)
function setPerfHud(on) {
  hudToggle(on, on && sb && !DEMO ? (s) => { try { sb.from('error_reports').insert({ version: APP_VERSION, message: `Leistung: ${s.fps} fps, ${s.jank} Ruckler (max ${s.worst} ms), Zeichnen ${s.renderAvg}/${s.renderMax} ms, Server ${s.serverAvg}/${s.serverMax} ms (${s.conflicts}× schneller), Sync ${s.syncAvg} ms`, context: { perf: s, screen: ui.screen, phase: ui.game?.state?.phase || null, players: ui.game?.players?.length || null, fx: document.documentElement.dataset.fx || null, ua: navigator.userAgent.slice(0, 200) } }).then(() => toast('Danke – Werte gespeichert.'), () => toast('Senden hat nicht geklappt.')); } catch { /* egal */ } } : null);
}
// v2.59 (Alp: Messabend): App-Schalter für alle Geräte (Tabelle app_flags, nur Admins ändern über admin_set_flag)
const flags = { perf: false, loaded: 0 };
async function loadFlags() {
  if (!sb || DEMO || !me?.id) return;
  flags.loaded = Date.now();
  try { const { data } = await sb.from('app_flags').select('key,value'); const f = Object.fromEntries((data || []).map((r) => [r.key, r.value])); flags.perf = !!(f.perf && f.perf.on); } catch { /* Tabelle fehlt noch → aus */ }
}
async function setFlag(key, value) {
  if (DEMO) { flags[key] = !!value.on; return render(); }
  const { error } = await sb.rpc('admin_set_flag', { p_key: key, p_value: value });
  if (error) return toast(`Hat nicht geklappt: ${error.message}`);
  flags[key] = !!value.on; render();
}
// Leistung messen (alle Handys): in Online-Partien still mitzählen und jede Minute einen Messwert in die Fehlerliste schreiben
let perfLastSend = 0; let perfWas = false;
setInterval(() => {
  if (me?.id && (!flags.loaded || Date.now() - flags.loaded > 5 * 60000)) loadFlags();
  const want = flags.perf && ui.screen === 'playing' && !!ui.game && !DEMO && !!sb; // v2.59: auch im Testspiel (context.game = „testspiel“)
  if (want !== perfWas) { hudMeasure(want); perfWas = want; perfLastSend = Date.now(); }
  if (!want || Date.now() - perfLastSend < 60000 || document.hidden) return;
  perfLastSend = Date.now();
  try {
    const s = hudStats(); const min = hudFpsMin();
    const dev = (navigator.userAgent.match(/iPhone OS [\d_]+|iPad; CPU OS [\d_]+|Android [\d.]+/) || ['?'])[0].replace(/_/g, '.');
    sb.from('error_reports').insert({ version: APP_VERSION, message: `Messung: ${s.fps} fps (min ${min}), ${s.jank} Ruckler (max ${s.worst} ms), Zeichnen ${s.renderAvg}/${s.renderMax} ms, Server ${s.serverAvg}/${s.serverMax} ms, Sync ${s.syncAvg} ms`.slice(0, 500),
      context: { perf: { ...s, fpsMin: min }, measure: true, dev, name: me.name || null, phase: ui.game?.state?.phase || null, players: ui.game?.players?.length || null, fx: document.documentElement.dataset.fx || null, w: innerWidth, h: innerHeight, dpr: devicePixelRatio, game: ui.game?.local ? 'testspiel' : ui.game?.id || null } }).then(() => {}, () => {});
  } catch { /* nie das Spiel stören */ }
}, 1000);
if (store.get('kh_ping') !== '0' && !params.get('noping')) setTimeout(() => pingToggle(true, !!DEMO), 0); // v2.54 standardmäßig an
if (params.get('perf')) setTimeout(() => setPerfHud(true), 0); // Screenshots/Tests
window.addEventListener('error', (e) => logError(`Fehler: ${e.message} (${e.filename}:${e.lineno})`));
window.addEventListener('unhandledrejection', (e) => logError(`Fehler: ${e.reason?.message || e.reason}`));

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const initial = (name) => esc((name || '?').trim().charAt(0).toUpperCase());

let sb = null;
let me = { id: null, name: store.get('kh_name') || '' };
let ui = { screen: 'start', editingName: !store.get('kh_name'), games: [], game: null, error: '' };
let lobbyChannel = null;
let auth = { mode: 'login', error: '', busy: false }; // Anmelde-Bildschirm
const profiles = new Map(); // Anmelde-ID → { name, animal, color }
// v0.48 Shop: eigener Kontostand/Käufe + gekaufte Avatare aller Mitspieler (Anmelde-ID → Avatar-ID)
const shopAvatars = new Map();
const shopOutfits = new Map(); // v0.91 user → Outfit { kopf, brust, beine, ding }
let shopTitles = new Map(); // v0.91 user → ['krone', 'rattenschwanz', 'geldregen']
const shopMe = { state: 'idle', balance: 0, owned: new Set(), active: null, freeLeft: 0, custom: '' };
const customSayings = new Map(); // v0.63: Konto-ID → eigener Spruch (Mitspieler) // state: idle | loading | ok | off (SQL noch nicht eingerichtet)
const SAYING_TEXTS = SHOP_SAYINGS.map((x) => x.text);
try { if (!document.getElementById('shop-avatar-runtime-css')) { const st = document.createElement('style'); st.id = 'shop-avatar-runtime-css'; st.textContent = SHOP_AVATAR_CSS + SHOP_AVATAR_FULL_CSS; document.head.append(st); } } catch {}
const reactions = new Map(); // angezeigt bei Platz → { text, from, until }
// v0.61 Admin-Fähigkeit „Verprügeln“: { from, to, at } – Animation läuft bei allen
const punches = [];
// v0.64 Figuren-Theater: Szenen zwischen den Figuren (für alle gleich, jeder sieht sie aus seiner Sicht)
const scenes = [];
let lastSceneAt = 0;
const SCENE_COOLDOWN = 9000;
const SCENE_OK = ['laugh', 'schleim', 'baum', 'verschwoerung', 'torte', 'waffe', 'waffe2', 'spezial', 'flaeche'];
// v2.48 (Alp): Attacken kosten Dublonen – gegen Spam (serverseitig in shop_pay_attack)
export const ATTACK_COST = { waffe: 1, waffe2: 2, spezial: 3, flaeche: 5 };
const WAFFE_COOLDOWN = 5000; let lastWaffeAt = 0; // v2.12.1 (Alp): Waffen-Angriffe alle 5 s
const sceneFromSeen = new Map(); // Schutz gegen Dauerfeuer von einem Gerät
let lastPunchAt = 0;
const PUNCH_COOLDOWN = 5000; // Alp: alle 5 s darf geprügelt werden
let lastReactAt = 0;
const PROFILE_COLORS = ['#C2570C', '#1D5FC2', '#B8285F', '#6D3FC0', '#0B7A68', '#B58A00', '#5B6770', '#8C3B2E'];
// EHRLICH: euer Insider – kommt als großer Spruch mit eigenem Ton
const EHRLICH = 'Ehrliches, männliches Angebot! 💪';
const UNEHRLICH = 'Unehrliches, unmännliches Angebot! 👎';
const REACT_EMOJI = ['😂', '👍', '👎', '😱', '🤑', '🙄', '🔥', '🐮', '😡', '😭', '🥳', '🤔', '😎', '🙏', '💀', '🤡']; // v0.88: mehr Emojis im 💬-Fenster
const REACTIONS = [EHRLICH, UNEHRLICH, 'Komm schon, da geht noch mehr!', 'Bluff!', 'Niemals!', 'Gut gespielt!', 'Zu teuer!'];
let roomChannel = null;
let versions = {}; // Platz → App-Version (aus der Live-Verbindung)

// Mein Platz im Spiel: nach einem Gerätewechsel ist meine Anmelde-ID neu, der Platz bleibt gleich
const seatIn = (g) => g?.players?.find((p) => p.id === me.id)?.seat || me.id;
const isStandalone = () => window.matchMedia?.('(display-mode: fullscreen)').matches || window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; });
// Als App gestartet: Querformat festhalten (geht nur auf Android)
document.addEventListener('pointerdown', () => { if (isStandalone()) screen.orientation?.lock?.('landscape').catch(() => {}); }, { once: true });

// ---------- Neue Version? ----------
// Vergleicht Versionsnummern wie 0.12.0 (true, wenn a älter als b ist)
const olderThan = (a, b) => {
  const x = String(a).split('.').map(Number); const y = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0); }
  return false;
};
let newVersion = null; // auf dem Server liegt eine neuere Version
async function checkVersion() {
  if (DEMO) return;
  try {
    const r = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
    const { version } = await r.json();
    if (version && olderThan(APP_VERSION, version) && newVersion !== version) { newVersion = version; render(); }
  } catch { /* offline – egal */ }
}
setInterval(checkVersion, 3 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkVersion(); });
setTimeout(checkVersion, 4000);
// Spiel braucht eine neuere Version als dieses Handy hat?
const tooOld = () => !!(ui.game?.state?.minVersion && olderThan(APP_VERSION, ui.game.state.minVersion));
function renderVersionBar() {
  let bar = document.getElementById('verbar');
  const mustReload = ui.screen === 'playing' && tooOld();
  const show = (newVersion && !DEMO) || mustReload || params.get('verbar');
  if (!show) { bar?.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'verbar'; document.body.appendChild(bar); }
  bar.className = mustReload ? 'block' : '';
  bar.innerHTML = mustReload
    ? '<div><b>Neue Version nötig</b><span>Dieses Spiel läuft mit einer neueren Version. Bitte neu laden.</span><button type="button" id="reloadNow">Jetzt neu laden</button></div>'
    : '<div><b>Neue Version da</b><span>Bitte neu laden, damit alle mit denselben Regeln spielen.</span><button type="button" id="reloadNow">Neu laden</button></div>';
  bar.querySelector('#reloadNow').onclick = () => location.reload();
}

// ---------- Bildschirm anlassen (während Warteraum und Spiel) ----------
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && !wakeLock && navigator.wakeLock && document.visibilityState === 'visible') {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { wakeLock = null; }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') keepAwake(ui.screen === 'playing' || ui.screen === 'room'); });

// ---------- Darstellung ----------

// v2.43 (Alp): Namensschild „🎙️ Nico“, solange eine eigene Stimme läuft
window.addEventListener('kh-voice', (e) => {
  const { names = [], ms = 1500 } = e.detail || {}; if (!names.length) return;
  let el = document.getElementById('voicetag');
  if (!el) { el = document.createElement('div'); el.id = 'voicetag'; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); }
  el.textContent = `🎙️ ${names.join(' & ')}`; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), Math.min(4000, Math.max(1200, ms)));
});
let voiceGame = null; // v2.38 bei jedem neuen Spiel die Stimmen-Liste auffrischen (neue Aufnahmen der anderen)
function render() {
  if (ui.game?.id && ui.game.id !== voiceGame && sb && !DEMO) { voiceGame = ui.game.id; refreshVoices(sb); }
  setTable(ui.screen === 'playing' ? (ui.game?.state?.players || []).map((p) => p.id) : []); // v2.43 Stimmen der Mitspieler zuerst
  // v0.68: Fenster und Listen behalten beim Neuzeichnen ihren Scroll-Stand (sprang vorher immer nach oben)
  const KEEP = ['.mbox', '.games-list', '.news'];
  const kept = KEEP.map((sel) => { const el = document.querySelector(sel); return el ? el.scrollTop : 0; });
  const snapAll = document.querySelector('.stage') ? null : snapScroll(app); // v0.99 alle Scroll-Fenster
  // v1.9 (Alp): Während man in einem Fenster tippt (Fehler melden, Spruch …), nicht neu zeichnen – sonst springt auf dem iPhone die Tastatur weg
  const ae = document.activeElement;
  if (ae && (ae.tagName === 'TEXTAREA' || (ae.tagName === 'INPUT' && /^(text|search|password|number|)$/.test(ae.type || ''))) && ae.closest('.mbox, .shop-overlay')) {
    if (!ui.renderLater) { ui.renderLater = true; ae.addEventListener('blur', () => { ui.renderLater = false; setTimeout(render, 0); }, { once: true }); }
    ui.keepModal = true; // Spiel/Startseite zeichnen weiter, nur das Fenster mit dem Textfeld bleibt stehen
  }
  const t0 = performance.now(); // v2.31: Messung (Debug-Panel / Tests): wie oft und wie lange wird gezeichnet
  try { renderInner(); } finally { ui.keepModal = false; const dt = performance.now() - t0; hudRender(dt); perf.n++; perf.ms += dt; if (dt > perf.max) perf.max = dt; if (dt > 50) perf.slow++; }
  { const de = document.documentElement; de.classList.toggle('in-stage', !!document.querySelector('.stage')); de.classList.toggle('in-home', !!document.querySelector('.home')); } // v1.9.1 statt html:has()
  KEEP.forEach((sel, i) => { const el = document.querySelector(sel); if (el && kept[i]) el.scrollTop = kept[i]; });
  if (snapAll) restoreScroll(app, snapAll);
}
function renderInner() {
  if (!ui.keepModal) renderModal();
  let ver = document.getElementById('appver');
  if (!ver) { ver = document.createElement('div'); ver.id = 'appver'; document.body.appendChild(ver); }
  ver.textContent = `v${APP_VERSION}`;
  renderVersionBar();
  if (!DEMO) keepAwake(ui.screen === 'playing' || ui.screen === 'room');
  app.classList.toggle('playing', ui.screen === 'playing');
  if (ui.screen !== 'playing') { app.onclick = null; musicUpdate(DEMO ? null : 'start', false); } // v2.34.3 (Alp): ruhige Musik auch auf Startbildschirm und im Warteraum
  if (ui.screen === 'login') renderLogin();
  else if (ui.screen === 'room' && ui.game) renderRoom();
  else if (ui.screen === 'playing' && ui.game) renderPlaying();
  else renderStart();
  if (ui.screen !== 'playing' && document.getAnimations) document.getAnimations().forEach((a) => { try { if (a.effect && a.effect.getTiming().iterations === Infinity && a.startTime !== 0) a.startTime = 0; } catch { /* egal */ } });
}

// Kleines Spielerbild (Tier auf Farbe); ohne Profil: Anfangsbuchstabe
function avatarHtml(id, name, cls = '') {
  const sa = shopAvatars.get(id);
  if (sa) return `<div class="avatar pic shopav ${cls}" aria-hidden="true">${shopAvatarHead(sa, shopOutfits.get(id))}</div>`;
  const pr = profiles.get(id);
  if (pr) return `<div class="avatar pic ${cls}" style="--bg:${esc(pr.color)}" aria-hidden="true">${art(pr.animal)}</div>`;
  return `<div class="avatar ${cls}" aria-hidden="true">${initial(name)}</div>`;
}

// Startseite: „Team Rockets Tier Börse“ – Kurstafel mit Tierpreisen, Logo: die Kuh
export const GAME_NAME = 'Team Rockets Tier Börse';
const TICK_MOVES = [12, -4, 7, 3, -9, 15, 5, -2, 8, 21];
// Kurstafel mit echten Zahlen: Siege, Rekorde, letzter Sieg, teuerster Kauf (aus den gespeicherten Spielen)
let tickerData = null; let tickerLoading = false;
async function loadTicker() {
  if (tickerLoading || tickerData) return;
  tickerLoading = true;
  try {
    let rows;
    if (DEMO) rows = DEMO_TICKER;
    else {
      let res = await sb.from('game_results').select('player_id, name, score, won, created_at, extras').order('created_at', { ascending: false }).limit(1000);
      if (res.error) res = await sb.from('game_results').select('player_id, name, score, won, created_at').order('created_at', { ascending: false }).limit(1000);
      if (res.error) throw res.error;
      rows = res.data || [];
    }
    tickerData = tickerItems(rows);
    // v2.6 (Alp): News vorne im Laufband – Uppen ab +4, Bruch, mythische Waffen, Spielsiege
    let news = [];
    if (DEMO) news = DEMO_NEWS; else { const r = await sb.rpc('news_recent').then((x) => x, () => ({ data: null })); news = r?.data || []; }
    tickerData = [...news.map(newsItem).filter(Boolean), ...tickerData];
  } catch { tickerData = []; }
  tickerLoading = false;
  if (ui.screen === 'start' || ui.screen === 'room' || ui.screen === 'login') render();
}
function tickerItems(rows) {
  const by = new Map();
  rows.forEach((r) => { // neueste zuerst
    const st = by.get(r.player_id) || { name: r.name, games: 0, wins: 0, best: 0, last: null };
    st.games += 1; st.wins += r.won ? 1 : 0; st.best = Math.max(st.best, r.score || 0); if (st.last === null) st.last = !!r.won;
    by.set(r.player_id, st);
  });
  const items = [];
  const lastWin = rows.find((r) => r.won);
  if (lastWin) items.push({ label: 'LETZTER SIEG', val: esc(lastWin.name), note: `🏆 ${lastWin.score}`, up: true });
  [...by.values()].sort((a, b) => b.wins - a.wins || b.best - a.best).slice(0, 8).forEach((st) => {
    items.push({ label: esc(st.name.toUpperCase()), val: `${st.wins} ${st.wins === 1 ? 'Sieg' : 'Siege'}`, note: st.last ? '▲ zuletzt gewonnen' : `▼ ${st.games} Spiele`, up: st.last });
  });
  const rec = [...by.values()].sort((a, b) => b.best - a.best)[0];
  if (rec && rec.best) items.push({ label: 'REKORD', val: `${rec.best}`, note: `👑 ${esc(rec.name)}`, up: true });
  let buy = null;
  rows.forEach((r) => { const m = r.extras?.maxBuy; if (m && m.amount && (!buy || m.amount > buy.amount)) buy = { ...m, name: r.name }; });
  if (buy && ANIMAL_BY_ID[buy.animal]) items.push({ animal: buy.animal, label: 'TEUERSTER KAUF', val: `${ANIMAL_BY_ID[buy.animal].name} ${buy.amount}`, note: `💸 ${esc(buy.name)}`, up: false });
  return items;
}
function newsItem(n) {
  const it = n.item ? (BOX_ITEMS[n.item]?.name || n.item) : '';
  const t = n.kind === 'up' && n.plus > ENH.shown ? `🔮 <b>${esc(n.name)}</b> hat mit ${esc(it)} eine <b class="plq">geheime Stufe</b> erreicht!` // v2.14: geheim bleibt geheim
    : n.kind === 'up' ? `⚒️ <b>${esc(n.name)}</b> hat ${esc(it)} auf <b class="pl${n.plus}">+${n.plus}</b> geuppt`
    : n.kind === 'break' ? `💥 <b>${esc(n.name)}</b>s ${esc(it)} <b class="pl${Math.min(n.plus, ENH.shown)}">${n.plus > ENH.shown ? 'geheime Waffe' : '+' + n.plus}</b> ist zerbrochen`
    : n.kind === 'myth' ? `🌈 <b>${esc(n.name)}</b> hat <b class="myth">${esc(it)}</b> geschmiedet`
    : n.kind === 'ko' ? `⚡ <b>${esc(n.name)}</b> hat <b>${esc(n.target || 'jemanden')}</b> mit ${esc(it)} <b class="pl6">${n.plus > 6 ? 'Geheimwaffe' : '+6'}</b> ausgeknockt`
    : n.kind === 'win' ? `🏆 <b>${esc(n.name)}</b> gewinnt mit <b>${Number(n.score || 0).toLocaleString('de-DE')}</b> Punkten` : '';
  return t ? { news: t } : null;
}
const DEMO_NEWS = [{ kind: 'ko', name: 'Alp', target: 'Nico', item: 'ding:donnerhammer', plus: 6 }, { kind: 'up', name: 'Nico', item: 'ding:drachenaxt', plus: 5 }, { kind: 'win', name: 'Mira', score: 15200 }, { kind: 'break', name: 'Tom', item: 'ding:lasersaebel', plus: 4 }, { kind: 'myth', name: 'Alp', item: 'ding:regenbogenklinge' }];
const DEMO_TICKER = [
  { player_id: 'u2', name: 'Nico', score: 4870, won: true, extras: { maxBuy: { animal: 'pferd', amount: 620 } } }, { player_id: 'u1', name: 'Alp', score: 3750, won: false },
  { player_id: 'u1', name: 'Alp', score: 7150, won: true }, { player_id: 'u2', name: 'Nico', score: 2100, won: false }, { player_id: 'u3', name: 'Bennet', score: 4200, won: true },
];
function tickerHtml() {
  if (!tickerData && !tickerLoading && (me.id || DEMO)) loadTicker();
  const prices = ANIMALS.map((a, i) => { const d = TICK_MOVES[i % TICK_MOVES.length];
    return `<span class="tk"><i>${art(a.id)}</i>${esc(a.name.toUpperCase())} <b>${a.value}</b><em class="${d >= 0 ? 'up' : 'dn'}">${d >= 0 ? '▲' : '▼'} ${Math.abs(d)} %</em></span>`; }).join('');
  const real = (tickerData || []).map((x) => x.news ? `<span class="tk news"><span class="nwtag">NEWS</span>${x.news}</span>` : `<span class="tk real">${x.animal ? `<i>${art(x.animal)}</i>` : ''}${x.label} <b>${x.val}</b><em class="${x.up ? 'up' : 'dn'}">${x.note}</em></span>`).join('');
  const all = real + prices + `<span class="tk"><i>${art(RAT)}</i>RATTE <b>0</b><em class="dn">☠ Ramsch</em></span>`;
  return `<div class="ticker" aria-label="Kurse der Tier Börse"><div class="tkrun" style="animation-duration:${(ANIMALS.length + 1 + (tickerData || []).length) * 3.6}s">${all}${all}</div></div>`;
}
function brandHtml() {
  const tick = ANIMALS.map((a, i) => { const d = TICK_MOVES[i % TICK_MOVES.length];
    return `<span class="tk"><i>${art(a.id)}</i>${esc(a.name.toUpperCase())} <b>${a.value}</b><em class="${d >= 0 ? 'up' : 'dn'}">${d >= 0 ? '▲' : '▼'} ${Math.abs(d)} %</em></span>`; }).join('')
    + `<span class="tk"><i>${art(RAT)}</i>RATTE <b>0</b><em class="dn">☠ Ramsch</em></span><span class="tk">ESEL-BONUS <b>+50</b><em class="up">🎉 Dividende</em></span>`;
  const logo = `<span class="logocow" aria-hidden="true">${art('kuh')}</span>`;
  void tick;
  return `${tickerHtml()}
    <div class="logorow tb">${logo}<div class="tbname"><span class="tbteam">🚀 Team Rockets</span><h1 class="logo tbtitle">Tier<br><span class="tbb">Börse</span></h1></div></div>
    <p class="claim">Kaufen. Bluffen. Kuhhandeln. <small>Das Kartenspiel – online mit Freunden</small></p>`;
}

function renderLogin() {
  const create = auth.mode === 'create';
  app.innerHTML = `
    <section class="start">
      <div class="brand">
        ${brandHtml()}
        <div class="start-links"><button type="button" class="linklike light" data-modal="rules">Spielregeln</button></div>
      </div>
      <div class="card games login">
        <div class="tabs-login">
          <button type="button" class="${create ? '' : 'on'}" data-auth="login">Anmelden</button>
          <button type="button" class="${create ? 'on' : ''}" data-auth="create">Neu hier? Konto erstellen</button>
        </div>
        <form id="auth-form" class="auth-form">
          <label>Name<input name="name" maxlength="16" autocomplete="username" required value="${esc(me.name)}"></label>
          <label>Passwort<input name="pw" type="password" minlength="6" autocomplete="${create ? 'new-password' : 'current-password'}" required></label>
          ${create ? '<small>Mindestens 6 Zeichen. Damit meldest du dich auf jedem Handy wieder an.</small>' : '<small>Du bleibst auf diesem Gerät angemeldet.</small>'}
          ${auth.error ? `<div class="error" role="alert">${esc(auth.error)}</div>` : ''}
          <button type="submit" class="pill pill-red" ${auth.busy ? 'disabled' : ''}>${create ? 'Konto erstellen' : 'Anmelden'}</button>
        </form>
      </div>
    </section>`;
  app.querySelectorAll('[data-auth]').forEach((b) => b.addEventListener('click', () => { auth.mode = b.dataset.auth; auth.error = ''; render(); }));
  app.querySelectorAll('[data-modal]').forEach((b) => b.addEventListener('click', () => openModal(b.dataset.modal)));
  document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    doAuth(String(f.get('name')).trim(), String(f.get('pw')));
  });
}

const moneyNote = (g) => {
  const m = g.state?.settings?.money;
  const n = m ? Object.values(m).reduce((a, b) => a + b, 0) : 0;
  return n ? ` · mit ${n} Geldschein${n === 1 ? '' : 'en'}` : '';
};

// Startseite „B: Tisch“ (v0.47): Ticker oben über die ganze Breite, das Spiel liegt groß auf dem Filz, unten eine App-Leiste.
// Alles, was früher als Knopfreihe da stand, ist jetzt in der Leiste bzw. hinter ⚙️ Einstellungen.
function homeItems() {
  const items = [];
  (ui.myGames || []).forEach((g) => items.push({ kind: 'resume', g }));
  ui.games.forEach((g) => items.push({ kind: 'open', g }));
  // v0.74: Testspiel steckt jetzt in jedem Modus-Fenster (Debug), nicht mehr auf der Startseite
  return items;
}
// v0.52: dein aktiver Shop-Avatar steht groß neben dem Tisch (Tippen öffnet den Shop)
function heroHtml() {
  const a = SHOP_AVATARS.find((x) => x.id === shopMe.active);
  return a ? `<button type="button" class="hb-hero" data-dock="wear" data-tier="${a.tier}" aria-label="Dein Avatar: ${esc(a.name)} – anziehen">${shopAvatarFull(a.id, '', myFit())}<small>${esc(heroLabel(a))}</small></button>`
    : `<button type="button" class="hb-hero empty" data-dock="shop" aria-label="Avatar im Shop holen"><span class="hb-ghost" aria-hidden="true">?</span><small>Avatar holen</small></button>`;
}

function renderStart() {
  if (shopMe.state === 'idle') loadShop();
  // nach einem Update einmal „Was ist neu?“ zeigen (nicht beim allerersten Start)
  try {
    const seen = localStorage.getItem('kh_seen_version');
    if ((seen !== APP_VERSION && !DEMO) || (DEMO && params.get('news') && !ui.newsShown)) {
      localStorage.setItem('kh_seen_version', APP_VERSION); ui.newsShown = true;
      if ((seen || DEMO) && WHATS_NEW[0]?.v === APP_VERSION && !modal) setTimeout(() => openModal('news'), 600);
    }
  } catch {}
  const items = homeItems();
  // Was liegt auf dem Tisch? Dein laufendes Spiel zuerst, sonst das erste offene; mit ‹ › blättern
  if (!items.length) ui.homeIdx = 0;
  else ui.homeIdx = Math.min(Math.max(0, ui.homeIdx || 0), items.length - 1);
  const it = items[ui.homeIdx];
  const seatRow = (players) => `<div class="hb-seats">${Array.from({ length: MAX_PLAYERS }, (_, k) => {
    const p = players[k];
    return p ? `<div class="hb-seat">${avatarHtml(p.id, p.name)}<span>${esc(p.id === me.id ? 'Du' : p.name)}</span></div>`
      : '<div class="hb-seat free"><div class="avatar hb-free">+</div><span>frei</span></div>';
  }).join('')}</div>`;
  let felt = '';
  if (!it) {
    felt = '';
  } else if (it.kind === 'resume') {
    const g = it.g;
    let who = null;
    try { who = g.state ? whoMustAct(g.state, Date.now()) : null; } catch { who = null; }
    const mine = who === me.id || (Array.isArray(who) && who.includes(me.id));
    felt = `<span class="hc-txt"><b class="${mine ? 'hb-turn' : ''}">${mine ? 'Du bist dran!' : 'Dein Spiel läuft'}</b><small>${esc(g.players.map((p) => (p.id === me.id ? 'Du' : p.name)).join(' · '))}</small></span>
      <button class="pill pill-red hc-cta" type="button" data-resume="${esc(g.id)}">▶ Weiter</button>`;
  } else {
    const g = it.g;
    const host = (g.players.find((p) => p.id === g.host) || g.players[0])?.name || 'Unbekannt';
    const n = g.players.length; const full = n >= MAX_PLAYERS;
    felt = `<span class="hc-txt"><b>Spiel von ${esc(host)}</b><small>${n}/${MAX_PLAYERS} · Code ${esc(g.code)}</small></span>
      <button class="pill pill-red hc-cta" type="button" data-join="${esc(g.id)}" ${full || !me.name ? 'disabled' : ''}>${full ? 'Voll' : 'Platz nehmen'}</button>`;
  }
  const nav = items.length > 1 ? `<button type="button" class="hb-nav l" data-hb="prev" aria-label="Vorheriges Spiel" ${ui.homeIdx ? '' : 'disabled'}>‹</button>
    <button type="button" class="hb-nav r" data-hb="next" aria-label="Nächstes Spiel" ${ui.homeIdx < items.length - 1 ? '' : 'disabled'}>›</button>
    <span class="hb-count">${ui.homeIdx + 1} / ${items.length}</span>` : '';
  const dock = [['shop', '🛒', 'Shop'], ['design', '🎨', 'Aussehen'], ['stats', '🏛️', 'Ruhmeshalle'], ['mystats', '📊', 'Statistik'], ['kasse', '💶', 'Kasse'], ['rules', '📖', 'Regeln'], ['settings', '⚙️', 'Einstellungen']]
    .map(([k, i, l]) => `<button type="button" class="hb-dk" data-dock="${k}"><i>${i}</i>${l}</button>`).join('');
  // v0.73 (Alp): große Modus-Kacheln wie bei einem Konsolen-Spiel; erst nach dem Antippen kommen die Einstellungen
  const openN = (ui.games || []).length;
  const tiles = MODES.map((m) => `<button type="button" class="mode-tile m-${m.id}" data-mode="${m.id}" ${m.id !== 'join' && !me.name ? 'disabled' : ''}>
      ${m.id === 'join' && openN ? `<span class="mt-badge">${openN} offen</span>` : ''}<span class="mt-art">${modeArt(m.id, 'meet')}</span><span class="mt-txt"><b>${esc(m.name)}</b><small>${esc(m.tag)}</small></span></button>`).join('');
  app.innerHTML = `
    <section class="home">
      ${tickerHtml()}
      <div class="hb-top">
        <div class="logorow tb hb-logo"><span class="logocow" aria-hidden="true">${art('kuh')}</span><div class="tbname"><span class="tbteam">🚀 Team Rockets</span><h1 class="logo tbtitle">Tier <span class="tbb">Börse</span></h1></div></div>
        ${felt ? `<div class="hb-chip">${nav}${felt}</div>` : '<span class="hb-gap"></span>'}
        <button type="button" class="hb-me" data-modal="profile" aria-label="Profilbild ändern">${avatarHtml(me.id, me.name)}<b>${esc(me.name)}</b>${shopMe.state === 'ok' ? `<span class="hb-dub" title="Dublonen"><i class="dub" aria-hidden="true"></i> ${shopMe.balance}</span>` : ''}</button>
      </div>
      <div class="hb-stage modes">
        <div class="hb-main">
          ${ui.error ? `<div class="error hb-err" role="alert">${esc(ui.error)}</div>` : ui.homeNote ? `<div class="hb-note" role="status">${esc(ui.homeNote)}</div>` : ''}
          <div class="mode-row">${tiles}</div>
        </div>
        ${shopMe.state === 'ok' ? heroHtml() : ''}
      </div>
      ${ui.mode ? modePanel(ui.mode) : ''}
      <nav class="hb-dock" aria-label="Bereiche">${dock}</nav>
    </section>`;

  document.getElementById('create')?.addEventListener('click', () => onCreate());
  app.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { ui.mode = b.dataset.mode; ui.modeOpts = {}; ui.mpMoney = false; ui.joinErr = ''; render(); setTimeout(() => app.querySelector('.mp-code input')?.focus(), 50); }));
  app.querySelectorAll('[data-mp]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.mp;
    if (k === 'close') { ui.mode = null; return render(); }
    if (k === 'moneyEdit') { ui.mpMoney = true; return render(); }
    if (k === 'info') return openModal(`rules:${(ui.modeOpts || {}).duo ? 'duo' : ui.mode}`); // v0.80: ⓘ erklärt die Spielart
    if (k === 'moneyDone') { ui.mpMoney = false; return render(); }
    if (k === 'create') { const m = MODES.find((x) => x.id === ui.mode); const o = ui.modeOpts || {}; ui.mode = null; return onCreate({ ...m.settings, ...(o.duo ? { duo: true } : {}), ...(o.tempo && o.tempo !== 'normal' ? { tempo: o.tempo } : {}), ...(o.money ? { money: { ...(o.moneySet || DEFAULT_MONEY) } } : {}), ...(o.tradeTimer ? { tradeTimer: 20 } : {}), ...(o.moneyCounts ? { moneyCounts: true } : {}), ...(o.missions ? { missions: true } : {}), ...(o.startHand ? { startHand: o.startHand } : {}), ...(o.teams && !o.duo ? { teams: true } : {}), ...(o.stake ? { stake: 5, stakeOk: { [me.id]: true } } : {}) }); }
    if (k === 'pin') { ui.mode = null; return openModal('rejoin'); }
    ui.modeOpts = { ...(ui.modeOpts || {}), [k]: !(ui.modeOpts || {})[k] }; render();
  }));
  app.querySelectorAll('[data-mphand]').forEach((b) => b.addEventListener('click', () => { const o = ui.modeOpts || {}; const h = startHandOf(o); h[b.dataset.mphand] = Math.max(0, Math.min(START_HAND_MAX, h[b.dataset.mphand] + Number(b.dataset.d))); ui.modeOpts = { ...o, startHand: h }; render(); }));
  app.querySelectorAll('[data-mptempo]').forEach((b) => b.addEventListener('click', () => { ui.modeOpts = { ...(ui.modeOpts || {}), tempo: b.dataset.mptempo }; render(); }));
  app.querySelectorAll('[data-mpm]').forEach((b) => b.addEventListener('click', () => {
    const o = ui.modeOpts || {}; const ms = { ...(o.moneySet || DEFAULT_MONEY) }; const v = b.dataset.mpm; const cnt = Object.values(ms).reduce((a, c) => a + c, 0);
    const n = Math.max(0, (ms[v] || 0) + Number(b.dataset.d)); if (Number(b.dataset.d) > 0 && cnt >= MAX_MONEY_CARDS) return;
    ms[v] = n; if (!n) delete ms[v]; ui.modeOpts = { ...o, moneySet: ms }; render();
  }));
  const jf = app.querySelector('#join-form');
  if (jf) jf.onsubmit = async (e) => {
    e.preventDefault();
    const code = String(new FormData(jf).get('code') || '').trim().toUpperCase();
    if (!/^[A-Z]{4}$/.test(code)) { ui.joinErr = 'Der Code hat 4 Buchstaben.'; return render(); }
    ui.joinErr = await findAndJoin(code); if (ui.joinErr) render();
  };
  app.querySelectorAll('[data-joinid]').forEach((b) => b.addEventListener('click', () => { ui.mode = null; onJoin(b.dataset.joinid); }));
  app.querySelectorAll('[data-join]').forEach((b) => b.addEventListener('click', () => onJoin(b.dataset.join)));
  app.querySelectorAll('[data-modal]').forEach((b) => b.addEventListener('click', () => openModal(b.dataset.modal)));
  app.querySelectorAll('[data-mptest]').forEach((b) => b.addEventListener('click', () => { // v0.74 Debug: Testspiel mit diesem Modus und diesen Einstellungen
    const m = MODES.find((x) => x.id === ui.mode); const o = ui.modeOpts || {}; ui.mode = null;
    startLocalGame(o.duo ? 2 : Number(b.dataset.mptest), { ...m.settings, ...(o.duo ? { duo: true } : {}), ...(o.tempo && o.tempo !== 'normal' ? { tempo: o.tempo } : {}), ...(o.money ? { money: { ...(o.moneySet || DEFAULT_MONEY) } } : {}), ...(o.tradeTimer ? { tradeTimer: 20 } : {}), ...(o.moneyCounts ? { moneyCounts: true } : {}), ...(o.missions ? { missions: true } : {}), ...(o.startHand ? { startHand: o.startHand } : {}), ...(o.teams && !o.duo ? { teams: true } : {}) }); }));
  app.querySelectorAll('[data-hb]').forEach((b) => b.addEventListener('click', () => { ui.homeIdx = (ui.homeIdx || 0) + (b.dataset.hb === 'next' ? 1 : -1); render(); }));
  app.querySelectorAll('[data-dock]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.dock;
    if (k === 'play') return;
    if (k === 'shop') { openShop(); return; }
    if (k === 'wear') { openShop('garderobe', 'garderobe'); return; } // v0.92: eigene Figur antippen → Garderobe
    openModal(k);
  }));
  app.querySelectorAll('[data-resume]').forEach((b) => b.addEventListener('click', async () => {
    const { data } = await sb.from('games').select('*').eq('id', b.dataset.resume).maybeSingle();
    if (data) enterRoom(data); else { await loadGames(); render(); }
  }));
}

// v0.78 Tempo der Runde (Alp): Gemütlich / Normal / Schnell
const TEMPO_OPTS = [['gemuetlich', '🐢 Gemütlich', 'alle Zeiten ×1,5'], ['normal', 'Normal', ''], ['schnell', '⚡ Schnell', 'alle Zeiten ×0,7']];
function tempoSeg(cur, canEdit, attr) {
  const c = cur || 'normal';
  if (!canEdit) return c === 'normal' ? '' : `<span class="rs-chip on">✓ Tempo: ${TEMPO_OPTS.find((x) => x[0] === c)[1]}</span>`;
  return `<div class="tempo-seg" role="radiogroup" aria-label="Tempo"><span>Tempo</span>${TEMPO_OPTS.map(([k, l]) => `<button type="button" role="radio" aria-checked="${c === k}" class="${c === k ? 'on' : ''}" ${attr}="${k}">${l}</button>`).join('')}</div>`;
}

// v0.73: Modus angetippt → großes Fenster mit Bild links, Einstellungen der Runde rechts
function modePanel(id) {
  const m = MODES.find((x) => x.id === id);
  if (!m) return '';
  const o = ui.modeOpts || {};
  let right;
  if (id === 'join') {
    const open = (ui.games || []).filter((g) => !g.status || g.status === 'lobby').slice(0, 3);
    const run = (ui.myGames || [])[0];
    right = `${run ? `<button type="button" class="pill pill-red mp-resume" data-resume="${esc(run.id)}">▶ Weiter spielen <small>${esc(run.players.map((p) => (p.id === me.id ? 'Du' : p.name)).join(' · '))}</small></button>` : ''}
      <form id="join-form" class="mp-code"><input name="code" maxlength="4" placeholder="CODE" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Spiel-Code (4 Buchstaben)">
        <button type="submit" class="pill pill-red">Beitreten</button></form>
      ${ui.joinErr ? `<div class="error" role="alert">${esc(ui.joinErr)}</div>` : ''}
      ${open.length ? `<div class="mp-open"><small>Offene Räume</small>${open.map((g) => { const host = (g.players.find((p) => p.id === g.host) || g.players[0])?.name || '?'; const full = g.players.length >= MAX_PLAYERS;
        return `<button type="button" class="mp-room" data-joinid="${esc(g.id)}" ${full ? 'disabled' : ''}><b>${esc(host)}</b><span>${g.players.length}/${MAX_PLAYERS} · ${esc(g.code)}</span></button>`; }).join('')}</div>` : ''}
      <button type="button" class="mp-link" data-mp="pin">Schon im Spiel gewesen? Mit Code + PIN zurück auf deinen Platz</button>`;
  } else if (ui.mpMoney) {
    // v0.78: welche Scheine kommen in den Stapel? (wie im Warteraum)
    const ms = o.moneySet || DEFAULT_MONEY; const cnt = Object.values(ms).reduce((a, b) => a + b, 0); const sum = Object.entries(ms).reduce((a, [v, n]) => a + Number(v) * n, 0);
    right = `<div class="mp-hd"><b>💵 Geldscheine im Stapel</b><span>${cnt} von max. ${MAX_MONEY_CARDS} · ${sum} Taler</span></div>
      <div class="msteps mp-msteps">${MONEY_VALUES.map((v) => { const n = ms[v] || 0; return `<div class="mstep ${n ? 'on' : ''}"><div class="mval" style="--m:${MONEY_CARD_COLORS[v]}">${v}</div>
        <div class="mctl"><button type="button" data-mpm="${v}" data-d="-1" ${n ? '' : 'disabled'} aria-label="${v}er weniger">−</button><b>${n}</b><button type="button" data-mpm="${v}" data-d="1" ${cnt < MAX_MONEY_CARDS ? '' : 'disabled'} aria-label="${v}er mehr">+</button></div></div>`; }).join('')}</div>
      <small class="mp-hint">Die Scheine werden zwischen die Tierkarten gemischt.${o.duo ? ' Zu zweit ohne 0er.' : ''}</small>
      <button type="button" class="pill pill-red mp-go" data-mp="moneyDone">Fertig</button>`;
  } else {
    // v0.78 (Alp, Vorschlag A): Eckdaten oben, Einstellungen als Schalter-Kacheln, Tempo als Leiste
    const ms = o.moneySet || DEFAULT_MONEY; const mcnt = Object.values(ms).reduce((a, b) => a + b, 0); const msum = Object.entries(ms).reduce((a, [v, n]) => a + Number(v) * n, 0);
    const tiles = [
      ...(id === 'classic' ? [['duo', '👥', 'Zu zweit', 'Aufteilen statt Versteigern']] : []),
      ['money', '💵', 'Geld im Stapel', o.money ? `${mcnt} Scheine · ${msum} Taler` : 'Extra-Scheine zwischen den Tieren'],
      ['tradeTimer', '⏱', 'Kuhhandel-Zeit', `${tradeTimerSec({ settings: { ...m.settings, tradeTimer: 20, tempo: o.tempo } })} s pro Angebot`],
      ['moneyCounts', '💰', 'Geld zählt', 'Taler am Ende mitwerten'],
      ['missions', '🎯', 'Geheimaufträge', 'Jeder bekommt einen Auftrag – Bonus am Ende'],
      ...(o.duo ? [] : [['teams', '🤝', 'Teams 2 gegen 2', 'Nur zu viert · Partner gegenüber']]),
      ['stake', '💶', 'Einsatz 5 €', 'Platz 1 bekommt den Topf · im Warteraum änderbar'],
    ];
    right = `<div class="mp-hd"><b>${esc(m.name)}</b><span>${esc(m.tag)} · ${o.duo ? '2 Spieler' : esc(m.players || '3–4 Spieler')}</span><button type="button" class="mp-info" data-mp="info" aria-label="Regeln dieser Spielart">i</button></div>
      ${tiles.length > 6 || id === 'boerse' ? '' : `<div class="mp-facts">${(m.facts || []).slice(0, 3).map((f) => `<i>${esc(f)}</i>`).join('')}</div>`}
      ${id === 'boerse' ? (() => { const sh = startHandOf(o); return `<div class="mp-hand"><b>Start-Hand</b>${[['einspruch', '✋ Einspruch'], ['geruecht', '📢 Gerücht'], ['pfaendung', '⚖️ Pfändung']].map(([k, l]) => `<span>${l}<button type="button" data-mphand="${k}" data-d="-1" ${sh[k] ? '' : 'disabled'} aria-label="weniger">−</button><b>${sh[k]}</b><button type="button" data-mphand="${k}" data-d="1" ${sh[k] < START_HAND_MAX ? '' : 'disabled'} aria-label="mehr">+</button></span>`).join('')}</div>`; })() : ''}
      <div class="mp-tiles">${tiles.map(([k, ic, l, s]) => `<div class="mp-tile ${o[k] ? 'on' : ''}"><button type="button" class="mp-tbtn" data-mp="${k}" role="switch" aria-checked="${!!o[k]}"><span class="ic" aria-hidden="true">${ic}</span><span class="tx"><b>${l}</b><small>${s}</small></span><i class="sw" aria-hidden="true"></i></button>${k === 'money' && o.money ? '<button type="button" class="mp-edit" data-mp="moneyEdit">Scheine anpassen ›</button>' : ''}</div>`).join('')}</div>
      ${tempoSeg(o.tempo, true, 'data-mptempo')}
      <div class="mp-gorow"><button type="button" class="pill pill-red mp-go" data-mp="create">Raum erstellen</button>${DEBUG ? `<button type="button" class="pill pill-white mp-tst" data-mptest="3" title="Testspiel (nur auf diesem Gerät)">🧪 3</button><button type="button" class="pill pill-white mp-tst" data-mptest="4" title="Testspiel (nur auf diesem Gerät)">🧪 4</button>` : ''}</div>`;
  }
  return `<div class="mpback" data-mp="close"></div><div class="mpanel m-${id}" role="dialog" aria-modal="true" aria-label="${esc(m.name)}">
    <div class="mp-art">${modeArt(id, 'meet')}<div class="mp-name"><b>${esc(m.name)}</b><small>${esc(m.tag)}</small></div></div>
    <div class="mp-body"><button type="button" class="mclose" data-mp="close" aria-label="Zurück">✕</button>${id === 'join' ? `<p class="mp-desc">${esc(m.desc)}</p>` : ''}${right}</div></div>`;
}

// v0.73: Beitreten per Code – Warteraum suchen; klare Meldung, wenn das Spiel schon läuft oder es den Code nicht gibt
async function findAndJoin(code) {
  if (DEMO) return code === 'MUHH' ? '' : `Kein Raum mit Code ${code} gefunden.`;
  const { data, error } = await sb.from('games').select('id, status, players').eq('code', code).order('created_at', { ascending: false }).limit(1);
  if (error) return 'Keine Verbindung – bitte gleich nochmal versuchen.';
  const g = data && data[0];
  if (!g) return `Kein Raum mit Code ${code} gefunden – Tippfehler?`;
  if (g.players.some((p) => p.id === me.id)) { ui.mode = null; const { data: full } = await sb.from('games').select('*').eq('id', g.id).maybeSingle(); if (full) enterRoom(full); return ''; }
  if (g.status !== 'lobby') return 'Dieses Spiel läuft schon. Warst du dabei? Dann „Mit Code + PIN zurück“.';
  if (g.players.length >= MAX_PLAYERS) return 'Der Raum ist schon voll.';
  ui.mode = null;
  await onJoin(g.id);
  return '';
}

let roomSeen = null; let roomJoin = null; // wer zuletzt eingestiegen ist (kurze Einblendung)
function renderRoom() {
  const g = ui.game;
  const isHost = g.host === me.id;
  const ids = g.players.map((p) => p.id);
  if (roomSeen && roomSeen.code === g.code) {
    const neu = g.players.find((p) => !roomSeen.ids.includes(p.id) && p.id !== me.id);
    if (neu) { roomJoin = { id: neu.id, name: neu.name, at: Date.now() }; if (soundOn() && !DEMO) playSound('join'); /* v2.35.3 */ setTimeout(() => { if (ui.screen === 'room') render(); }, 3200); }
  }
  roomSeen = { code: g.code, ids };
  const joinEl = roomJoin && Date.now() - roomJoin.at < 3000 ? roomJoin : null;
  const seats = Array.from({ length: MAX_PLAYERS }, (_, i) => {
    const p = g.players[i];
    if (!p) {
      return `<div class="seat empty-seat"><div class="avatar" aria-hidden="true">+</div><div class="ribbon">Frei</div></div>`;
    }
    const you = p.id === me.id ? ' (du)' : '';
    const kick = isHost && p.id !== me.id ? `<button type="button" class="kick" data-kick="${esc(p.id)}" aria-label="${esc(p.name)} entfernen">✕</button>` : '';
    return `<div class="seat ${joinEl && joinEl.id === p.id ? 'joined' : ''}" style="--c:${SEAT_COLORS[i]}${joinEl && joinEl.id === p.id ? `;--el:-${Date.now() - joinEl.at}ms` : ''}">
      ${kick}${avatarHtml(p.id, p.name)}
      <div class="ribbon">${esc(p.name)}${you}</div>
      ${p.id === g.host ? '<span class="host-badge">Gastgeber</span>' : ''}
      ${g.state?.settings?.stake ? (() => { const ok = !!g.state.settings.stakeOk?.[p.seat || p.id]; const mine = p.id === me.id; return mine && !ok ? `<button type="button" class="stake-badge ask" data-stakeok="1">💶 Dabei?</button>` : `<span class="stake-badge ${ok ? 'ok' : ''}">${ok ? `💶 ✓` : '💶 …'}</span>`; })() : ''}
      ${g.state?.settings?.teams ? (() => { const t = teamPickOf(g, p, i); return isHost ? `<button type="button" class="team-badge t${t}" data-teampick="${esc(p.seat || p.id)}" aria-label="${esc(p.name)}: Team wechseln">Team ${t ? 'B' : 'A'} ⇄</button>` : `<span class="team-badge t${t}">Team ${t ? 'B' : 'A'}</span>`; })() : ''}
    </div>`;
  }).join('');
  const duo = !!g.state?.settings?.duo; // v0.77 Zu zweit: genau 2 Spieler
  const stakeWait = !!g.state?.settings?.stake && g.players.some((p) => !g.state.settings.stakeOk?.[p.seat || p.id]); // v0.84: alle müssen den Einsatz bestätigen
  const enough = (duo ? g.players.length === 2 : g.players.length >= MIN_PLAYERS) && !teamsUneven(g) && !stakeWait;
  const outdated = g.players.filter((p) => { const v = versions[p.seat || p.id]; return v && v !== APP_VERSION && olderThan(v, APP_VERSION); });
  const money = g.state?.settings?.money || null;
  const moneyCount = money ? Object.values(money).reduce((a, b) => a + b, 0) : 0;
  const moneySum = money ? Object.entries(money).reduce((a, [v, n]) => a + Number(v) * n, 0) : 0;
  const steppers = money ? MONEY_VALUES.map((v) => {
    const n = money[v] || 0;
    return `<div class="mstep ${n ? 'on' : ''}">
      <div class="mval" style="--m:${MONEY_CARD_COLORS[v]}">${v}</div>
      ${isHost ? `<div class="mctl"><button type="button" data-money="${v}" data-d="-1" ${n ? '' : 'disabled'} aria-label="${v}er weniger">−</button><b>${n}</b><button type="button" data-money="${v}" data-d="1" ${moneyCount < MAX_MONEY_CARDS ? '' : 'disabled'} aria-label="${v}er mehr">+</button></div>` : `<div class="mctl"><b>${n}×</b></div>`}
    </div>`;
  }).join('') : '';
  // v0.90 (Alp): Einstellungen übersichtlich in Gruppen, alles auf einem Bild (Spielart · Extras · Börse · Tempo)
  const st0 = g.state?.settings || {};
  const chip = (k, label) => { const on = !!st0[k]; return isHost ? `<button type="button" class="rs-chip ${on ? 'on' : ''}" data-setting="${k}" aria-pressed="${on}">${on ? '✓ ' : ''}${label}</button>` : (on ? `<span class="rs-chip on">✓ ${label}</span>` : ''); };
  const modeKey = st0.duo ? 'duo' : st0.turbo ? 'turbo' : st0.boerse ? 'boerse' : 'classic';
  const modeSeg = `<div class="rs-seg" role="radiogroup" aria-label="Spielart">${[['classic', '🐮 Klassisch'], ['duo', '👥 Zu zweit'], ['turbo', '⚡ Turbo'], ['boerse', '📈 Börse']].map(([k, l]) => (isHost
    ? `<button type="button" role="radio" aria-checked="${modeKey === k}" class="${modeKey === k ? 'on' : ''}" data-rsmode="${k}">${l}</button>`
    : `<span class="${modeKey === k ? 'on' : ''}">${l}</span>`)).join('')}</div>`;
  const sh = startHandOf(st0);
  const shStep = (k, ic, l) => `<span class="rs-step"><span class="rs-sl">${ic} ${l}</span>${isHost ? `<button type="button" data-hand="${k}" data-d="-1" ${sh[k] ? '' : 'disabled'} aria-label="${l} weniger">−</button>` : ''}<b>${sh[k]}</b>${isHost ? `<button type="button" data-hand="${k}" data-d="1" ${sh[k] < START_HAND_MAX ? '' : 'disabled'} aria-label="${l} mehr">+</button>` : ''}</span>`;
  const settingsBox = `<div class="room-settings v2">
    <div class="rs-grp"><small>Spielart</small>${modeSeg}</div>
    <div class="rs-grp">${tempoSeg(st0.tempo, isHost, 'data-tempo') || '<small>Tempo: Normal</small>'}</div>
    ${st0.boerse ? `<div class="rs-grp wide"><small>Start-Hand</small><div class="rs-steps">${shStep('einspruch', '✋', 'Einspruch')}${shStep('geruecht', '📢', 'Gerücht')}${shStep('pfaendung', '⚖️', 'Pfändung')}${(() => { const nc = Object.values(newsCountsOf(st0)).reduce((a, b) => a + b, 0); return isHost ? `<button type="button" class="rs-chip on" data-newsopen>📰 News · ${nc}</button>` : `<span class="rs-chip on">📰 News · ${nc}</span>`; })()}</div></div>` : ''}
    <div class="rs-grp wide"><small>Extras</small><div class="rs-chips">
      ${isHost ? `<button type="button" class="rs-chip ${money ? 'on' : ''}" id="moneyToggle" aria-pressed="${!!money}">${money ? '✓ ' : ''}💵 Geld-Stapel${money ? ` · ${moneyCount}` : ''}</button>` : money ? `<span class="rs-chip on">✓ 💵 Geld im Stapel · ${moneyCount}</span>` : ''}
      ${[['tradeTimer', `⏱ Handel ${tradeTimerSec({ settings: { ...st0, tradeTimer: 20 } })} s`], ['moneyCounts', '💰 Geld zählt'], ['missions', '🎯 Aufträge'], ['hideDiff', '🙈 Diff. geheim'], ...(duo ? [] : [['teams', '🤝 Teams 2:2']]), ['stake', st0.stake ? `💶 ${st0.stake} €` : '💶 Einsatz']].map(([k, l]) => chip(k, l)).join('')}
    </div></div>
    ${money ? `<div class="msteps">${steppers}</div>` : ''}
  </div>`;
  const hint = outdated.length
    ? `${outdated.map((p) => esc(p.name)).join(', ')} ${outdated.length > 1 ? 'haben' : 'hat'} eine alte Version – bitte App neu laden.`
    : isHost
    ? (stakeWait && (duo ? g.players.length === 2 : g.players.length >= MIN_PLAYERS) ? 'Alle müssen 💶 bestätigen' : enough ? (g.state?.settings?.teams ? (g.players.length === 4 ? 'Teams mit ⇄ wählen' : 'Teams nur zu viert') : 'Alle da? Dann los!') : teamsUneven(g) ? 'Bitte 2 gegen 2 (⇄)' : duo ? (g.players.length > 2 ? 'Zu zweit heißt genau 2 – „Zu zweit“ ausschalten oder jemand geht.' : 'Warte auf deinen Gegner – zu zweit.') : `Warte auf Mitspieler – mindestens ${MIN_PLAYERS} nötig.`)
    : `Warte, bis ${esc((g.players.find((p) => p.id === g.host) || g.players[0])?.name || 'der Gastgeber')} das Spiel startet.`;

  app.innerHTML = `
    <section class="room">
      <div class="room-top">
        <h1 class="room-title">Warteraum</h1>
        ${tickerHtml()}
        <span class="code-chip">Spiel-Code <b>${esc(g.code)}</b></span>
      </div>
      <div class="table ${money ? 'short' : ''}" aria-label="Plätze am Tisch">${seats}${joinEl ? `<div class="joinpop" role="status" style="--el:-${Date.now() - joinEl.at}ms">📈 ${esc(joinEl.name)} ist an der Börse eingestiegen</div>` : ''}</div>
      ${settingsBox}
      ${ui.error ? `<div class="error" role="alert">${esc(ui.error)}</div>` : ''}
      <div class="room-actions">
        <button class="pill pill-white pill-small" type="button" id="leave">Verlassen</button>
        <button class="pill pill-white pill-small" type="button" id="invite">Freunde einladen</button>
        ${g.state?.settings?.stake && !g.state.settings.stakeOk?.[seatIn(g)] ? `<button class="pill pill-red pill-small" type="button" data-stakeok="1">💶 Ich bin dabei (${g.state.settings.stake} €)</button>` : ''}
        ${isHost ? `<button class="pill pill-red" type="button" id="start" ${enough && !outdated.length ? '' : 'disabled'}>SPIEL STARTEN</button>` : ''}
        <span class="room-hint">${hint}</span>
      </div>
    </section>`;
  document.getElementById('leave').addEventListener('click', onLeave);
  document.getElementById('invite').addEventListener('click', onInvite);
  app.querySelectorAll('[data-kick]').forEach((b) => b.addEventListener('click', async () => {
    const { error } = await sb.rpc('kick_player', { p_game: g.id, p_player: b.dataset.kick });
    if (error) { ui.error = 'Entfernen hat nicht geklappt.'; render(); }
  }));
  document.getElementById('start')?.addEventListener('click', onStart);
  document.getElementById('moneyToggle')?.addEventListener('click', () => saveSettings({ money: money ? null : { ...DEFAULT_MONEY } }));
  app.querySelectorAll('[data-tempo]').forEach((b) => b.addEventListener('click', () => saveSettings({ tempo: b.dataset.tempo === 'normal' ? null : b.dataset.tempo })));
  app.querySelectorAll('[data-rsmode]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.rsmode; saveSettings({ duo: k === 'duo' ? true : null, turbo: k === 'turbo' ? true : null, boerse: k === 'boerse' ? true : null, ...(k === 'duo' ? { teams: null } : {}) }); }));
  app.querySelectorAll('[data-hand]').forEach((b) => b.addEventListener('click', () => saveSettings((cur) => { const h = startHandOf(cur); h[b.dataset.hand] = Math.max(0, Math.min(START_HAND_MAX, h[b.dataset.hand] + Number(b.dataset.d))); return { startHand: h }; })));
  // v2.23: „Dabei?“ läuft über einen festen Listener (stakeTap), der ein Neuzeichnen des Warteraums während des Tippens übersteht
  app.querySelectorAll('[data-teampick]').forEach((b) => b.addEventListener('click', () => {
    const g = ui.game; const tp = { ...(g.state?.settings?.teamPick || {}) };
    g.players.forEach((p, i) => { const k = p.seat || p.id; if (tp[k] == null) tp[k] = i % 2; });
    tp[b.dataset.teampick] = tp[b.dataset.teampick] ? 0 : 1; saveSettings({ teamPick: tp });
  }));
  app.querySelector('[data-newsopen]')?.addEventListener('click', () => openModal('newscnt')); // v2.28 Börsen-News-Anzahl
  app.querySelectorAll('[data-setting]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.setting; if (k === 'stake') return openModal('stake'); const cur = !!ui.game.state?.settings?.[k]; saveSettings({ [k]: cur ? null : (k === 'tradeTimer' ? 20 : true), ...(!cur && k === 'turbo' ? { boerse: null, duo: null } : {}), ...(!cur && k === 'boerse' ? { turbo: null, duo: null } : {}), ...(!cur && k === 'duo' ? { turbo: null, boerse: null, teams: null } : {}), ...(!cur && k === 'teams' ? { duo: null } : {}) }); })); // Turbo, Börsen-Chaos und Zu zweit schließen sich aus
  app.querySelectorAll('[data-money]').forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset.money;
    const next = { ...money, [v]: Math.max(0, (money[v] || 0) + Number(b.dataset.d)) };
    if (!next[v]) delete next[v];
    saveSettings({ money: next });
  }));
}

const MONEY_CARD_COLORS = { 0: '#ECE7DB', 10: '#F6D98B', 20: '#F2B880', 50: '#A8D5B5', 100: '#9FC9E8', 200: '#C9B6E4', 500: '#E7A1A0' };
const NEWS_LABEL = { rallye: ['📈', 'Kursrallye'], crash: ['📉', 'Kurssturz'], hype: ['🚀', 'Hype'], blase: ['🫧', 'Blase platzt'], kapital: ['📊', 'Kapitalmaßnahme'], dividende: ['💰', 'Dividende'], steuer: ['🧾', 'Steuerprüfung'], panik: ['🔀', 'Marktpanik'], hektik: ['⚡', 'Hektik'], blind: ['🙈', 'Blindmarkt'], pfaendung: ['⚖️', 'Pfändung'], einspruch: ['✋', 'Einspruch'], duell: ['✊', 'Duell'], versicherung: ['🛡️', 'Versicherung'], geruecht: ['📢', 'Gerücht'] };
const DEFAULT_MONEY = { 0: 3, 10: 2, 50: 2, 100: 1, 200: 1, 500: 1 };

// Einstellungen im Warteraum speichern (nur Gastgeber). Liegen bis zum Start in games.state.settings.
// v0.83 Team-Wahl im Warteraum: Gastgeber tippt „Team A/B ⇄“ an; ohne Wahl gilt die Reihenfolge (1+3 gegen 2+4)
function teamPickOf(g, p, i) { const tp = g.state?.settings?.teamPick || {}; return tp[p.seat || p.id] ?? i % 2; }
function teamsUneven(g) { if (!g.state?.settings?.teams || g.players.length !== 4) return false; const a = g.players.filter((p, i) => teamPickOf(g, p, i) === 0).length; return a !== 2; }

// v2.23 Fix (Alp: „Echtgeld-Einsatz: die anderen können nicht bestätigen“): Bestätigen per pointerdown auf dem ganzen Warteraum
// (Neuzeichnen durch News/Anwesenheit hat das Tippen auf den kleinen Knopf verschluckt) + sichtbare Meldung, falls Speichern scheitert
let stakeBusy = false;
function stakeTap(e) {
  const b = e.target.closest?.('[data-stakeok]'); if (!b || ui.screen !== 'room' || !ui.game || stakeBusy) return;
  e.preventDefault(); stakeBusy = true; setTimeout(() => { stakeBusy = false; }, 800);
  const k = seatIn(ui.game) || me.id;
  saveSettings((cur) => ({ stakeOk: { ...(cur.stakeOk || {}), [k]: true } }), 'Bestätigen hat nicht geklappt – bitte nochmal tippen.');
}
app.addEventListener('pointerdown', stakeTap);
app.addEventListener('click', stakeTap);
async function saveSettings(patch, failMsg) {
  const g = ui.game;
  // patch darf eine Funktion sein (v0.84): wird bei jedem Versuch auf den frischen Stand angewendet – so gehen gleichzeitige Zusagen nicht verloren
  const merge = (base) => ({ ...(base || {}), ...(typeof patch === 'function' ? patch(base || {}) : patch) });
  let settings = merge(g.state?.settings);
  const count = settings.money ? Object.values(settings.money).reduce((a, b) => a + b, 0) : 0;
  if (count > MAX_MONEY_CARDS) return;
  ui.game = { ...g, state: { ...(g.state || {}), settings } };
  render();
  if (DEMO) return;
  for (let tries = 0; tries < 3; tries++) {
    const cur = ui.game;
    const { data, error } = await sb.from('games')
      .update({ state: { settings }, version: cur.version + 1, updated_at: new Date().toISOString() })
      .eq('id', cur.id).eq('version', cur.version).eq('status', 'lobby').select();
    if (error) { logError(`Einstellung: ${error.message}`); ui.error = failMsg || 'Einstellung konnte nicht gespeichert werden.'; return render(); }
    if (data && data.length) { ui.game = data[0]; return render(); }
    const fresh = await sb.from('games').select('*').eq('id', cur.id).single();
    if (!fresh.data || fresh.data.status !== 'lobby') return;
    settings = merge(fresh.data.state?.settings);
    ui.game = { ...fresh.data, state: { ...(fresh.data.state || {}), settings } };
  }
  if (failMsg) { ui.error = failMsg; render(); }
}

// ---------- Spieltisch ----------

const gameLocal = {}; // Auswahl auf dem eigenen Gerät (Karten, Kuhhandel-Entwurf …)
let toastMsg = '';
let online = null;      // wer gerade verbunden ist (Set von Spieler-IDs)
let offlineSince = {};  // Spieler-ID → seit wann nicht mehr verbunden
let clockOffset = 0;    // Abstand der eigenen Uhr zur Server-Uhr in ms
const now = () => Date.now() + clockOffset + (DEMO ? demoClock : 0);
let demoClock = 0;      // nur Demo: Uhr vor-/zurückstellen
let toastTimer = null;
let busy = false;

// ---------- Push-Benachrichtigungen („Du bist dran“, auch wenn die App zu ist) ----------
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushOn = () => store.get('kh_push') === 'on' && typeof Notification !== 'undefined' && Notification.permission === 'granted';
if (!DEMO && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
function keyBytes(b64) {
  const s = atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}
async function togglePush() {
  if (!PUSH_PUBLIC_KEY || DEMO) return;
  if (!pushSupported()) {
    return toast(isIOS ? 'Auf dem iPhone geht das nur, wenn die Tier Börse als App auf dem Homescreen liegt (Teilen → „Zum Home-Bildschirm“). Dann dort nochmal tippen.' : 'Dieses Gerät kann leider keine Benachrichtigungen.');
  }
  try {
    const reg = await navigator.serviceWorker.ready;
    if (pushOn()) {
      const sub = await reg.pushManager.getSubscription();
      if (sub) { await sb.rpc('delete_push', { p_endpoint: sub.endpoint }); await sub.unsubscribe(); }
      store.set('kh_push', 'off'); toast('Benachrichtigungen aus.'); return render();
    }
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return toast('Benachrichtigungen wurden nicht erlaubt (in den Handy-Einstellungen änderbar).');
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(PUSH_PUBLIC_KEY) });
    const { error } = await sb.rpc('save_push', { p_sub: sub.toJSON() });
    if (error) { logError(`Push: ${error.message}`); return toast('Konnte nicht gespeichert werden – bitte später nochmal.'); }
    store.set('kh_push', 'on'); toast('Benachrichtigungen an – du bekommst Bescheid, wenn du dran bist.'); render();
  } catch (e) {
    logError(`Push: ${e.message}`); toast('Benachrichtigungen gehen hier gerade nicht.');
  }
}

// v2.58.1: Anfrage, die nie zurückkommt, nach ms als Fehler werten (sonst passiert für den Spieler „gar nichts“)
function withTimeout(pr, ms) { return Promise.race([Promise.resolve(pr), new Promise((_, rej) => setTimeout(() => rej(new Error('keine Antwort vom Server')), ms))]); }
function toast(msg) {
  toastMsg = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastMsg = ''; render(); }, 3500);
  render();
}

// Anstupsen: auf wen wird seit über 20 Sekunden gewartet?
const NUDGE_AFTER_MS = 20000;
// Versteigerung vorbei, Auktionator entscheidet nicht: schon nach 12 s anstupsen
const nudgeAfter = (s) => (s.phase === 'auction' ? 12000 : NUDGE_AFTER_MS);
let waitKey = '';
let waitSince = 0;
let lastNudgeAt = 0;
function waitingFor() {
  const s = ui.game.state;
  if (!s || s.phase === 'ended') return null;
  let who = whoMustAct(s, now());
  if ((s.autoplay || []).includes(who)) who = null; // dafür ist der Test-Spieler da
  const key = `${who}|${ui.game.version}|${s.phase}`;
  if (key !== waitKey) {
    waitKey = key;
    waitSince = Date.now();
    if (who) setTimeout(() => { if (waitKey === key) render(); }, nudgeAfter(s) + 100);
  }
  if (DEMO && params.get('nudge')) return params.get('nudge');
  return who && Date.now() - waitSince >= nudgeAfter(s) ? who : null;
}
function sendNudge(to) {
  if (Date.now() - lastNudgeAt < 15000) return toast('Gerade erst angestupst – kurz warten.');
  lastNudgeAt = Date.now();
  const seat = ui.game.local ? dbg.viewAs : seatIn(ui.game);
  const name = ui.game.state.players.find((p) => p.id === to)?.name || '';
  if (!ui.game.local && roomChannel) roomChannel.send({ type: 'broadcast', event: 'nudge', payload: { from: seat, to } });
  toast(`${name} wurde angestupst.`);
}
function gotNudge(payload) {
  if (!payload || payload.to !== seatIn(ui.game)) return;
  const name = ui.game?.state?.players.find((p) => p.id === payload.from)?.name || 'Jemand';
  beep();
  if (soundOn()) playSound('nudge');
  toast(`${name} stupst dich an – du bist dran!`);
}

function renderPlaying() {
  const local = !!ui.game.local;
  maybeRecordResults();
  if (local) {
    // Testspiel: automatisch zu dem wechseln, der gerade handeln muss
    if (dbg.autoView && !dbg.bots) {
      const who = whoMustAct(ui.game.state, now());
      if (who && who !== dbg.viewAs) { dbg.viewAs = who; gameLocal.sel = []; gameLocal.tradeOpen = false; }
    }
  } else {
    checkSignal();
  }
  renderGame(app, {
    state: ui.game.state,
    meId: local ? dbg.viewAs : seatIn(ui.game),
    local: gameLocal,
    toastMsg,
    rerender: render,
    act,
    now,
    sound: soundOn(),
    musicName: MUSIC_NAMES[musicLevel()], // v2.33 Hintergrundmusik
    toggleMusic: () => { const order = ['off', 'low', 'on']; const next = order[(order.indexOf(musicLevel()) + 1) % order.length]; store.set('kh_music', next); setMusicLevel(DEMO ? 0 : MUSIC_LEVELS[next]); render(); },
    music: (intense) => musicUpdate(DEMO ? null : ui.game.id || 'test', intense),
    soundName: SOUND_NAMES[soundLevel()],
    toggleSound: () => { const order = ['off', 'low', 'on', 'high']; const next = order[(order.indexOf(soundLevel()) + 1) % order.length]; store.set('kh_sound', next); setVolume(SOUND_LEVELS[next]); if (next !== 'off') playSound('bid'); render(); },
    vibe: vibeOn(),
    decideSwap: !!theme.dswap, // v2.0.1 „Geld nehmen“ bei meinen Knöpfen
    rat0Low: theme.rat0 !== 'top', // v2.54 „0er legen“ unten in der Ecke
    introsOff: !!store.get('kh_intros_off') || matchMedia('(prefers-reduced-motion: reduce)').matches, // v0.63 Schalter „Intros aus“
    toggleIntros: () => { if (store.get('kh_intros_off')) store.del('kh_intros_off'); else store.set('kh_intros_off', '1'); render(); },
    toggleVibe: () => { store.set('kh_vibe', vibeOn() ? 'off' : 'on'); render(); },
    push: PUSH_PUBLIC_KEY ? pushOn() : null,
    togglePush,
    toggleFx() { theme = { ...theme, fx: theme.fx === 'aus' ? '' : 'aus' }; saveTheme(store, theme); applyTheme(theme); render(); },
    // v2.60 (Alp): ein Effekte-Knopf im Spielmenü mit allen 5 Einstellungen (wie unter Aussehen)
    fxMode: theme.fx || '', cycleFx() { const L = ['', 'meine', 'alle', 'still', 'aus']; theme = { ...theme, fx: L[(L.indexOf(theme.fx || '') + 1) % L.length] }; saveTheme(store, theme); applyTheme(theme); render(); },
    online: local ? null : onlineForDisplay(),
    standalone: isStandalone(),
    openModal,
    openGameRecap: ui.game.local ? null : () => { openModal('mystats'); modal.gid = ui.game.id; modal.gidWait = true; }, // v2.1.6
    onRematch,
    rematchId: ui.game.state?.rematchId || null,
    avatarFor: (seat) => {
      const pl = ui.game.players?.find((x) => (x.seat || x.id) === seat);
      // Testspiel: dein Platz heißt intern „me“ → dein echtes Konto (Profilbild + Shop-Avatar); Test-Spieler haben kein Konto
      const uid = local && seat === 'me' ? me.id : pl ? pl.id : seat;
      // Testspiel: Test-Spieler bekommen zufällige Shop-Avatare (pro Testspiel fest)
      if (local && seat !== 'me' && ui.game.botAvatars?.[seat]) return { shop: ui.game.botAvatars[seat] };
      const pr = profiles.get(uid) || null; const sa = shopAvatars.get(uid);
      return sa ? { ...(pr || {}), shop: sa, outfit: shopOutfits.get(uid) || null, titles: shopTitles.get(uid) || [] } : pr ? { ...pr, titles: shopTitles.get(uid) || [] } : pr;
    },
    playSound: (kind) => { if (soundOn() && !DEMO) playSound(kind); },
    reactions: activeReactions(),
    reactionList: myReactions(),
    myWeapons: () => { const pl = shopMe.plus || {}; const cur = shopMe.outfit?.ding; const R = { mythisch: 5, legendaer: 4, episch: 3, selten: 2, gewoehnlich: 1 };
      return [...(shopMe.inventory || [])].filter((id) => id.startsWith('ding:') && BOX_ITEMS[id]).map((id) => ({ id, name: BOX_ITEMS[id].name, rarity: BOX_ITEMS[id].rarity, plus: Number(pl[id]) || 0, fx: shownPlus()[id] || 0, on: id === cur }))
        .sort((a, b) => (R[b.rarity] || 0) - (R[a.rarity] || 0) || b.plus - a.plus); },
    wearWeapon: async (id) => { // v2.18.5 (Alp): eigene Figur antippen → Waffe wechseln, die anderen sehen es sofort
      // v2.58.1 (Alp: „im Spiel passiert beim Waffe-Wechseln gar nichts“): sofort anzeigen, dann speichern; Fehler zurückdrehen + melden
      const prev = shopMe.outfit || {}; const o = { ...prev }; if (id) o.ding = id; else delete o.ding;
      const clean = Object.fromEntries(Object.entries(o).filter(([, v]) => v));
      shopMe.outfit = clean; syncMyOutfit(); render();
      try {
        if (!DEMO) { const r = await withTimeout(sb.rpc('shop_set_outfit', { p_outfit: clean }), 8000); if (r.error) throw r.error; if (r.data && typeof r.data === 'object') { shopMe.outfit = r.data; syncMyOutfit(); render(); } }
      } catch (e) { shopMe.outfit = prev; syncMyOutfit(); toast(`Waffe wechseln hat nicht geklappt${e?.message ? `: ${e.message}` : ''}`); logError(`Waffe wechseln: ${e?.message || e}`); } },
    sayWait, // v2.48 Sprüche-Pause im 💬-Fenster anzeigen
    cooldowns: () => ({ scene: [lastSceneAt, SCENE_COOLDOWN], waffe: [lastWaffeAt, WAFFE_COOLDOWN], punch: [lastPunchAt, PUNCH_COOLDOWN] }), // v2.19.4 Angriffs-Karten: Countdown
    weaponFx: async (id, lvl) => { // v2.19 (Alp): im Spiel die Stufe (= Effekt und Angriff) der Waffe wechseln
      const p = Number((shopMe.plus || {})[id]) || 0; lvl = Math.max(0, Math.min(p, lvl | 0));
      const prev = { ...(shopMe.fx || {}) }; // v2.58.1: sofort anzeigen, dann speichern
      shopMe.fx = { ...prev, [id]: lvl }; if (lvl === p) delete shopMe.fx[id]; syncMyOutfit(); render();
      try { if (!DEMO) { const r = await withTimeout(sb.rpc('shop_set_fx', { p_item: id, p_level: lvl }), 8000); if (r.error) throw r.error; }
      } catch (e) { shopMe.fx = prev; syncMyOutfit(); render(); toast(`Stufe wechseln hat nicht geklappt${e?.message ? `: ${e.message}` : ''}`); logError(`Stufe wechseln: ${e?.message || e}`); } },
    isAdmin: !!ui.isAdmin, perfHud: hudOn(), // v2.32 Leistungsanzeige (Menü, nur Admins)
    pingPill: pingOn(), // v2.54 Ping & FPS für alle
    togglePing: () => { const on = !pingOn(); store.set('kh_ping', on ? '' : '0'); pingToggle(on, !!DEMO); render(); },
    togglePerfHud: () => { const on = !hudOn(); store.set('kh_perfhud', on ? '1' : ''); setPerfHud(on); render(); },
    perfMeasure: flags.perf, togglePerfMeasure: () => setFlag('perf', { on: !flags.perf }), // v2.59 Messabend (alle Handys)
    paused: !!ui.game?.paused_at, // v2.59 Pause aus dem Admin-Menü im Spiel
    adminMenu: !!ui.isAdmin || !!ui.game?.local, // v2.59 🛠️ Admin im Spiel (im Testspiel für alle zum Ausprobieren)
    pauseGame: async (on) => { if (ui.game?.local) return localPause(on); if (DEMO || !ui.game) return toast('Pausieren geht nur in einer Partie.'); const { error } = await sb.rpc(on ? 'admin_pause_game' : 'admin_resume_game', { p_game: ui.game.id }); if (error) toast(`Hat nicht geklappt: ${error.message}`); },
    canUndo: !!ui.isAdmin || !!ui.game?.local, // v2.52 Zug zurück (Admin); v2.59 auch im Testspiel
    undo: () => (ui.game?.local ? localUndo() : adminUndo(ui.game?.id)), // v2.59: auch im Testspiel
    reactionEmoji: 0,
    emojiList: REACT_EMOJI, // v0.88: Emojis im 💬-Fenster (Schnell-Emojis am Rand sind wieder weg)
    reactionBase: REACTIONS.length, // ab hier: gekaufte Shop-Sprüche
    demoPop: DEMO && params.get('pop') === '1', // Screenshots: Ergebnis-Fenster sofort zeigen
    demoPodium: DEMO && params.get('podium') === '1', // Screenshots/Tests: gleich das Siegertreppchen (im echten Spiel nicht überspringbar)
    seatTip: !DEMO || params.get('tip') === '1', // einmaliger Hinweis zur Sitzordnung (in Demo-Bildern nur mit &tip=1)
    react: sendReaction,
    buzzHint: () => buzzHint,
    rps: () => rps,
    rpsAsk: (to) => { const seat = ui.game.local ? dbg.viewAs : seatIn(ui.game); rpsSend({ type: 'ask', id: `${seat}-${Date.now()}`, from: seat, to }); },
    rpsPick: (pick) => { const seat = ui.game.local ? dbg.viewAs : seatIn(ui.game); if (rps && !rps.done) rpsSend({ type: 'pick', id: rps.id, seat, pick }); },
    rpsNo: () => { if (rps && !rps.done) rpsSend({ type: 'no', id: rps.id }); },
    rpsClose: () => { rps = null; render(); },
    sendBuzz: (n) => { const sp = ui.game?.state?.special; const seat = seatIn(ui.game); if (!sp || !seat) return; buzzHint = { seat, n, startsAt: sp.startsAt }; if (!ui.game.local && roomChannel) roomChannel.send({ type: 'broadcast', event: 'buzz', payload: { seat, n, startsAt: sp.startsAt } }); },
    canPunch: canPunch(), // Emote „Verprügeln“: gekauft oder Admin
    taglineOf: (seat) => customSayings.get(userOfSeat(seat)) || (ui.game?.local && seat === dbg.viewAs ? shopMe.custom : '') || '', // v0.63 VS-Intro: eigener Spruch
    punch: sendPunch,
    punches: punches.filter((x) => Date.now() - x.at < 4000),
    scenes: scenes.filter((x) => Date.now() - x.at < 4000),
    scene: sendScene,
    sceneOk: Object.keys(SCENE_ITEM).filter((k) => canScene(k)),
    nudgeWho: waitingFor(),
    nudge: sendNudge,
    autoplay: ui.game.state?.autoplay || [],
    canTakeover: local ? () => false : (seat) => canTakeover(seat),
    takeover: (seat) => act((s) => withAutoplay(s, seat, true)),
    selfPlay: (seat) => act((s) => withAutoplay(s, seat, false)),
    rewards: !ui.game?.local, // Dublonen gibt es nur in echten Partien (nicht im Testspiel)
    myRewards: DEMO && params.get('rw') ? (params.get('rw') === '0' ? [] : [{ kind: 'partie', amount: 10 }, { kind: 'quartett', amount: 10 }, { kind: 'sieg', amount: 25 }, { kind: 'tag', amount: 25 }, { kind: 'trank', amount: 1 }]) : myRewards && myRewards.game === ui.game?.id ? myRewards.list : null,
    onExit: () => { if (!ui.game?.local) store.del('kh_game'); gameLocal.menu = false; if (roomChannel && sb) { sb.removeChannel(roomChannel); roomChannel = null; } openStart(); },
  });
  if (DEBUG) injectDebug();
}

// Spielzug ausführen: Regeln lokal prüfen, dann neuen Stand speichern (nur wenn niemand schneller war).
// War jemand schneller, wird der Zug automatisch auf dem neuen Stand nochmal geprüft und gespeichert.
let buzzHint = null; // v0.86: schneller Buzzer-Hinweis über die Live-Verbindung
let queuedAct = null; // v0.88: Tipp während noch gespeichert wird → danach ausführen statt verschlucken
async function act(fn, { silent = false } = {}) {
  if (busy) { if (!silent) queuedAct = fn; return; }
  if (tooOld()) return toast('Bitte zuerst neu laden – dieses Spiel braucht die neue Version.');
  const attempt = () => {
    try {
      const next = fn(ui.game.state);
      return next ? { next } : null; // nichts zu tun
    } catch (e) {
      if (e instanceof GameError) { logError(`Regel: ${e.message}`); if (!silent) toast(e.message); return null; }
      logError(`Absturz: ${e.message}`);
      throw e;
    }
  };
  let r = attempt();
  if (!r) return;
  if (DEMO || ui.game.local) return applyLocal(r.next);
  busy = true;
  try {
    for (let tries = 0; tries < 3; tries++) {
      const g = ui.game;
      // v2.31 (Alp: „bei Auktionen lagt es“): eigenen Zug sofort zeigen, nicht erst nach der Antwort vom Server.
      // Klappt das Speichern nicht (jemand war schneller), kommt gleich der echte Stand und der Zug wird darauf neu versucht.
      if (tries === 0 && !silent) { ui.game = { ...g, state: r.next, version: g.version, pending: true }; render(); }
      const tSave = performance.now(); // v2.32 Leistungsanzeige: wie lange braucht der Server
      const { data, error } = await sb.from('games')
        .update({ state: r.next, status: r.next.phase === 'ended' ? 'ended' : 'playing', version: g.version + 1, updated_at: new Date().toISOString() })
        .eq('id', g.id).eq('version', g.version)
        .select();
      if (error) { logError(`Speichern: ${error.message}`); if (ui.game.pending) { ui.game = g; render(); } return toast('Verbindung hakt – bitte nochmal versuchen.'); }
      hudServer(performance.now() - tSave, !(data && data.length));
      if (data && data.length) { ui.game = data[0]; return render(); }
      // Jemand war schneller: neuen Stand holen und den Zug darauf nochmal versuchen
      const fresh = await sb.from('games').select('*').eq('id', g.id).single();
      if (!fresh.data) return toast('Verbindung hakt – bitte nochmal versuchen.');
      ui.game = fresh.data;
      render();
      r = attempt(); // z. B. Gebot ist inzwischen zu niedrig → Hinweis statt Speichern
      if (!r) return;
    }
    toast('Gerade ist viel los – bitte nochmal tippen.');
  } finally {
    busy = false;
    if (queuedAct) { const q = queuedAct; queuedAct = null; setTimeout(() => act(q), 0); }
  }
}

// ---------- Test-Spieler übernimmt für jemanden, der weg ist ----------

const TAKEOVER_AFTER_MS = 2 * 60 * 1000;
const nameOfSeat = (s, seat) => s.players.find((p) => p.id === seat)?.name || '?';
function withAutoplay(prev, seat, on) {
  const s = JSON.parse(JSON.stringify(prev));
  const list = new Set(s.autoplay || []);
  if (on === list.has(seat)) return null;
  if (on) list.add(seat); else list.delete(seat);
  s.autoplay = [...list];
  if (s.logTotal != null) s.logTotal += 1;
  s.log.push(on ? `Ein Test-Spieler spielt jetzt für ${nameOfSeat(s, seat)}.` : `${nameOfSeat(s, seat)} spielt wieder selbst.`);
  return s;
}
function canTakeover(seat) {
  const s = ui.game?.state;
  if (!s || s.phase === 'ended' || (s.autoplay || []).includes(seat) || seat === seatIn(ui.game)) return false;
  if (DEMO && params.get('takeover')) return seat === params.get('takeover');
  return !!(online && offlineSince[seat] && Date.now() - offlineSince[seat] >= TAKEOVER_AFTER_MS);
}
// Test-Spieler halten die Verschnaufpause nach einem Ergebnis ein (wie echte Spieler)
let calmLog = -1;
let calmAt = 0;
function botCalm(s) {
  if (logNo(s) !== calmLog) { calmLog = logNo(s); calmAt = Date.now(); }
  if (showBusy()) return true; // v0.77: Quartett-Show läuft – erst danach geht es weiter
  return s.phase === 'turn' && CALM_TYPES.includes(s.lastEvent?.type) && Date.now() - calmAt < calmFor(s.lastEvent, s.deck.length, s) + 300;
}
// Wer lässt die Test-Spieler laufen? Der erste Spieler am Tisch, der online ist und selbst spielt.
function botRunner() {
  const s = ui.game.state;
  const shown = onlineForDisplay();
  return s.players.map((p) => p.id).find((id) => !(s.autoplay || []).includes(id) && (!shown || shown.has(id))) || null;
}
setInterval(() => {
  if (DEMO || ui.screen !== 'playing' || !ui.game || ui.game.local || busy) return;
  const s = ui.game.state;
  if (!s?.autoplay?.length || s.phase === 'ended' || tooOld()) return;
  if (botRunner() !== seatIn(ui.game) || botCalm(s)) return;
  act((st) => botStep(st, st.autoplay || [], now()), { silent: true }).catch((e) => logError(`Test-Spieler: ${e.message}`));
}, 1500);

// ---------- Signal, wenn man gefragt ist (Ton + Vibration) ----------

const soundOn = () => store.get('kh_sound') !== 'off';
// Lautstärke: aus / leise / mittel / laut (alte Einstellung „on“ = mittel)
const SOUND_LEVELS = { off: 0, low: 0.35, on: 1, high: 1.8 };
const SOUND_NAMES = { off: 'aus', low: 'leise', on: 'mittel', high: 'laut' };
const soundLevel = () => (SOUND_LEVELS[store.get('kh_sound')] != null ? store.get('kh_sound') : 'on');
setVolume(SOUND_LEVELS[soundLevel()]);
// v2.33 Musik: aus / leise / mittel (Standard leise)
const MUSIC_LEVELS = { off: 0, low: 0.6, on: 1 };
const MUSIC_NAMES = { off: 'aus', low: 'leise', on: 'mittel' };
const musicLevel = () => (MUSIC_LEVELS[store.get('kh_music')] != null ? store.get('kh_music') : 'low');
setMusicLevel(DEMO ? 0 : MUSIC_LEVELS[musicLevel()]);
const vibeOn = () => store.get('kh_vibe') !== 'off';
let lastNeed = '';
const baseTitle = document.title;

function beep() {
  haptic('turn', vibeOn()); // v2.38.1 (Alp): kein Ton mehr, wenn man dran ist – nur noch Vibration
}

// Prüft bei jedem Neuzeichnen, ob man neu gefragt ist: dran, herausgefordert oder muss zahlen
function checkSignal() {
  const s = ui.game?.state;
  if (!s || DEMO) return;
  let need = '';
  const seat = seatIn(ui.game);
  if (s.phase === 'turn' && s.players[s.turn]?.id === seat) need = 'turn';
  else if (s.phase === 'payment' && s.payment?.payer === seat) need = 'pay';
  else if (s.phase === 'trade' && s.trade?.target === seat) need = 'trade';
  else if (s.phase === 'rat' && ratCurrent(s) === seat) need = 'rat';
  else if (s.phase === 'block' && s.block?.player === seat) need = 'block';
  else if (s.phase === 'veto' && s.veto?.target === seat) need = 'veto'; // v2.25
  else if (s.phase === 'special') {
    const st = specialStage(s, now());
    if (st === 'decide' && s.special.revealer === seat) need = 'special';
    else if (st === 'rps' && (s.special.rps ? s.special.rps.players.includes(seat) : (specialTop(s, now())?.players || []).includes(seat))) need = `rps${s.special.rps?.round || 1}`;
    else if (st === 'wait' && s.special.revealer !== seat) need = 'buzz';
  }
  const key = need ? `${need}|${logNo(s)}` : '';
  if (key && key !== lastNeed) {
    // v2.37.1 (Alp): „Du bist dran“ erst, wenn das Ergebnis vorher ausgespielt ist (Geld fliegt, Tier wandert) – nicht mittendrin
    const wait = need === 'turn' && ['auction_won', 'special_won', 'trade', 'rat_taken', 'pfaendung', 'einspruch', 'duel_end', 'money_drawn'].includes(s.lastEvent?.type) ? 2600 : 0;
    if (wait) setTimeout(() => { if (lastNeed === key) beep(); }, wait); else beep();
  }
  lastNeed = key;
  document.title = need ? '● Du bist dran – Tier Börse' : baseTitle;
}

// ---------- Countdown der Versteigerung ticken lassen ----------
let lastAucTick = '';

setInterval(() => {
  if (ui.screen !== 'playing') return;
  const w = app.querySelector('[data-wake]');
  if (w && now() >= Number(w.dataset.wake)) { render(); return; } // Buzzer-Countdown: nächste Zahl
  const el = app.querySelector('[data-ends]');
  if (!el) return;
  const t = now();
  const ends = Number(el.dataset.ends);
  const left = ends - t;
  if (left <= 0) {
    if (!el.classList.contains('over')) render(); // Zeit gerade abgelaufen: Knöpfe umschalten
    return;
  }
  const pct = Math.min(100, (left / Number(el.dataset.total)) * 100);
  const secs = Math.ceil(left / 1000);
  if (el.dataset.fmt === 'n') { // Ring um die Karte
    const ring = el.querySelector('.ringp');
    if (ring) ring.style.strokeDashoffset = String(100 - pct);
    const sec = el.querySelector('.ringsec');
    if (sec) sec.textContent = String(secs);
    el.classList.toggle('low', secs <= 3);
    // letzte 3 Sekunden: Tick-Ton, damit Last-Second-Gebote spannend werden
    const tk = `${ends}|${secs}`;
    if (secs <= 3 && lastAucTick !== tk) { lastAucTick = tk; if (soundOn()) playSound('tick'); }
    return;
  }
  const bar = el.querySelector('i');
  const txt = el.querySelector('span');
  if (bar) bar.style.width = `${pct}%`;
  if (txt) txt.textContent = `noch ${secs} s`;
}, 100);

// ---------- Debug-Modus ----------

function startLocalGame(n, modeSettings = null) {
  // v2.58: Test-Spieler mit Charakter im Namen (Draufgänger / Vorsichtig / Zocker)
  const players = [{ id: 'me', name: me.name || 'Ich' }, ...Array.from({ length: n - 1 }, (_, i) => ({ id: `t${i + 1}`, name: PERSONA_NAME[PERSONAS[i % PERSONAS.length]] }))];
  let state = createGame({ startRps: !new URLSearchParams(location.search).has('spaet'), now: now(), players, seed: Math.floor(Math.random() * 2 ** 31), settings: modeSettings ? (Object.keys(modeSettings).length ? modeSettings : null) : (store.get('kh_dbg_money') || store.get('kh_dbg_boerse') || new URLSearchParams(location.search).has('boerse')) ? { ...(store.get('kh_dbg_money') ? { money: { ...DEFAULT_MONEY } } : {}), ...(store.get('kh_dbg_boerse') || new URLSearchParams(location.search).has('boerse') ? { boerse: true } : {}) } : null });
  // Debug „?spaet=1“: Test-Spieler spielen bis kurz vor Schluss vor (viele Tiere, viel Geld) – zum Prüfen voller Plätze
  if (new URLSearchParams(location.search).has('spaet')) {
    let t = now(), k = 0;
    const ids = players.map((p) => p.id);
    while ((state.deck.length > 14 || state.phase !== 'turn') && state.phase !== 'ended' && k++ < 6000) { try { const n = botStep(state, ids, t); if (n) state = n; } catch { /* weiter */ } t += 700; }
  }
  Object.keys(gameLocal).forEach((k) => delete gameLocal[k]);
  dbg.viewAs = 'me'; dbg.bots = true; dbg.autoView = false; dbg.botAt = 0; // v2.58: Test-Spieler spielen von Anfang an selbst
  // Test-Spieler: zufällige, verschiedene Shop-Avatare (nicht deiner)
  const pool = SHOP_AVATARS.map((a) => a.id).filter((id) => id !== shopMe.active).sort(() => Math.random() - 0.5);
  const botAvatars = Object.fromEntries(players.slice(1).map((p, i) => [p.id, pool[i]]));
  ui.game = { id: 'local', local: true, version: 0, status: 'playing', players, state, botAvatars };
  ui.screen = 'playing';
  render();
}

// v2.59 (Alp: Admin-Funktionen auch im Testspiel): Verlauf für „Zug zurück“, Pause verschiebt alle Zeiten
const localHist = [];
const shiftTimes = (j, d) => (typeof j === 'number' ? (j >= 1500000000000 && j <= 4000000000000 ? j + d : j) : Array.isArray(j) ? j.map((x) => shiftTimes(x, d)) : j && typeof j === 'object' ? Object.fromEntries(Object.entries(j).map(([k, v]) => [k, shiftTimes(v, d)])) : j);
function localUndo() {
  if (!ui.game?.local || !localHist.length) return toast('Kein Zug zum Zurücknehmen.');
  const prev = localHist.pop();
  ui.game = { ...ui.game, state: prev, version: (ui.game.version || 0) + 1, status: 'playing' }; dbg.botAt = Date.now() + 2500; render();
}
function localPause(on) {
  if (!ui.game?.local) return;
  if (on && !ui.game.paused_at) ui.game = { ...ui.game, paused_at: new Date().toISOString(), pausedMs: now() };
  else if (!on && ui.game.paused_at) { const d = Math.round(now() - (ui.game.pausedMs || now())); ui.game = { ...ui.game, paused_at: null, pausedMs: null, state: shiftTimes(ui.game.state, d), version: (ui.game.version || 0) + 1 }; dbg.botAt = Date.now() + 1500; }
  syncPause(ui.game); render();
}
function applyLocal(next) {
  if (ui.game?.paused_at) return; // v2.59: in der Pause passiert nichts
  if (ui.game?.state && ui.game.state !== next) { localHist.push(ui.game.state); if (localHist.length > 40) localHist.shift(); }
  if (dbg.fast && next.phase === 'auction' && next.auction.endsAt != null) {
    next.auction.endsAt = Math.min(next.auction.endsAt, now() + 5000);
  }
ui.game = { ...ui.game, state: next, version: (ui.game.version || 0) + 1, status: next.phase === 'ended' ? 'ended' : 'playing' };
  render();
}

// Test-Spieler spielen automatisch
setInterval(() => {
  if (!DEBUG || !dbg.bots || ui.screen !== 'playing' || !ui.game?.local) return;
  const s = ui.game.state;
  if (s.phase === 'ended' || botCalm(s)) return;
  const bots = s.players.map((p) => p.id).filter((id) => id !== 'me');
  // v2.58: Bedenkzeit je Tempo – nach jeder Änderung am Tisch warten die Test-Spieler kurz, wie echte Mitspieler
  const ver = ui.game.version || 0;
  if (ver !== dbg.botSeen) { dbg.botSeen = ver; dbg.botAt = Date.now() + botDelay(s, dbg.tempo); }
  if (Date.now() < dbg.botAt) return;
  try {
    const next = botStep(s, bots, now());
    if (next) applyLocal(next);
  } catch (e) {
    logError(`Test-Spieler: ${e.message}`);
  }
}, 250);

function debugInfo() {
  const g = ui.game;
  const s = g?.state;
  const nameOf = (id) => s?.players.find((p) => p.id === id)?.name || '–';
  return {
    local: !!g?.local,
    version: APP_VERSION,
    gameId: g?.id,
    channel: g?.local ? '–' : (roomChannel ? roomChannel.state : 'keine'),
    lastSync: dbg.lastSync ? `vor ${Math.round((Date.now() - dbg.lastSync) / 1000)} s` : '–',
    clockOffset,
    gameVersion: g?.version ?? '–',
    phase: s?.phase || '–',
    turnName: s ? s.players[s.turn]?.name : '–',
    online: online ? [...online].map(nameOf).join(', ') || 'niemand' : '–',
    errors: dbg.errors,
    players: s?.players || [],
    viewAs: dbg.viewAs,
    viewName: nameOf(dbg.viewAs),
    boerse: !!ui.game?.state?.kurse, // v2.60: Börsen-Werkzeuge im Debug-Fenster
    newsKinds: NEWS_KINDS.map((k) => [k, NEWS_LABEL[k] ? `${NEWS_LABEL[k][0]} ${NEWS_LABEL[k][1]}` : k]),
    animals: ANIMALS.map((a) => [a.id, a.name]),
    autoView: dbg.autoView,
    bots: dbg.bots,
    fast: dbg.fast,
    tempo: dbg.tempo,
    reportText: dbg.reportText,
  };
}

function injectDebug() {
  const stage = document.getElementById('stage');
  if (!stage) return;
  const d = debugInfo();
  stage.querySelectorAll(':scope > .dchips, :scope > .dpanel, :scope > .dback').forEach((x) => x.remove()); // v1.9.1: nicht bei jedem Neuzeichnen doppelt anhängen (Tisch wurde immer voller und langsamer)
  stage.insertAdjacentHTML('beforeend', debugChips(d) + (dbg.panel ? '<button type="button" class="dback" data-dbg="panel" aria-label="Debug schließen"></button>' + debugPanel(d) : '')); // v1.9.1: daneben tippen schließt
  // v0.68: Das Spiel zeichnet sich ständig neu – Scroll-Stand und offene Abschnitte des Infofensters merken,
  // sonst springt es beim Scrollen immer wieder nach oben (Alp)
  const body = stage.querySelector('.dpanel .dbody');
  if (body) {
    body.scrollTop = dbg.scroll || 0;
    body.addEventListener('scroll', () => { dbg.scroll = body.scrollTop; }, { passive: true });
    body.querySelectorAll('details[data-sec]').forEach((el) => {
      el.open = (dbg.open || { tools: true, short: true })[el.dataset.sec] ?? false;
      el.addEventListener('toggle', () => { dbg.open = { ...(dbg.open || { tools: true, short: true }), [el.dataset.sec]: el.open }; });
    });
    body.scrollTop = dbg.scroll || 0;
  }
}

function buildReport() {
  return JSON.stringify({
    version: APP_VERSION,
    zeit: new Date().toISOString(),
    geraet: navigator.userAgent,
    ich: { id: me.id, name: me.name },
    info: (({ players, reportText, ...rest }) => rest)(debugInfo()),
    spiel: ui.game ? { id: ui.game.id, version: ui.game.version, status: ui.game.status, state: ui.game.state } : null,
  }, null, 1);
}

function debugShortcut(kind) {
  const s = JSON.parse(JSON.stringify(ui.game.state));
  if (kind === 'forward') {
    if (s.phase !== 'turn') return toast('Vorspulen geht nur, wenn gerade niemand versteigert oder handelt.');
    while (s.deck.length > 2) {
      const card = s.deck.shift();
      if (card === 'esel' && s.donkeysDrawn < 4) {
        const payout = DONKEY_PAYOUTS[s.donkeysDrawn++];
        s.players.forEach((p) => { p.money.push(payout); p.money.sort((a, b) => a - b); });
      }
      const lucky = s.players[Math.floor(Math.random() * s.players.length)];
      if (isNewsCard(card)) continue; // Börsen-News beim Vorspulen einfach weglegen
      if (isMoneyCard(card)) { lucky.money.push(moneyValue(card)); lucky.money.sort((a, b) => a - b); }
      else if (isSpecialCard(card)) (lucky.specials = lucky.specials || []).push(specialAnimal(card));
      else lucky.animals[card] = (lucky.animals[card] || 0) + 1;
    }
    s.log.push('Debug: vorgespult.');
  } else if (kind === 'donkey') {
    const i = s.deck.indexOf('esel');
    if (i < 0) return toast('Kein Esel mehr im Stapel.');
    s.deck.splice(i, 1);
    s.deck.unshift('esel');
    s.log.push('Debug: Esel liegt oben.');
  } else if (kind === 'rat' || kind === 'special' || kind === 'news') {
    const i = s.deck.findIndex((c) => (kind === 'rat' ? c === RAT : kind === 'news' ? isNewsCard(c) : isSpecialCard(c)));
    if (i < 0) return toast(kind === 'rat' ? 'Keine Ratte mehr im Stapel.' : kind === 'news' ? 'Keine Börsen-News im Stapel (nur in der Spielart Börsen-Chaos).' : 'Keine Spezialkarte mehr im Stapel.');
    s.deck.unshift(...s.deck.splice(i, 1));
    s.log.push(kind === 'rat' ? 'Debug: Ratte liegt oben.' : kind === 'news' ? 'Debug: Börsen-News liegt oben.' : 'Debug: Spezialkarte liegt oben.');
  } else if (kind === 'newsK') { // v2.60: bestimmte Börsen-News oben auf den Stapel (neu erzeugt)
    const nk = document.getElementById('dbgNewsK')?.value; const an = document.getElementById('dbgNewsA')?.value || 'kuh';
    if (!nk) return;
    const card = ['rallye', 'crash'].includes(nk) ? `news-${nk}-${an}-60` : ['hype', 'blase'].includes(nk) ? `news-${nk}-${an}` : `news-${nk}`;
    s.deck.unshift(card); s.log.push(`Debug: ${card} liegt oben.`);
  } else if (kind === 'hand') {
    const hk = arguments[1]; s.hands = s.hands || {}; (s.hands[dbg.viewAs] = s.hands[dbg.viewAs] || []).push(hk); s.log.push(`Debug: Handkarte ${hk}.`);
  } else if (kind === 'kurs') {
    const an = document.getElementById('dbgKursA')?.value || 'kuh'; const f = Number(arguments[1]); s.kurse = s.kurse || {};
    if (f === 1) delete s.kurse[an]; else if (f === 0) s.kurse[an] = -100; else s.kurse[an] = Math.round((100 + (s.kurse[an] || 0)) * f) - 100;
    s.log.push(`Debug: Kurs ${an} gesetzt.`);
  } else if (kind === 'broke') {
    s.players.find((p) => p.id === dbg.viewAs).money = [0, 10];
    s.log.push('Debug: Geld geleert.');
  } else if (['quartets', 'end', 'trade22', 'rich', 'zoo'].includes(kind)) {
    if (s.phase !== 'turn') return toast('Das geht nur, wenn gerade niemand versteigert oder handelt.');
    const meP = s.players.find((p) => p.id === dbg.viewAs) || s.players[0];
    const others = s.players.filter((p) => p !== meP);
    // n Karten eines Tiers zu „to“ holen: erst aus dem Stapel, dann von den anderen
    const take = (id, n, to) => {
      let got = 0;
      while (got < n) {
        const i = s.deck.indexOf(id);
        if (i >= 0) { s.deck.splice(i, 1); got++; continue; }
        const from = s.players.find((p) => p !== to && (p.animals[id] || 0) > 0);
        if (!from) break;
        from.animals[id]--; if (!from.animals[id]) delete from.animals[id]; got++;
      }
      to.animals[id] = (to.animals[id] || 0) + got;
    };
    const kinds = animalsOf(s).map((a) => a.id);
    if (kind === 'quartets' || kind === 'end') {
      // jede Tierart komplett an einen Spieler (reihum, du zuerst), alle Ratten an den Nächsten
      const order = [meP, ...others];
      kinds.forEach((id, k) => take(id, 4, order[k % order.length]));
      const ratTotal = s.players.reduce((t, p) => t + (p.animals[RAT] || 0), 0) + s.deck.filter((c) => c === RAT).length;
      if (ratTotal) take(RAT, ratTotal, order[1] || meP);
      s.log.push('Debug: Quartette verteilt.');
      if (kind === 'end') {
        s.deck = s.deck.filter((c) => !kinds.includes(c) && c !== RAT);
        try { return applyLocal(debugEnd(s)); } catch (err) { return toast(err.message); }
      }
    } else if (kind === 'trade22') {
      // du und der Nächste haben je 2× dieselbe Tierart → Kuhhandel um 2 testen
      const id = kinds.find((a) => !s.players.some((p) => p.animals[a] === 4)) || kinds[0];
      take(id, 2, meP); take(id, 2, others[0]);
      s.log.push(`Debug: ${id} 2 gegen 2.`);
    } else if (kind === 'rich') {
      meP.money = [0, 0, 10, 10, 10, 20, 20, 50, 50, 100, 100, 200, 500];
      s.log.push('Debug: viel Geld.');
    } else if (kind === 'zoo') {
      kinds.forEach((id, k) => take(id, 1 + (k % 3), meP));
      s.log.push('Debug: viele Tiere.');
    }
  }
  applyLocal(s);
}

app.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-dbg]');
  if (!b || !DEBUG) return;
  e.stopPropagation();
  const k = b.dataset.dbg;
  const players = ui.game?.state?.players || [];
  if (k === 'panel') { dbg.panel = !dbg.panel; dbg.reportText = ''; }
  else if (k === 'cycleView') { const i = players.findIndex((p) => p.id === dbg.viewAs); dbg.viewAs = players[(i + 1) % players.length].id; dbg.autoView = false; gameLocal.sel = []; gameLocal.tradeOpen = false; }
  else if (k === 'view') { dbg.viewAs = b.dataset.v; dbg.autoView = false; gameLocal.sel = []; gameLocal.tradeOpen = false; }
  else if (k === 'autoView') dbg.autoView = !dbg.autoView;
  else if (k === 'bots') { dbg.bots = !dbg.bots; if (dbg.bots) { dbg.viewAs = 'me'; dbg.autoView = false; } }
  else if (k === 'fast') dbg.fast = !dbg.fast;
  else if (k === 'tempo') { dbg.tempo = b.dataset.v; store.set('kh_bot_tempo', b.dataset.v); dbg.botAt = 0; } // v2.58
  else if (k === 'reload') { await resync(); }
  else if (['forward', 'donkey', 'rat', 'special', 'news', 'broke', 'quartets', 'end', 'trade22', 'rich', 'zoo'].includes(k)) { dbg.panel = false; return debugShortcut(k); }
  else if (['newsK', 'hand', 'kurs'].includes(k)) return debugShortcut(k, b.dataset.v); // v2.60: Fenster bleibt offen
  else if (k === 'report') {
    const text = buildReport();
    try { await navigator.clipboard.writeText(text); dbg.reportText = ''; toast('Fehlerbericht kopiert – einfach an Claude schicken.'); return; }
    catch { dbg.reportText = text; }
  }
  render();
}, true);

// ---------- Supabase ----------

async function connect() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  const { data: { session } } = await sb.auth.getSession();
  await syncClock();
  setInterval(syncClock, 60000);
  if (session && !session.user.is_anonymous) {
    setMe(session.user);
    return true;
  }
  return false; // Anmeldung nötig
}

// ---------- Konten: Name + Passwort ----------

// Aus dem Namen wird intern eine E-Mail-Adresse (wird nirgends benutzt, nur für die Anmeldung)
const emailFor = (name) => {
  const slug = name.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return slug ? `${slug}@kuhhandel.app` : null;
};

function setMe(user) {
  me.id = user.id;
  me.name = user.user_metadata?.name || store.get('kh_name') || 'Spieler';
  store.set('kh_name', me.name);
  if (sb && !DEMO) refreshVoices(sb); // v2.38 Liste der eigenen Stimmen holen
}

function authMessage(err) {
  const m = (err?.message || '').toLowerCase();
  if (m.includes('invalid login')) return 'Name oder Passwort stimmt nicht.';
  if (m.includes('already') || m.includes('registered')) return 'Den Namen gibt es schon – bitte anmelden.';
  if (m.includes('password')) return 'Das Passwort muss mindestens 6 Zeichen haben.';
  if (m.includes('confirm')) return 'Konto noch nicht freigeschaltet – in Supabase muss „Confirm email“ ausgeschaltet sein.';
  return 'Das hat nicht geklappt – bitte nochmal versuchen.';
}

async function doAuth(name, pw) {
  const email = emailFor(name);
  if (!email) { auth.error = 'Bitte einen Namen mit Buchstaben oder Zahlen.'; return render(); }
  auth.busy = true; auth.error = ''; render();
  let user = null;
  let err = null;
  if (auth.mode === 'create') {
    const { data: { session } } = await sb.auth.getSession();
    if (session?.user?.is_anonymous) {
      // Bisheriges Gerät übernehmen: laufende Spiele bleiben erhalten
      const r = await sb.auth.updateUser({ email, password: pw, data: { name } });
      if (!r.error && r.data?.user?.email) user = r.data.user;
    }
    if (!user) {
      const r = await sb.auth.signUp({ email, password: pw, options: { data: { name } } });
      err = r.error;
      user = r.data?.session ? r.data.user : null;
      if (!err && !user) err = { message: 'confirm' };
    }
  } else {
    const r = await sb.auth.signInWithPassword({ email, password: pw });
    err = r.error;
    user = r.data?.user || null;
  }
  auth.busy = false;
  if (err || !user) { auth.error = authMessage(err); logError(`Anmeldung: ${err?.message}`); return render(); }
  setMe(user);
  if (!user.user_metadata?.name) await sb.auth.updateUser({ data: { name } });
  await saveProfile({});
  afterLogin();
}

async function doLogout() {
  if (roomChannel) { sb.removeChannel(roomChannel); roomChannel = null; }
  await sb.auth.signOut();
  store.del('kh_game');
  me = { id: null, name: me.name };
  auth = { mode: 'login', error: '', busy: false };
  ui.screen = 'login';
  render();
}

// ---------- Profile (Spielerbild) ----------

async function loadProfiles(ids) {
  if (!sb || DEMO) return;
  const missing = [...new Set(ids)].filter((id) => id && !profiles.has(id));
  if (!missing.length) return;
  const { data } = await sb.from('profiles').select('id, name, animal, color').in('id', missing);
  (data || []).forEach((p) => profiles.set(p.id, p));
  // gekaufte Shop-Avatare der Mitspieler (öffentlich lesbar über eine eigene Funktion; fehlt sie noch, bleibt es beim Profilbild)
  // v0.91: Outfits mitladen (fehlt die Funktion noch, nur die Avatare wie bisher)
  let sa = await sb.rpc('shop_public_outfits', { p_ids: missing }).then((r) => r, () => ({ data: null, error: true }));
  if (sa?.error || !sa?.data) sa = await sb.rpc('shop_public_avatars', { p_ids: missing }).then((r) => r, () => ({ data: null }));
  (sa?.data || []).forEach((r) => { if (r.active_avatar) shopAvatars.set(r.user_id, r.active_avatar); if (r.outfit && Object.keys(r.outfit).length) shopOutfits.set(r.user_id, r.outfit); });
  loadTitles();
  const cs = await sb.rpc('shop_public_sayings', { p_ids: missing }).then((r) => r, () => ({ data: null })); // v0.63
  (cs?.data || []).forEach((r) => { if (r.text) customSayings.set(r.user_id, r.text); });
  if (data?.length || sa?.data?.length || cs?.data?.length) render();
}

// ---------- Shop (v0.48): Dublonen, Avatare, Sprüche ----------

// v2.3: eigenes Outfit für Tisch/Startseite – mit dem Plus der Teile (Leuchten)
// v2.4.1 (Alp): eigene Figur überall mit Leuchten (Startseite, Profil, Geschenk)
function shownPlus() { const m = {}; for (const [id, p] of Object.entries(shopMe.plus || {})) { const f = (shopMe.fx || {})[id]; const v = f != null ? Math.min(f, p) : p; if (v > 0) m[id] = v; } return m; } // v2.5: gewählter Effekt
function myFit() { const o = shopMe.outfit || {}; const pl = shownPlus(); return Object.keys(pl).length ? { ...o, plus: pl } : o; }
function syncMyOutfit() {
  const o = shopMe.outfit || {}; const pl = shownPlus();
  if (Object.keys(o).length) shopOutfits.set(me.id, Object.keys(pl).length ? { ...o, plus: pl } : o); else shopOutfits.delete(me.id);
  sendMyOutfit(); // v2.31 (Alp: „von den anderen werden nicht die richtigen Waffen angezeigt“): jede Änderung sofort an den Tisch – auch im Warteraum
}
// v2.31: eigene Ausrüstung an alle am Tisch schicken (nach dem Verbinden, wenn jemand dazukommt, nach jeder Änderung)
let outfitSentAt = 0;
function sendMyOutfit() {
  if (!me || !ui.game || ui.game.local || DEMO || !roomChannel) return;
  if (shopMe.state !== 'ok') return; // v2.34.1: erst wenn der eigene Shop geladen ist – sonst ging „nichts an“ raus und die anderen sahen keine Waffe/Stufe (keine Attacke bei der Siegerehrung)
  outfitSentAt = Date.now();
  try { roomChannel.send({ type: 'broadcast', event: 'outfit', payload: { uid: me.id, outfit: shopOutfits.get(me.id) || {} } }); } catch { /* egal */ }
}
// v2.31: Ausrüstung der Mitspieler frisch laden (vorher nur einmal pro Sitzung → nach einem Wechsel im Shop sahen die anderen die alte Waffe)
const outfitsFreshAt = new Map();
async function refreshOutfits(ids, force = false) {
  if (!sb || DEMO) return;
  const list = [...new Set(ids)].filter((id) => id && id !== me?.id && (force || Date.now() - (outfitsFreshAt.get(id) || 0) > 20000));
  if (!list.length) return;
  list.forEach((id) => outfitsFreshAt.set(id, Date.now()));
  const r = await sb.rpc('shop_public_outfits', { p_ids: list }).then((x) => x, () => ({ error: true }));
  if (r?.error || !r?.data) return;
  let changed = false;
  const got = new Set();
  r.data.forEach((row) => { got.add(row.user_id); if (row.active_avatar && shopAvatars.get(row.user_id) !== row.active_avatar) { shopAvatars.set(row.user_id, row.active_avatar); changed = true; }
    const o = row.outfit && Object.keys(row.outfit).length ? row.outfit : null; const old = shopOutfits.get(row.user_id) || null;
    if (JSON.stringify(o) !== JSON.stringify(old)) { if (o) shopOutfits.set(row.user_id, o); else shopOutfits.delete(row.user_id); changed = true; } });
  if (changed && (ui.screen === 'playing' || ui.screen === 'room')) render();
}
function myReactions() {
  setSayings([...REACTIONS, ...(shopMe.owned.has(SHOP_CUSTOM.id) && shopMe.custom ? [shopMe.custom] : []), ...SHOP_SAYINGS.filter((x) => shopMe.owned.has(x.id)).map((x) => x.text)]); // v2.41 fürs Sprach-Studio
  // v1.3 Fix: auch direkt im Spiel (nach Neuladen/Update) die gekauften Sachen laden – vorher nur über die Startseite → Sprüche/Emotes „weg“
  if (shopMe.state === 'idle') loadShop();
  return [...REACTIONS, ...(shopMe.owned.has(SHOP_CUSTOM.id) && shopMe.custom ? [shopMe.custom] : []), ...SHOP_SAYINGS.filter((x) => shopMe.owned.has(x.id)).map((x) => x.text)]; // v0.58: nur Sprüche; v0.63: eigener Spruch zuerst
}

// v0.91 Erfolgs-Zubehör: wer gerade den Rekord hält (Krone, Rattenschwanz, Geldregen)
let titlesAt = 0;
async function loadTitles() {
  if (!sb || DEMO || Date.now() - titlesAt < 60000) return; titlesAt = Date.now();
  const { data, error } = await sb.rpc('shop_titles').then((r) => r, () => ({ error: true }));
  if (error || !data) return;
  const m = new Map(); data.forEach((r) => { if (r.user_id) m.set(r.user_id, [...(m.get(r.user_id) || []), r.title]); });
  shopTitles = m; render();
}
// v1.7.1 Geschenke: beim Öffnen der Startseite „🎁 Nico hat dir … geschenkt“
async function loadGifts() {
  const r = await sb.from('shop_gifts').select('id, from_user, item_id').eq('seen', false).order('id').limit(10).then((x) => x, () => null);
  const list = r?.data || []; if (!list.length) return;
  const need = [...new Set(list.map((g) => g.from_user))].filter((id) => !profiles.get(id));
  if (need.length) { const pr = await sb.from('profiles').select('id, name, animal, color').in('id', need).then((x) => x, () => null); for (const p of pr?.data || []) profiles.set(p.id, p); }
  showGifts(list.map((g) => ({ from: profiles.get(g.from_user)?.name || 'Jemand', item: g.item_id })));
}
function showGifts(gifts) { if (!gifts.length || modal || ui.screen !== 'start') return; modal = { kind: 'gift', gifts }; render(); }
function giftBody() {
  const g = modal.gifts; const it = (id) => BOX_ITEMS[id] || { name: id, rarity: 'gewoehnlich', slot: 'ding' };
  const first = g[0]; const o = { ...(shopMe.outfit || {}) }; o[it(first.item).slot] = first.item; delete o.fx;
  return `<div class="giftpop r-${it(first.item).rarity}"><div class="gp-rays"></div><div class="gp-fig">${shopAvatarFull(shopMe.active || 'noergler', 'gp-av', o)}</div>
    <h2>🎁 Geschenk!</h2>${g.map((x) => `<p class="mtext"><b>${esc(x.from)}</b> hat dir <b class="gp-it">${esc(it(x.item).name)}</b> geschenkt.</p>`).join('')}
    <button type="button" class="abtn primary gp-ok" data-m="giftOk">Danke! 🙌</button></div>`;
}
// v2.2 (Alp): beim Öffnen der App einmal am Tag „Deine Gratis-Kiste ist bereit“ – mit Serie und fast fertigen Sets
function kistePopMaybe() {
  if (DEMO || !me.id || ui.game || modal || ui.screen !== 'start') return;
  if (!store.get('kh_tut_' + me.id)) { openModal('tutorial'); render(); return; } // v2.8: Tutorial einmal pro Konto/Gerät, vor der Kisten-Erinnerung
  const today = new Date().toLocaleDateString('de-DE');
  if ((!shopMe.daily && !shopMe.bonus?.claimed) || store.get('kh_kistepop') === today) return; // v2.44 auch für den Tagesbonus
  store.set('kh_kistepop', today); openModal('kistepop'); render();
}
function nearSets() { // Sets, bei denen genau 1 Teil fehlt
  const inv = shopMe.inventory || new Set();
  return Object.entries(BOX_SETS).map(([id, s]) => ({ id, s, miss: boxSetParts(id).filter((p) => !inv.has(p)) })).filter((x) => x.miss.length === 1);
}
// v2.2: Benachrichtigungen standardmäßig an – beim ersten Tippen einmal fragen (das Handy verlangt einen Tipp), danach still eintragen
async function autoPush() {
  if (!PUSH_PUBLIC_KEY || DEMO || !me.id || !pushSupported() || store.get('kh_push') === 'off') return;
  try {
    if (Notification.permission === 'default') { if (store.get('kh_pushasked')) return; store.set('kh_pushasked', '1'); if (await Notification.requestPermission() !== 'granted') return; }
    if (Notification.permission !== 'granted') return;
    const reg = await navigator.serviceWorker.ready;
    const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(PUSH_PUBLIC_KEY) });
    const { error } = await sb.rpc('save_push', { p_sub: sub.toJSON() });
    if (!error && store.get('kh_push') !== 'on') { store.set('kh_push', 'on'); render(); }
  } catch (e) { logError(`AutoPush: ${e.message}`); }
}
document.addEventListener('pointerup', () => { autoPush(); }, { once: true, capture: true });
async function loadShop(force = false) {
  if (!me?.id || (!force && shopMe.state !== 'idle')) return;
  shopMe.state = 'loading';
  if (DEMO) {
    const av = params.get('myav') || 'noergler';
    const invL = (params.get('inv') || 'ding:donnerhammer,brust:goldruestung,beine:raketenstiefel,kopf:goldkuh,ding:gummihuhn,design-winter').split(',').filter(Boolean).map((x) => x.split('*'));
    shopMe.friends = [{ id: "d1", name: "Nico" }, { id: "d2", name: "Mira" }, { id: "d3", name: "Tom" }]; // v1.7 Demo
    Object.assign(shopMe, { inventory: new Set(invL.map(([id]) => id)), invCount: Object.fromEntries(invL.map(([id, n]) => [id, Number(n) || 1])), outfit: params.get('wear') ? Object.fromEntries(params.get('wear').split(',').map((x) => [x.split(':')[0], x])) : {}, boxState: { since_legend: 21, since_epic: 3 } }); // v2.4.1 Screenshot: ?wear=ding:donnerhammer
    Object.assign(shopMe, { state: 'ok', balance: params.get('dub') ? Number(params.get('dub')) : 105, active: av, owned: new Set([av, 'noergler', 'boersen-gauner', 'spruch-nico', 'spruch-gute-ideen', ...(params.get('eigen') ? ['spruch-eigener'] : [])]), freeLeft: params.get('free') === '0' ? 0 : 2, custom: params.get('eigen') || '' });
    if (params.get('freebox')) shopMe.freeBoxes = Number(params.get('freebox')); // Screenshot: 5× öffnen
    Object.assign(shopMe, { staub: Number(params.get('staub') ?? 60), luck: Number(params.get('luck') ?? 1), plus: params.get('plus') ? { [(params.get('wear') || '').match(/ding:[a-z]+/)?.[0] || 'ding:donnerhammer']: Number(params.get('plus')) } : {}, fx: {}, streak: Number(params.get('streak') ?? 3) }); // v2.3 Schmiede
    if (params.get('wpn')) { const all = params.get('wpn') === 'alle' ? Object.keys(BOX_ITEMS).filter((k) => k.startsWith('ding:')) : ['ding:donnerhammer', 'ding:gummihuhn']; shopMe.inventory = new Set(all); shopMe.plus = Object.fromEntries(all.map((k, i) => [k, params.get('wpn') === 'alle' ? 10 - (i % 4) : 6])); shopMe.outfit = { ding: all[0] }; } // v2.58.1 Demo: eigene Waffen (Screenshots/Tests)
    if (params.get('eigen')) { customSayings.set(me.id, params.get('eigen')); customSayings.set('u2', 'Nico, schrei nicht!'); }
    shopAvatars.set(me.id, av);
    return;
  }
  try {
    const w = await sb.from('shop_wallets').select('balance, active_avatar').eq('user_id', me.id).maybeSingle();
    if (w.error) throw w.error;
    const p = await sb.from('shop_purchases').select('item_id, price').eq('user_id', me.id);
    if (p.error) throw p.error;
    // v0.58: zwei Sprüche gratis (Preis 0) – ob die Gratis-Funktion schon in der Datenbank ist, zeigt der Shop beim Tippen
    const freeUsed = (p.data || []).filter((x) => Number(x.price) === 0).length;
    Object.assign(shopMe, { state: 'ok', balance: w.data?.balance || 0, active: w.data?.active_avatar || null, owned: new Set((p.data || []).map((x) => x.item_id)), freeLeft: Math.max(0, 2 - freeUsed) });
    if (shopMe.active) shopAvatars.set(me.id, shopMe.active); else shopAvatars.delete(me.id);
    // v0.91 Inventar, Outfit, Pech-Schutz-Zähler (fehlt die Datenbank-Erweiterung noch: leer)
    let inv = await sb.from('shop_inventory').select('item_id, n, plus, fx').eq('user_id', me.id).then((r) => r, () => ({ error: true })); // v2.5: fx = gewählter Leuchteffekt
    if (inv?.error) inv = await sb.from('shop_inventory').select('item_id, n, plus').eq('user_id', me.id).then((r) => r, () => ({ error: true }));
    if (inv?.error) inv = await sb.from('shop_inventory').select('item_id, n').eq('user_id', me.id).then((r) => r, () => ({ data: null })); // v2.3: bis die Schmiede-Erweiterung da ist
    let wo = await sb.from('shop_wallets').select('outfit, staub, luck, luck_big').eq('user_id', me.id).maybeSingle().then((r) => r, () => ({ error: true }));
    if (wo?.error) wo = await sb.from('shop_wallets').select('outfit').eq('user_id', me.id).maybeSingle().then((r) => r, () => ({ data: null }));
    shopMe.staub = Number(wo?.data?.staub) || 0; shopMe.luck = Number(wo?.data?.luck) || 0; shopMe.luckBig = Number(wo?.data?.luck_big) || 0;
    shopMe.plus = Object.fromEntries((inv?.data || []).filter((x) => x.plus > 0 && String(x.item_id).startsWith('ding:')).map((x) => [x.item_id, x.plus])); shopMe.fx = Object.fromEntries((inv?.data || []).filter((x) => x.fx != null && x.plus > 0).map((x) => [x.item_id, x.fx]));
    const bs = await sb.from('shop_box_state').select('since_legend, since_epic').eq('user_id', me.id).maybeSingle().then((r) => r, () => ({ data: null }));
    shopMe.inventory = new Set((inv?.data || []).map((x) => x.item_id)); shopMe.invCount = Object.fromEntries((inv?.data || []).map((x) => [x.item_id, x.n || 1])); shopMe.outfit = wo?.data?.outfit || {}; sb.rpc('shop_box_status').then((r) => { if (r?.data) { shopMe.daily = !!r.data.daily; shopMe.freeBoxes = Number(r.data.free_boxes) || 0; shopMe.streak = Number(r.data.streak) || 0; kistePopMaybe(); } }, () => {}); sb.from('shop_wallets').select('outfit_presets').eq('user_id', me.id).maybeSingle().then((r) => { if (Array.isArray(r?.data?.outfit_presets)) shopMe.presets = r.data.outfit_presets; }, () => {}); // v0.95 Outfits im Konto (ohne Spalte: Gerät)
    sb.from('shop_wrecks').select('item_id, n').eq('user_id', me.id).then((r) => { shopMe.wrecks = Object.fromEntries((r?.data || []).map((x) => [x.item_id, x.n])); }, () => {}); // v2.16 Wracks
    sb.from('shop_box_state').select('book_claimed').eq('user_id', me.id).maybeSingle().then((r) => { if (Array.isArray(r?.data?.book_claimed)) shopMe.bookClaimed = r.data.book_claimed; }, () => {}); // v1.7
    loadGifts(); // v1.7.1
    sb.rpc('shop_daily_bonus').then((r) => { // v2.44 (Alp, Variante B): Tagesbonus – Server zahlt einmal pro Tag aus
      if (!r?.data) return; shopMe.bonus = r.data; if (r.data.claimed) { shopMe.balance = Number(r.data.balance) || shopMe.balance; render(); kistePopMaybe(); }
    }, () => {});
    sb.from('profiles').select('id, name').neq('id', me.id).order('name').limit(60).then((r) => { if (Array.isArray(r?.data)) shopMe.friends = r.data.filter((x) => x.name); }, () => {});
    shopMe.boxState = bs?.data || { since_legend: 0, since_epic: 0 }; shopMe.boxOk = !inv?.error && Array.isArray(inv?.data);
    syncMyOutfit();
    const cs = await sb.rpc('shop_public_sayings', { p_ids: [me.id] }).then((r) => r, () => ({ data: null })); // v0.63
    shopMe.custom = cs?.data?.[0]?.text || ''; if (shopMe.custom) customSayings.set(me.id, shopMe.custom);
  } catch { shopMe.state = 'off'; setTimeout(() => { if (shopMe.state === 'off') { shopMe.state = 'idle'; render(); } }, 15000); } // v1.3: Netzfehler → in 15 s nochmal
  render();
}

// v0.96 kein Zoomen: iOS ignoriert user-scalable=no → Zwei-Finger-Geste und Doppeltipp abfangen
for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
// v0.97 Bild steht fest: Wischen bewegt nur echte Scroll-Bereiche (Listen, Fenster), nie die ganze Seite (auch kein Gummiband auf iOS)
const canScroll = (el) => { for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n);
  if ((/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 1) || (/(auto|scroll)/.test(cs.overflowX) && n.scrollWidth > n.clientWidth + 1)) return true; } return false; };
document.addEventListener('touchmove', (e) => { if ((e.touches && e.touches.length > 1) || !canScroll(e.target)) e.preventDefault(); }, { passive: false });
async function openShop(startTab, only) {
  if (shopMe.state !== 'ok') await loadShop(true);
  if (shopMe.state !== 'ok') { ui.homeNote = 'Der Shop wird gerade eingerichtet – gleich geht’s los 🛒'; render(); setTimeout(() => { ui.homeNote = ''; render(); }, 3500); return; }
  const root = document.createElement('div');
  root.className = 'shop-overlay';
  document.body.append(root);
  const err = (e, fb) => new Error(String(e?.message || fb).replace(/^.*?:\s*/, '') || fb);
  renderShop(root, {
    me: { id: me.id, name: me.name },
    balance: shopMe.balance, owned: shopMe.owned, activeAvatar: shopMe.active, freeLeft: shopMe.freeLeft, customText: shopMe.custom,
    inventory: shopMe.inventory || [], outfit: shopMe.outfit || {}, boxState: shopMe.boxState, tab: startTab || params.get('shoptab') || undefined, slot: params.get('shopslot') || undefined, only: only || undefined, invCount: shopMe.invCount || {}, presets: shopMe.presets || null,
    staub: shopMe.staub || 0, luck: shopMe.luck || 0, luckBig: Number(params.get('luckbig')) || shopMe.luckBig || 0, plusMap: shopMe.plus || {}, fxMap: shopMe.fx || {},
    audio: () => (soundLevel() === 'off' ? null : audio()), // v2.5 Schmiede-Töne
    toggleFx() { theme = { ...theme, fx: theme.fx === 'aus' ? '' : 'aus' }; saveTheme(store, theme); applyTheme(theme); }, // v2.9 Effekte-Schalter in der Ausrüstung
    async dailyOffer() { if (DEMO) { const ks = Object.keys(BOX_SETS).filter((k) => setPrice(k, new Set()) && !BOX_ITEMS[boxSetParts(k)[0]]?.month); return { set: params.get('offer') || ks[new Date().getDate() % ks.length], pct: 30 }; }
      const r = await sb.rpc('shop_daily_offer'); return r.error ? null : r.data; },
    async salvage(id) { let d; const R = SALVAGE.dub;
      if (DEMO) { const n = (shopMe.invCount || {})[id] || 1; const r = BOX_ITEMS[id]?.rarity || 'gewoehnlich'; d = { dublonen: R[r], potion: Math.random() * 100 < SALVAGE.trank[r], left: n - 1, balance: (shopMe.balance || 0) + R[r], luck: shopMe.luck || 0 }; if (d.potion) d.luck++; }
      else { const r = await sb.rpc('shop_salvage', { p_item: id }); if (r.error) throw err(r.error, 'Verwerten hat nicht geklappt.'); d = r.data; }
      shopMe.balance = Number(d.balance) || 0; shopMe.luck = Number(d.luck) || 0; const cnt = (shopMe.invCount = shopMe.invCount || {}); cnt[id] = Math.max(0, Number(d.left) || 0);
      if (!cnt[id]) { shopMe.inventory?.delete(id); delete cnt[id]; if (shopMe.plus) delete shopMe.plus[id]; syncMyOutfit(); }
      return d; },
    // v2.7: alle Doppelten auf einmal verwerten (von jedem Teil bleibt 1, Legendäre auf Wunsch 2, Waffen mit +Stufe bleiben ganz)
    async salvageDupes(keepLeg) { let d; const cnt = (shopMe.invCount = shopMe.invCount || {});
      if (DEMO) { d = { count: 0, dublonen: 0, potions: 0 };
        for (const [id, n] of Object.entries(cnt)) { if (n < 2 || (shopMe.plus || {})[id]) continue; const r = BOX_ITEMS[id]?.rarity; if (!r) continue; const keep = keepLeg && r === 'legendaer' ? 2 : 1;
          for (let k = keep; k < n; k++) { d.count++; d.dublonen += SALVAGE.dub[r]; if (Math.random() * 100 < SALVAGE.trank[r]) d.potions++; } cnt[id] = Math.min(n, keep); }
        d.balance = (shopMe.balance || 0) + d.dublonen; d.luck = (shopMe.luck || 0) + d.potions; }
      else { const r = await sb.rpc('shop_salvage_dupes', { p_keep_legendary: !!keepLeg }); if (r.error) throw err(r.error, 'Verwerten hat nicht geklappt.'); d = r.data;
        for (const [id, n] of Object.entries(cnt)) if (n > 1 && !(shopMe.plus || {})[id] && BOX_ITEMS[id]) cnt[id] = keepLeg && BOX_ITEMS[id].rarity === 'legendaer' ? Math.min(n, 2) : 1; }
      shopMe.balance = Number(d.balance) || 0; shopMe.luck = Number(d.luck) || 0; return d; },
    async setFx(id, lvl) { if (!DEMO) { const r = await sb.rpc('shop_set_fx', { p_item: id, p_level: lvl }); if (r.error) throw err(r.error, 'Effekt konnte nicht gespeichert werden.'); }
      shopMe.fx = { ...(shopMe.fx || {}), [id]: lvl }; if (lvl === (shopMe.plus || {})[id]) delete shopMe.fx[id]; syncMyOutfit(); },
    // v2.3 Schmiede: Gegenstand verstärken (+1 … +6, v2.14 geheim bis +10) und Glückstrank kaufen
    async enhance(id, luck, big = false) {
      let d;
      if (DEMO) { const p = (shopMe.plus || {})[id] || 0; const ch = Math.min(100, ENH.chance[p] + (luck ? ENH.luck : 0) + (big ? ENH.luckBig : 0));
        if ((shopMe.balance || 0) < ENH.dub[p]) throw new Error('Zu wenig Dublonen (' + ENH.dub[p] + ' nötig)');
        const fr = params.get('forgeres'); const ok = fr ? fr === 'ok' : Math.random() * 100 < ch; const n = (shopMe.invCount || {})[id] || 1;
        const res = ok ? 'ok' : big ? 'safe' : luck ? (p >= ENH.luckDropFrom && (fr === 'down' || (!fr && Math.random() * 100 < ENH.luckDrop)) ? 'down' : 'safe') : (fr === 'break' || (!fr && Math.random() * 100 < ENH.brk[p])) ? 'break' : 'fail';
        const np = res === 'ok' ? p + 1 : res === 'break' ? 0 : res === 'down' ? p - 1 : p;
        shopMe.balance -= ENH.dub[p]; d = { result: res, plus: np, chance: ch, luck_big: (shopMe.luckBig || 0) - (big ? 1 : 0), luck: (shopMe.luck || 0) - (luck ? 1 : 0), balance: shopMe.balance, left: res === 'break' ? n - 1 : n };
        if (res === 'break') { const cnt = (shopMe.invCount = shopMe.invCount || {}); cnt[id] = n - 1; } }
      else { const r = await sb.rpc('shop_enhance', { p_item: id, p_luck: !!luck, p_big: !!big }); if (r.error) throw err(r.error, 'Uppen hat nicht geklappt.'); d = r.data; }
      shopMe.luck = Number(d.luck) || 0; if (d.luck_big != null) shopMe.luckBig = Number(d.luck_big) || 0; if (d.result === 'break') shopMe.wrecks = { ...(shopMe.wrecks || {}), [id]: ((shopMe.wrecks || {})[id] || 0) + 1 }; // v2.16 Wrack
      shopMe.plus = { ...(shopMe.plus || {}), [id]: d.plus }; if (!d.plus) delete shopMe.plus[id];
      if (d.balance != null) shopMe.balance = Number(d.balance); if (shopMe.fx && shopMe.fx[id] > (d.plus || 0)) delete shopMe.fx[id];
      if (d.result === 'break' && !d.left) { shopMe.inventory?.delete(id); if (shopMe.outfit?.ding === id) { shopMe.outfit = { ...shopMe.outfit }; delete shopMe.outfit.ding; } }
      syncMyOutfit();
      return d;
    },
    async buyLuckBig() { // v2.17 großer Glückstrank
      if (DEMO) { if (shopMe.balance < LUCK_BIG_PRICE) throw new Error('Zu wenig Dublonen (' + LUCK_BIG_PRICE + ' nötig)'); shopMe.balance -= LUCK_BIG_PRICE; shopMe.luckBig = (shopMe.luckBig || 0) + 1; return { balance: shopMe.balance, luck_big: shopMe.luckBig }; }
      const r = await sb.rpc('shop_buy_luck_big'); if (r.error) throw err(r.error, 'Kaufen hat nicht geklappt.');
      shopMe.balance = Number(r.data.balance); shopMe.luckBig = Number(r.data.luck_big); return r.data;
    },
    async buyLuck() {
      if (DEMO) { if (shopMe.balance < LUCK_PRICE) throw new Error('Zu wenig Dublonen (' + LUCK_PRICE + ' nötig)'); shopMe.balance -= LUCK_PRICE; shopMe.luck = (shopMe.luck || 0) + 1; return { balance: shopMe.balance, luck: shopMe.luck }; }
      const r = await sb.rpc('shop_buy_luck'); if (r.error) throw err(r.error, 'Kaufen hat nicht geklappt.');
      shopMe.balance = Number(r.data.balance); shopMe.luck = Number(r.data.luck); return r.data;
    },
    savePresets(p) { shopMe.presets = p; if (!DEMO) sb.rpc('shop_set_presets', { p_presets: p }).then(() => {}, () => {}); },
    async openBox(kind = 'kuh') {
      const inv = (shopMe.inventory = shopMe.inventory || new Set()); const cnt = (shopMe.invCount = shopMe.invCount || {});
      let data;
      if (DEMO && (kind === 'waffe' || params.get('boxbonus') || Math.random() < .15)) { // v2.16: Bonus-Ergebnisse und Waffen-Kiste im Demo
        const daily = kind !== 'waffe' && shopMe.daily !== false; const cost = kind === 'waffe' ? WAFFE_BOX_PRICE : daily || (shopMe.freeBoxes || 0) > 0 ? 0 : BOX_PRICE;
        if ((shopMe.balance || 0) < cost) throw new Error('Zu wenig Dublonen (' + cost + ' nötig)');
        if (daily) shopMe.daily = false; else if (kind !== 'waffe' && !cost) shopMe.freeBoxes--; shopMe.balance -= cost;
        if (kind === 'waffe') { const r0 = Math.random(); const rar = r0 < .01 ? 'mythisch' : r0 < .11 ? 'legendaer' : 'episch'; const c = Object.entries(BOX_ITEMS).filter(([id, it]) => it.rarity === rar && id.startsWith('ding:')); const [id] = c[Math.floor(Math.random() * c.length)]; const dupe = inv.has(id); data = { item: id, rarity: rar, dupe, refund: dupe ? ({ episch: 10, legendaer: 25, mythisch: 60 }[rar]) : 0 }; shopMe.balance += data.refund; }
        else { const b = params.get('boxbonus') || (Math.random() < .66 ? 'trank' : 'dub'); data = b === 'dub' ? { bonus: 'dub', amount: 30 + Math.floor(Math.random() * 51) } : b === 'gross' ? { bonus: 'trankgross', amount: 1 } : { bonus: 'trank', amount: b === 'trank2' ? 2 : 1 }; if (data.bonus === 'dub') shopMe.balance += data.amount; else if (data.bonus === 'trankgross') shopMe.luckBig = (shopMe.luckBig || 0) + 1; else shopMe.luck = (shopMe.luck || 0) + data.amount; data.luck_big = shopMe.luckBig || 0; data.rarity = data.bonus === 'dub' ? 'selten' : 'episch'; }
        Object.assign(data, { balance: shopMe.balance, free_boxes: shopMe.freeBoxes || 0, daily, luck: shopMe.luck || 0, kind });
        if (data.item) { inv.add(data.item); cnt[data.item] = (cnt[data.item] || 0) + 1; }
        return data;
      }
      if (DEMO) {
        const free = shopMe.daily !== false || (shopMe.freeBoxes || 0) > 0; if (!free && shopMe.balance < BOX_PRICE) throw new Error('Zu wenig Dublonen (40 nötig)');
        const jack = params.get('jackpot') === '1' || Math.random() < 0.005;
        if (jack) { const sets = Object.keys(BOX_SETS).filter((k) => !BOX_ITEMS[boxSetParts(k)[0]]?.month); const st = sets[Math.floor(Math.random() * sets.length)]; const parts = boxSetParts(st); data = { item: parts[0], rarity: 'legendaer', dupe: false, refund: 0, set: st, parts }; }
        else { const pool = Object.entries(BOX_ITEMS); const r0 = Math.random(); const rar = params.get('boxrar') || (r0 < .03 ? 'legendaer' : r0 < .13 ? 'episch' : r0 < .4 ? 'selten' : 'gewoehnlich'); const c = pool.filter(([, it]) => it.rarity === rar && !it.month); const [id] = c[Math.floor(Math.random() * c.length)]; const dupe = inv.has(id); data = { item: id, rarity: rar, dupe, refund: dupe ? RARITIES[rar].refund : 0 }; }
        const daily = shopMe.daily !== false; if (daily) shopMe.daily = false; else if ((shopMe.freeBoxes || 0) > 0) shopMe.freeBoxes--; else shopMe.balance -= BOX_PRICE;
        shopMe.balance += data.refund || 0; Object.assign(data, { balance: shopMe.balance, free_boxes: shopMe.freeBoxes || 0, daily });
      } else {
        const res = await sb.rpc('shop_open_box', { p_kind: kind }); if (res.error) throw err(res.error, 'Die Truhe klemmt – gleich nochmal versuchen.'); data = res.data;
        shopMe.balance = Number(data.balance); shopMe.freeBoxes = Number(data.free_boxes) || 0; if (data.daily) shopMe.daily = false; if (data.luck != null) shopMe.luck = Number(data.luck) || 0; if (data.luck_big != null) shopMe.luckBig = Number(data.luck_big) || 0;
      }
      for (const p of data.parts || (data.item ? [data.item] : [])) { inv.add(p); cnt[p] = (cnt[p] || 0) + 1; }
      return data;
    },
    // v2.16: zerbrochene Waffe (Wrack) reparieren → wieder im Inventar
    wrecks: () => (DEMO && params.get('wreck') ? { [params.get('wreck')]: 1 } : shopMe.wrecks || {}),
    async repair(id) {
      let d; const R = { gewoehnlich: 20, selten: 40, episch: 80, legendaer: 150, mythisch: 300 };
      if (DEMO) { const c = R[BOX_ITEMS[id]?.rarity] || 20; if ((shopMe.balance || 0) < c) throw new Error('Zu wenig Dublonen (' + c + ' nötig)'); shopMe.balance -= c; d = { item: id, cost: c, balance: shopMe.balance, wrecks: 0 }; }
      else { const r = await sb.rpc('shop_repair', { p_item: id }); if (r.error) throw err(r.error, 'Reparieren hat nicht geklappt.'); d = r.data; }
      shopMe.balance = Number(d.balance); shopMe.wrecks = { ...(shopMe.wrecks || {}) }; if (Number(d.wrecks) > 0) shopMe.wrecks[id] = Number(d.wrecks); else delete shopMe.wrecks[id];
      const inv = (shopMe.inventory = shopMe.inventory || new Set()); const cnt = (shopMe.invCount = shopMe.invCount || {}); inv.add(id); cnt[id] = (cnt[id] || 0) + 1; return d;
    },
    // v2.16: doppelte Waffe einschmelzen → +1 (sicher, bis +3)
    async upgradeDupe(id) {
      let d; const cnt = (shopMe.invCount = shopMe.invCount || {});
      if (DEMO) { const p = (shopMe.plus || {})[id] || 0; if ((cnt[id] || 1) < 2) throw new Error('Dafür brauchst du die Waffe doppelt'); if (p >= 3) throw new Error('Mit Doppelten geht es nur bis +3'); d = { item: id, plus: p + 1, n: cnt[id] - 1 }; }
      else { const r = await sb.rpc('shop_upgrade_dupe', { p_item: id }); if (r.error) throw err(r.error, 'Einschmelzen hat nicht geklappt.'); d = r.data; }
      cnt[id] = Number(d.n); shopMe.plus = { ...(shopMe.plus || {}), [id]: Number(d.plus) }; syncMyOutfit(); return d;
    },
    boxStatus: () => ({ daily: shopMe.daily !== false, free: shopMe.freeBoxes || 0, streak: shopMe.streak || 0 }),
    // v1.0 Schmiede: 2 Gegenstände gleicher Seltenheit → 1 der nächsten
    // v1.7 Sammelbuch + Doppeltes verschenken
    bookClaimed: () => shopMe.bookClaimed || [],
    async claimBook(level) {
      const R = { 25: { boxes: 3, dublonen: 0 }, 50: { boxes: 0, dublonen: 250 }, 75: { boxes: 10, dublonen: 0 }, 100: { boxes: 0, dublonen: 1000 } };
      let res = { level, ...R[level] };
      if (!DEMO) { const { data, error } = await sb.rpc('shop_claim_book', { p_level: level }); if (error) throw err(error, 'Abholen hat nicht geklappt.'); res = data || res; }
      shopMe.bookClaimed = [...(shopMe.bookClaimed || []), level]; shopMe.freeBoxes = (shopMe.freeBoxes || 0) + (Number(res.boxes) || 0); shopMe.balance = (shopMe.balance || 0) + (Number(res.dublonen) || 0);
      return res;
    },
    friends: () => shopMe.friends || [],
    async giftItem(to, id) {
      if (!DEMO) { const { error } = await sb.rpc('shop_gift_item', { p_to: to, p_item: id }); if (error) throw err(error, 'Verschenken hat nicht geklappt.'); }
      const cnt = (shopMe.invCount = shopMe.invCount || {}); cnt[id] = Math.max(1, (cnt[id] || 2) - 1);
    },
    // v2.1 Kisten-Set komplett kaufen
    async buySet(id) {
      let res = null;
      if (!DEMO) { const { data, error } = await sb.rpc('shop_buy_set', { p_set: id }); if (error) throw err(error, 'Kaufen hat nicht geklappt.'); res = data; }
      else { const pr = setPrice(id, shopMe.inventory) || 0; if (shopMe.balance < pr) throw new Error('Dafür reichen deine Dublonen noch nicht.'); shopMe.balance -= pr; res = { set: id, price: pr, balance: shopMe.balance }; }
      const parts = boxSetParts(id); const cnt = (shopMe.invCount = shopMe.invCount || {}); parts.forEach((p) => { cnt[p] = Math.max(1, cnt[p] || 0); });
      if (res && res.balance != null) shopMe.balance = res.balance;
      return res;
    },
    // v2.25 Schmiede 2.0: Kleidung verschmelzen (2/3 Teile gleicher Platz + Seltenheit) und doppelte Mythische → +1 Stufe
    async combineWear(items) {
      const cnt = (shopMe.invCount = shopMe.invCount || {}); const inv = (shopMe.inventory = shopMe.inventory || new Set());
      let data;
      if (DEMO) { const sl = String(items[0]).split(':')[0]; const nx = { gewoehnlich: 'selten', selten: 'episch', episch: 'legendaer', legendaer: 'mythisch' }[BOX_ITEMS[items[0]]?.rarity];
        const pool = Object.keys(BOX_ITEMS).filter((id) => id.startsWith(sl + ':') && BOX_ITEMS[id].rarity === nx && (nx === 'mythisch' || !BOX_ITEMS[id].forge)); data = { item: pool[Math.floor(Math.random() * pool.length)], rarity: nx }; }
      else { const res = await sb.rpc('shop_combine_wear', { p_items: items }); if (res.error) throw err(res.error, 'Verschmelzen hat nicht geklappt.'); data = res.data; }
      for (const x of items) { cnt[x] = (cnt[x] || 1) - 1; if (cnt[x] <= 0) { delete cnt[x]; inv.delete(x); const sl = x.split(':')[0]; if (shopMe.outfit && shopMe.outfit[sl] === x) { const o = { ...shopMe.outfit }; delete o[sl]; shopMe.outfit = o; } } }
      inv.add(data.item); cnt[data.item] = (cnt[data.item] || 0) + 1;
      if (data.plus) shopMe.plus = { ...(shopMe.plus || {}), [data.item]: data.plus }; // v2.30: übernommene Stufe
      return data;
    },
    async mythMerge(id) {
      const cnt = (shopMe.invCount = shopMe.invCount || {}); let data;
      if (DEMO) data = { item: id, plus: Math.min(10, (Number((shopMe.plus || {})[id]) || 0) + 1) };
      else { const res = await sb.rpc('shop_myth_merge', { p_item: id }); if (res.error) throw err(res.error, 'Verschmelzen hat nicht geklappt.'); data = res.data; }
      cnt[id] = Math.max(1, (cnt[id] || 2) - 1); shopMe.plus = { ...(shopMe.plus || {}), [id]: data.plus };
      return { ...data, rarity: 'mythisch' };
    },
    async combine2(a, b, out) { // v2.21: festes Rezept (auch zwei verschiedene Teile, z. B. Laser-Paare)
      const cnt = (shopMe.invCount = shopMe.invCount || {}); const inv = (shopMe.inventory = shopMe.inventory || new Set());
      const r = recipeList().find((q) => q.out === out && ((q.a === a && q.b === b) || (q.a === b && q.b === a))); if (!r) throw new Error('Dieses Rezept gibt es nicht.');
      let data;
      if (DEMO) data = { item: out, rarity: BOX_ITEMS[out]?.rarity, need: r.n };
      if (DEMO) { const pl = shopMe.plus || {}; data.carry = Math.max(0, Math.max(Number(pl[r.a]) || 0, Number(pl[r.b]) || 0) - 1); data.plus = Math.max(Number(pl[out]) || 0, data.carry); }
      else { const res = await sb.rpc('shop_combine2', { p_a: r.a, p_b: r.b, p_out: out }); if (res.error) throw err(res.error, 'Schmieden hat nicht geklappt.'); data = res.data; }
      for (const x of r.a === r.b ? Array(r.n).fill(r.a) : [r.a, r.b]) { cnt[x] = (cnt[x] || 1) - 1; if (cnt[x] <= 0) { delete cnt[x]; inv.delete(x); if (shopMe.outfit && shopMe.outfit.ding === x) { const o = { ...shopMe.outfit }; delete o.ding; shopMe.outfit = o; } } }
      inv.add(data.item); cnt[data.item] = (cnt[data.item] || 0) + 1;
      if (data.plus) shopMe.plus = { ...(shopMe.plus || {}), [data.item]: data.plus }; // v2.30: übernommene Stufe
      return data;
    },
    async combine(a, b) {
      const cnt = (shopMe.invCount = shopMe.invCount || {}); const inv = (shopMe.inventory = shopMe.inventory || new Set());
      let data;
      const need = a === b ? RECIPE_NEED[BOX_ITEMS[a]?.rarity] || 0 : 0; // v2.18.4 Rezept: 4× Episch / 2× Legendär
      if (DEMO) { const NEXT = { gewoehnlich: 'selten', selten: 'episch', episch: 'legendaer', legendaer: 'mythisch' }; const nx = NEXT[BOX_ITEMS[a]?.rarity]; const c = Object.entries(BOX_ITEMS).filter(([id, it]) => it.slot === 'ding' && it.rarity === nx && !it.month); const [id] = need ? [RECIPES[a]] : c[Math.floor(Math.random() * c.length)]; if (need && (cnt[a] || 0) < need) throw new Error(`Dafür brauchst du das Teil ${need}×`); data = { item: id, rarity: nx, dupe: inv.has(id) }; const pl = shopMe.plus || {}; data.carry = Math.max(0, Math.max(Number(pl[a]) || 0, Number(pl[b]) || 0) - 1); data.plus = Math.max(Number(pl[id]) || 0, data.carry); }
      else { const res = await sb.rpc('shop_combine', { p_a: a, p_b: b }); if (res.error) throw err(res.error, 'Schmieden hat nicht geklappt.'); data = res.data; }
      for (const x of need ? Array(need).fill(a) : [a, b]) { cnt[x] = (cnt[x] || 1) - 1; if (cnt[x] <= 0) { delete cnt[x]; inv.delete(x); if (shopMe.outfit && shopMe.outfit.ding === x) { const o = { ...shopMe.outfit }; delete o.ding; shopMe.outfit = o; } } }
      inv.add(data.item); cnt[data.item] = (cnt[data.item] || 0) + 1;
      if (data.plus) shopMe.plus = { ...(shopMe.plus || {}), [data.item]: data.plus }; // v2.30: übernommene Stufe
      return data;
    },
    async setOutfit(o) {
      const clean = Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v));
      let v = clean;
      if (!DEMO) { const { data, error } = await sb.rpc('shop_set_outfit', { p_outfit: clean }); if (error) throw err(error, 'Anziehen hat nicht geklappt.'); v = data || clean; }
      shopMe.outfit = v; syncMyOutfit();
      return v;
    },
    useDesign(id) { if (SPECIAL_PRESETS[id]) { theme = { ...SPECIAL_PRESETS[id].v, bigText: theme.bigText, fx: theme.fx, hand: theme.hand, dswap: theme.dswap }; saveTheme(store, theme); applyTheme(theme); } },
    async saveCustom(text) {
      let v = text;
      if (!DEMO) { const { data, error } = await sb.rpc('shop_set_custom_saying', { p_text: text }); if (error) throw err(error, 'Der Spruch konnte nicht gespeichert werden.'); v = data || text; }
      shopMe.custom = v; customSayings.set(me.id, v); return v;
    },
    async claimFree(id) {
      if (!DEMO) { const { error } = await sb.rpc('shop_claim_free', { p_item_id: id }); if (error) throw err(error, 'Der Gratis-Spruch hat nicht geklappt.'); }
      shopMe.owned.add(id); shopMe.freeLeft = Math.max(0, shopMe.freeLeft - 1);
      return { freeLeft: shopMe.freeLeft };
    },
    // v2.1.4: welches Spezial-Design ist gerade aktiv?
    activeDesign() { return Object.entries(SPECIAL_PRESETS).find(([, p]) => Object.keys(p.v).every((k) => p.v[k] === theme[k]))?.[0] || null; },
    async buy(id) {
      if (DEMO) { const it = [...SHOP_SAYINGS, SHOP_CUSTOM, ...SHOP_DESIGNS].find((x) => x.id === id); shopMe.balance -= it ? it.price : 30; shopMe.owned.add(id); return { balance: shopMe.balance }; }
      const { data, error } = await sb.rpc('shop_buy', { p_item_id: id });
      if (error) throw err(error, 'Der Kauf hat nicht geklappt.');
      const row = Array.isArray(data) ? data[0] : data;
      shopMe.balance = Number(row?.new_balance ?? shopMe.balance); shopMe.owned.add(id);
      return { balance: shopMe.balance };
    },
    async setAvatar(id) {
      if (!DEMO) { const { error } = await sb.rpc('shop_set_avatar', { p_avatar_id: id }); if (error) throw err(error, 'Der Avatar konnte nicht ausgewählt werden.'); }
      shopMe.active = id; shopAvatars.set(me.id, id);
      // v0.91: neuer Avatar → dessen komplettes Set anziehen (Gegenstand bleibt)
      const keep = shopMe.outfit?.ding ? { ding: shopMe.outfit.ding } : {};
      if (!DEMO) await sb.rpc('shop_set_outfit', { p_outfit: keep }).then(() => {}, () => {});
      shopMe.outfit = keep; if (keep.ding) shopOutfits.set(me.id, keep); else shopOutfits.delete(me.id);
    },
    close() { root.remove(); render(); },
  });
}

// v0.80: Shop-Figur wechseln oder ablegen (id = null → zurück zum Gratis-Tier)
async function setMyAvatar(id, animal = null) {
  if (modal) modal.pfErr = '';
  if (!DEMO) {
    const { error } = await sb.rpc('shop_set_avatar', { p_avatar_id: id });
    if (error) { if (modal) modal.pfErr = id ? 'Die Figur konnte nicht gewählt werden.' : 'Ablegen klappt erst nach dem nächsten Datenbank-Update – gleich ist es da.'; return render(); }
  }
  shopMe.active = id;
  if (id) shopAvatars.set(me.id, id); else shopAvatars.delete(me.id);
  if (animal) return saveProfile({ animal });
  render();
}

async function saveProfile(change) {
  if (!profiles.has(me.id) && sb && !DEMO) {
    const { data } = await sb.from('profiles').select('id, name, animal, color').eq('id', me.id).maybeSingle();
    if (data) profiles.set(me.id, data);
  }
  const cur = profiles.get(me.id) || { animal: ANIMALS[Math.floor(Math.random() * ANIMALS.length)].id, color: PROFILE_COLORS[Math.floor(Math.random() * PROFILE_COLORS.length)] };
  const next = { ...cur, ...change, id: me.id, name: me.name };
  profiles.set(me.id, next);
  if (DEMO) return render();
  const { error } = await sb.from('profiles').upsert({ ...next, updated_at: new Date().toISOString() });
  if (error) logError(`Profil: ${error.message}`);
  render();
}

// ---------- Einladung per Link ----------

async function onInvite() {
  const url = `${location.origin}${location.pathname}?join=${encodeURIComponent(ui.game.code)}`;
  const text = `Komm zur ${GAME_NAME}! Spiel-Code ${ui.game.code}`;
  try {
    if (navigator.share) { await navigator.share({ title: GAME_NAME, text, url }); return; }
    await navigator.clipboard.writeText(`${text}: ${url}`);
    toastRoom('Link kopiert – jetzt in WhatsApp einfügen.');
  } catch { /* abgebrochen */ }
}
function toastRoom(msg) { ui.error = msg; render(); setTimeout(() => { if (ui.error === msg) { ui.error = ''; render(); } }, 3000); }

async function joinByCode(code) {
  history.replaceState(null, '', location.pathname);
  const err = await findAndJoin(String(code).trim().toUpperCase());
  if (!err) return;
  ui.error = err;
  return openStart();
}

// ---------- Reaktionen ----------

function activeReactions() {
  const t = Date.now();
  const out = {};
  for (const [seat, r] of reactions) if (r.until > t) out[seat] = { text: r.text, from: r.from, until: r.until };
  return out;
}
// Reaktion erscheint beim Empfänger (to) – mit Absender – oder beim Absender selbst (an alle)
function showReaction(seat, text, to = null) {
  const at = to || seat;
  reactions.set(at, { text, from: to ? seat : null, until: Date.now() + 3200 });
  if (soundOn() && !DEMO) {
    // v2.41 (Alp): eure Stimme zum Spruch – bei „Ehrliches/Unehrliches Angebot“ lost der alte Ton mit, sonst kommt der Plopp und dazu eine Aufnahme (wenn es eine gibt)
    const seed = `${seat}|${text}|${Math.floor(Date.now() / 4000)}`;
    if (text === EHRLICH || text === UNEHRLICH) playSound(vline(sayLine(text), seed, text === EHRLICH ? 'ehrlich' : 'boo'));
    else { playSound('react'); playSound(vline(sayLine(text), seed)); }
  }
  render();
  setTimeout(render, 3300);
}
// v0.90 (Alp): Schnick-Schnack-Schnuck, wenn 20 s niemand spielt – nur über die Live-Verbindung, ändert nichts am Spiel
let rps = null; // { id, from, to, picks: {seat: 'stein'|'schere'|'papier'}, at, done }
const RPS_BEATS = { stein: 'schere', schere: 'papier', papier: 'stein' };
function rpsSend(msg) {
  if (ui.game?.local) { setTimeout(() => rpsGot(msg, true), 0); return; }
  if (roomChannel) roomChannel.send({ type: 'broadcast', event: 'rps', payload: msg });
  rpsGot(msg, true);
}
function rpsGot(m, own = false) {
  if (!m || !m.id) return;
  if (m.type === 'ask') { if (rps && !rps.done && rps.id !== m.id && Date.now() - rps.at < 20000) return; rps = { id: m.id, from: m.from, to: m.to, picks: {}, at: Date.now() };
    if (ui.game?.local && m.to !== dbg.viewAs) setTimeout(() => rpsGot({ type: 'pick', id: m.id, seat: m.to, pick: ['stein', 'schere', 'papier'][Math.floor(Math.random() * 3)] }), 900 + Math.random() * 1200); }
  else if (m.type === 'no' && rps && rps.id === m.id) { rps = { ...rps, done: true, declined: true, doneAt: Date.now() }; }
  else if (m.type === 'pick' && rps && rps.id === m.id && (m.seat === rps.from || m.seat === rps.to)) {
    rps.picks = { ...rps.picks, [m.seat]: m.pick };
    if (rps.picks[rps.from] && rps.picks[rps.to]) { const a = rps.picks[rps.from], b = rps.picks[rps.to]; rps.done = true; rps.doneAt = Date.now(); rps.winner = a === b ? null : RPS_BEATS[a] === b ? rps.from : rps.to; }
  } else return;
  render();
}
// v2.48 (Alp: „Emotes dürfen nicht gespammt werden“): Emojis höchstens alle 2 s; Sprüche bis zu 3 hintereinander, dann Pause bis 10 s nach dem ersten
const EMOJI_GAP = 2000, SAY_MAX = 3, SAY_WINDOW = 10000; let sayTimes = [];
const isEmojiText = (t) => /^\p{Extended_Pictographic}/u.test(String(t)) && [...String(t)].length <= 4;
export function sayWait() { const n = Date.now(); sayTimes = sayTimes.filter((t) => n - t < SAY_WINDOW); return sayTimes.length >= SAY_MAX ? sayTimes[0] + SAY_WINDOW - n : 0; }
function sendReaction(text, to = null) {
  const n = Date.now();
  if (isEmojiText(text)) { if (n - lastReactAt < EMOJI_GAP) return toast('Kurz warten – nicht so schnell hintereinander.'); lastReactAt = n; }
  else { const w = sayWait(); if (w > 0) { render(); return toast(`3 Sprüche hintereinander – Pause noch ${Math.ceil(w / 1000)} s.`); } sayTimes.push(n); }
  const seat = ui.game.local ? dbg.viewAs : seatIn(ui.game);
  showReaction(seat, text, to);
  if (!ui.game.local && roomChannel) roomChannel.send({ type: 'broadcast', event: 'react', payload: { seat, text, to } });
}

// v0.63: Platz → Konto-ID (Testspiel/Plätze können abweichen)
function userOfSeat(seat) { const p = (ui.game?.players || []).find((x) => (x.seat || x.id) === seat); return p ? p.id : seat; }

// v0.61: nur Admins (Alp, Nico) – eigene Figur antippen → „Verprügeln“ → Mitspieler wählen
function showPunch(from, to) {
  punches.push({ from, to, at: Date.now() });
  while (punches.length > 6) punches.shift();
  render();
  setTimeout(render, 3600);
}
function showScene(s) {
  scenes.push({ ...s, at: Date.now() });
  while (scenes.length > 6) scenes.shift();
  render();
}
function sendScene(kind, to, partner = null) {
  if (!SCENE_OK.includes(kind) || !canScene(kind)) return;
  const left = SCENE_COOLDOWN - (Date.now() - lastSceneAt);
  if (left > 0) return toast(`Die Figuren brauchen noch ${Math.ceil(left / 1000)} s Pause.`);
  const seat = ui.game.local ? dbg.viewAs : seatIn(ui.game);
  const ids = ui.game?.state?.players?.map((p) => p.id) || [];
  if (!seat || (to && (to === seat || !ids.includes(to)))) return;
  if (kind === 'verschwoerung') { // Komplize: ein zufälliger dritter Mitspieler
    const others = ids.filter((id) => id !== seat && id !== to);
    partner = partner && others.includes(partner) ? partner : others[Math.floor(Math.random() * others.length)];
    if (!partner) return;
  }
  let extra = {};
  if (kind === 'waffe' || kind === 'waffe2' || kind === 'spezial' || kind === 'flaeche') { // v2.10 (+ v2.11 Fernkampf): Stufe + Seltenheit der getragenen Waffe
    const wl = WAFFE_COOLDOWN - (Date.now() - lastWaffeAt);
    if (wl > 0) return toast(`Deine Waffe lädt noch ${Math.ceil(wl / 1000)} s nach.`);
    const ding = shopMe.outfit?.ding || null; if (!ding) return toast('Zieh erst eine Waffe an (Shop → Ausrüstung).');
    const lvl = Math.max(0, Math.min(ENH.max, shownPlus()[ding] || 0)); /* v2.14 Fix (Alp): der in der Ausrüstung gewählte Effekt bestimmt auch den Angriff */ const k = { gewoehnlich: .7, selten: .85, episch: 1, legendaer: 1.2, mythisch: 1.4 }[BOX_ITEMS[ding]?.rarity] || 1;
    extra = { lvl, ding, k }; lastWaffeAt = Date.now();
    if (lvl >= 6 && !ui.game.local && !DEMO) sb.rpc('shop_news_ko', { p_game: ui.game.id, p_target: to }).then(() => {}, () => {});
  }
  lastSceneAt = Date.now();
  const s = { kind, from: seat, to: to || null, partner: partner || null, seed: Math.floor(Math.random() * 1000), ...extra };
  const go = () => {
    showScene(s);
    if (!ui.game.local && roomChannel) roomChannel.send({ type: 'broadcast', event: 'scene', payload: s });
    pauseForScene(s, seat);
  };
  // v2.19.3 (Alp): Aufruf zählt für die Demütiger-Liste
  if (kind === 'spezial' && !DEMO && !ui.game.local) sb.rpc('shop_pay_spezial').then(() => {}, () => {});
  const cost = ATTACK_COST[kind];
  if (!cost || DEMO || ui.game.local) return go();
  if (shopMe.state === 'ok' && shopMe.balance < cost) { lastWaffeAt = 0; lastSceneAt = 0; return toast(`Zu wenig Dublonen – diese Attacke kostet ${cost} 🪙.`); }
  sb.rpc('shop_pay_attack', { p_kind: kind }).then(({ data, error }) => {
    if (error) { lastWaffeAt = 0; lastSceneAt = 0; return toast(/Dublonen/.test(error.message) ? `Zu wenig Dublonen – diese Attacke kostet ${cost} 🪙.` : 'Attacke ging gerade nicht – nochmal versuchen.'); }
    if (data?.balance != null) shopMe.balance = Number(data.balance);
    go();
  }, () => { lastWaffeAt = 0; lastSceneAt = 0; toast('Attacke ging gerade nicht – nochmal versuchen.'); });
}
// v2.18.4 (Alp): während einer Angriffs-Animation stehen alle Spieluhren still – niemand hat einen Vor- oder Nachteil
function pauseForScene(s, seat) {
  if ((DEMO && !ui.game?.local) || !ui.game?.state || ui.game.state.phase === 'ended') return;
  let ms = 3500; try { const sc = sceneScript({ ...s, order: ui.game.state.players.map((p) => p.id) }); ms = sc?.ms || ms;
    // v2.19.5 (Alp: „Das Spiel kann weitergehen, während der Gegner K.o. ist“): nur bis kurz nach dem Einschlag pausieren
    if (sc?.ko && sc.ouch?.[0]) ms = Math.min(ms, sc.ouch[0][1] + 1200); } catch { /* Standard */ }
  act((st) => { const nx = pauseClocks(st, seat, ms, now()); return nx === st ? null : nx; }, { silent: true });
}
// v0.67: Szenen-Emotes muss man im Shop kaufen (Admins können alle)
function canScene(kind) { return !!ui.isAdmin || shopMe.owned.has(SCENE_ITEM[kind]); }
function canPunch() { return !!ui.isAdmin || shopMe.owned.has('emote-pruegel'); }
function sendPunch(to) {
  if (!canPunch()) return;
  const left = PUNCH_COOLDOWN - (Date.now() - lastPunchAt);
  if (left > 0) return toast(`Die Fäuste brauchen noch ${Math.ceil(left / 1000)} s Pause.`);
  lastPunchAt = Date.now();
  const seat = ui.game.local ? dbg.viewAs : seatIn(ui.game);
  if (!seat || seat === to) return;
  showPunch(seat, to);
  if (!ui.game.local && roomChannel) roomChannel.send({ type: 'broadcast', event: 'punch', payload: { from: seat, to } });
  pauseForScene({ kind: 'punch', from: seat, to }, seat);
}

// ---------- Erste-Runde-Hilfe ----------


// ---------- Ergebnisse für die Bestenliste ----------

const recorded = new Set();
let myRewards = null; // { game, list: [{ kind, amount }] } – Dublonen dieser Partie (v0.55)
function maybeRecordResults() {
  const g = ui.game;
  if (!g || g.local || DEMO || g.state?.phase !== 'ended' || recorded.has(g.id)) return;
  recorded.add(g.id);
  const acct = (sid) => g.players.find((x) => (x.seat || x.id) === sid)?.id || null; // v2.1.6 Sitz → Konto
  const nm = (sid) => g.state.players.find((x) => x.id === sid)?.name || '?';
  const moments = (g.state.moments || []).map((m) => ({ ...m, p: m.p ? nm(m.p) : undefined, o: m.o ? nm(m.o) : undefined }));
  const rows = scores(g.state).map((r) => {
    const pl = g.players.find((x) => (x.seat || x.id) === r.id);
    const st = g.state.stats?.[r.id] || {};
    const extras = { animals: r.quartets, maxBuy: st.maxBuy || null, tradesWon: st.tradesWon || 0, tradesLost: st.tradesLost || 0, ratsTaken: st.ratsTaken || 0, specialsWon: st.specialsWon || 0, buys: st.buys || 0, spent: st.spent || 0, bluffZeros: st.bluffZeros || 0, ratCards: st.ratCards || 0, overpaid: st.overpaid || 0, bestDeal: st.bestDeal || null, tradePaid: st.tradePaid || 0, tradeN: st.tradeN || 0, freeTrades: st.freeTrades || 0, cheapBuys: st.cheapBuys || 0, freebies: st.freebies || 0, closeLosses: st.closeLosses || 0, overpaid: st.overpaid || 0, maxBid: st.maxBid || 0, bids: st.bids || 0, mode: isDuo(g.state) ? 'duo' : isBoerse(g.state) ? 'boerse' : isTurbo(g.state) ? 'turbo' : 'klassisch', money: (g.state.players.find((x) => x.id === r.id)?.money || []).reduce((x, y) => x + y, 0), // v0.91 money: für „Geldregen“
      // v2.1.6 Rückblick: Endstand (alle Tiere + Spezialkarten), Kuhhandel-Bilanz je Gegner (Konto-ID), wichtige Momente (Namen statt Sitz-IDs), Spiellänge
      hand: Object.fromEntries(Object.entries(g.state.players.find((x) => x.id === r.id)?.animals || {}).filter(([, n]) => n > 0)), specials: g.state.players.find((x) => x.id === r.id)?.specials || [],
      vs: Object.fromEntries(Object.entries(st.vs || {}).map(([sid, x]) => [acct(sid), x]).filter(([k]) => k)), moments: moments, len: g.state.logTotal ?? g.state.log.length };
    return pl ? { player_id: pl.id, name: r.name, score: r.score, quartets: r.quartets.length, won: (g.state.winner || []).includes(r.id), extras } : null;
  }).filter(Boolean);
  if (g.state.settings?.stake) sb.rpc('kasse_settle', { p_game: g.id }).then(({ error }) => { if (error) logError(`Kasse: ${error.message}`); }); // v0.84 Einsatz abrechnen
  sb.rpc('record_results', { p_game: g.id, p_rows: rows }).then(async ({ error }) => {
    if (error) { logError(`Ergebnisse: ${error.message}`); return; }
    // v0.55: eigene Gutschriften dieser Partie fürs Siegertreppchen (fehlt die Funktion noch → altes „+10 am Sieger“)
    const rw = await sb.rpc('shop_my_rewards', { p_game: g.id }).then((r) => r, () => ({ error: true }));
    if (!rw.error) { myRewards = { game: g.id, list: rw.data || [] }; loadShop(true); render(); }
  });
}

// ---------- v0.84 Kasse: Schuldenbuch für Runden mit Einsatz (die App bewegt kein Geld) ----------
const DEMO_KASSE = (() => { const t = Date.now(); const e = (g, d, c, ct, h, paid) => ({ id: `${g}${d}${c}`, game_id: g, debtor: d, creditor: c, cents: ct, stake_cents: 500, created_at: new Date(t - h * 36e5).toISOString(), paid_at: paid ? new Date(t).toISOString() : null });
  return [e('g3', 'u1', 'u2', 500, 2), e('g3', 'u3', 'u2', 500, 2), e('g3', 'u4', 'u2', 500, 2), e('g2', 'u2', 'u1', 500, 26), e('g2', 'u3', 'u1', 500, 26), e('g2', 'u4', 'u1', 500, 26), e('g1', 'u2', 'u1', 500, 50, true), e('g1', 'u3', 'u1', 500, 50, true), e('g1', 'u4', 'u1', 500, 50, true)]; })();
async function loadKasse() {
  if (DEMO) { modal.kasse = DEMO_KASSE; return render(); }
  const { data, error } = await sb.from('kasse').select('*').order('created_at', { ascending: false }).limit(2000);
  if (error) { modal.error = 'Kasse konnte nicht geladen werden (Datenbank-Update kommt gleich).'; return render(); }
  modal.kasse = data || []; render();
}
async function kassePaid(other) {
  if (!DEMO) { const { error } = await sb.rpc('kasse_paid_pair', { p_other: other }); if (error) { modal.error = error.message; return render(); } return loadKasse(); }
  modal.kasse = modal.kasse.map((e) => (!e.paid_at && ((e.creditor === me.id && e.debtor === other) || (e.debtor === me.id && e.creditor === other)) ? { ...e, paid_at: new Date().toISOString() } : e)); render();
}
const euro = (c) => `${(c / 100).toFixed(c % 100 ? 2 : 0).replace('.', ',')} €`;
const kName = (id) => (id === me.id ? 'Du' : profiles.get(id)?.name || DEMO_NAMES[id] || '?');
const DEMO_NAMES = { u1: 'Alp', u2: 'Nico', u3: 'Lea', u4: 'Mo' };
function kasseBody() {
  const k = modal.kasse;
  if (!k) return '<h2>💶 Kasse</h2><p class="mtext">Lade …</p>';
  if (!k.length) return `<h2>💶 Kasse</h2><p class="mtext">Noch keine Runde mit Einsatz. Im Warteraum unter „💶 Einsatz“ einstellen – Platz 1 bekommt den Topf, hier steht dann, wer wem was schuldet.</p>`;
  const bal = new Map(); // Gewinn/Verlust insgesamt (bezahlt + offen)
  for (const e of k) { bal.set(e.creditor, (bal.get(e.creditor) || 0) + e.cents); bal.set(e.debtor, (bal.get(e.debtor) || 0) - e.cents); }
  const pairs = new Map(); // offene Posten paarweise verrechnet
  for (const e of k.filter((x) => !x.paid_at)) { const [a, b] = [e.debtor, e.creditor].sort(); const key = `${a}|${b}`; const sgn = e.creditor === b ? 1 : -1; pairs.set(key, (pairs.get(key) || 0) + sgn * e.cents); }
  const open = [...pairs].filter(([, v]) => v).map(([key, v]) => { const [a, b] = key.split('|'); return v > 0 ? { from: a, to: b, cents: v } : { from: b, to: a, cents: -v }; })
    .sort((x, y) => (y.to === me.id || y.from === me.id) - (x.to === me.id || x.from === me.id) || y.cents - x.cents);
  const games = [...new Map(k.map((e) => [e.game_id, e])).values()].slice(0, 12).map((e) => {
    const rows = k.filter((x) => x.game_id === e.game_id); const winners = [...new Set(rows.map((x) => x.creditor))]; const players = new Set(rows.flatMap((x) => [x.debtor, x.creditor]));
    return { at: e.created_at, stake: e.stake_cents, pot: e.stake_cents * players.size, winners };
  });
  const balRows = [...bal].sort((a, b) => b[1] - a[1]);
  return `<h2>💶 Kasse</h2>
    <div class="kbox">
      <section><h3 class="ph">Bilanz</h3>${balRows.map(([id, c]) => `<div class="kbal ${c > 0 ? 'plus' : c < 0 ? 'minus' : ''} ${id === me.id ? 'me' : ''}"><b>${esc(kName(id))}</b><span>${c > 0 ? '+' : ''}${euro(c)}</span></div>`).join('')}</section>
      <section><h3 class="ph">Offen – wer schuldet wem</h3>${open.length ? open.map((o) => `<div class="kopen ${o.to === me.id || o.from === me.id ? 'me' : ''}"><span><b>${esc(kName(o.from))}</b> → <b>${esc(kName(o.to))}</b></span><em>${euro(o.cents)}</em>${o.to === me.id ? `<button type="button" class="pill pill-white pill-small" data-m="kassePaid" data-v="${esc(o.from)}">Bezahlt ✓</button>` : o.from === me.id ? '<small>du zahlst</small>' : ''}</div>`).join('') : '<p class="mtext">Alles beglichen 🎉</p>'}
        <p class="mtext small">Abhaken kann nur, wer das Geld bekommt.</p></section>
      <section><h3 class="ph">Letzte Runden</h3>${games.map((gm) => `<div class="kgame"><span>${new Date(gm.at).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span><span>${euro(gm.stake)} p. P.</span><span>🏆 ${gm.winners.map((w) => esc(kName(w))).join(' & ')}</span><em>Topf ${euro(gm.pot)}</em></div>`).join('')}</section>
    </div>
    <p class="mtext small">Die App bewegt kein Geld – sie ist nur euer Schuldenbuch.</p>${modal.error ? `<div class="error">${esc(modal.error)}</div>` : ''}`;
}

const DEMO_STATS = [
  { id: 'u2', name: 'Nico', games: 9, wins: 4, best: 6400, quartets: 23 },
  { id: 'u1', name: 'Alp', games: 9, wins: 3, best: 7150, quartets: 25 },
  { id: 'u3', name: 'Bennet', games: 7, wins: 2, best: 4200, quartets: 14 },
  { id: 'u4', name: 'Mo', games: 4, wins: 0, best: 1300, quartets: 6 },
];

const DEMO_RAW = () => { const now = Date.now(); const out = []; DEMO_STATS.forEach((p, i) => { for (let k = 0; k < p.games; k++) out.push({ game_id: `g${k}`, player_id: p.id, name: p.name, score: k === 0 ? p.best : Math.round(p.best * (.3 + ((k * 7 + i * 3) % 6) / 10)), quartets: Math.round(p.quartets / p.games), won: k < p.wins, created_at: new Date(now - (k * 9 + i) * 86400000).toISOString(), extras: { tradesWon: (k + i) % 4, mode: ['klassisch', 'boerse', 'klassisch', 'duo'][(k + i) % 4] } }); }); return out; };
const DEMO_HALL = { u1: { best_plus: 6, best_item: 'ding:donnerhammer', book: 41, demuetig: 7 }, u2: { best_plus: 8, best_item: 'ding:regenbogenklinge', book: 33, demuetig: 12 }, u3: { best_plus: 3, best_item: 'ding:katana', book: 52, demuetig: 2 }, u4: { best_plus: 0, best_item: null, book: 12, demuetig: 0 } };
// v2.19.1 (Alp): Monat/Allzeit + neue Listen – Bestenliste aus den Spielergebnissen (im Browser zusammengezählt)
const monthStart = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); };
// v2.40 (Alp): Ruhmeshalle nach Spielart – ältere Partien ohne gespeicherte Spielart: zu zweit = „Zu zweit“, sonst nur unter „Alle“
const HALL_MODES = [['all', 'Alle'], ['klassisch', 'Klassisch'], ['turbo', 'Turbo'], ['boerse', 'Börse'], ['duo', 'Zu zweit']];
const modeOfRow = (r) => r.extras?.mode || (r.players === 2 ? 'duo' : null);
function aggStats(data, per, mode = 'all') {
  const since = per === 'month' ? monthStart().getTime() : 0;
  const rows = data.filter((r) => (!since || new Date(r.created_at).getTime() >= since) && (mode === 'all' || modeOfRow(r) === mode));
  const games = new Map(); rows.forEach((r) => { if (r.game_id) { const g = games.get(r.game_id) || []; g.push(r); games.set(r.game_id, g); } });
  const lastOf = new Set(); for (const g of games.values()) if (g.length >= 3) { const lo = Math.min(...g.map((x) => x.score)); g.filter((x) => x.score === lo && !x.won).forEach((x) => lastOf.add(`${x.game_id}|${x.player_id}`)); }
  const by = new Map();
  for (const r of rows) {
    const st = by.get(r.player_id) || { id: r.player_id, name: r.name, games: 0, wins: 0, best: 0, quartets: 0, trades: 0, last: 0 };
    st.games += 1; st.wins += r.won ? 1 : 0; st.best = Math.max(st.best, r.score); st.quartets += r.quartets;
    st.trades += Number(r.extras?.tradesWon) || 0; st.last += lastOf.has(`${r.game_id}|${r.player_id}`) ? 1 : 0;
    by.set(r.player_id, st);
  }
  return [...by.values()].sort((a, b) => b.wins - a.wins || b.wins / b.games - a.wins / a.games || b.best - a.best);
}
async function loadHall() {
  const ids = (modal.stats || []).map((x) => x.id); if (!ids.length) return;
  const since = modal.hallPer === 'month' ? monthStart().toISOString() : null;
  let h = await sb.rpc('shop_hall2', { p_ids: ids, p_since: since }).then((r) => r, () => ({ error: 1 }));
  if (h?.error) h = await sb.rpc('shop_hall', { p_ids: ids }).then((r) => r, () => ({ data: null })); // SQL v2.19.1 noch nicht da
  if (modal?.kind === 'stats') { modal.hall = Object.fromEntries((h?.data || []).map((r) => [r.user_id, r])); render(); }
}
async function loadStats() {
  if (DEMO) { modal.raw = DEMO_RAW(); modal.stats = aggStats(modal.raw, modal.hallPer, modal.hallMode || 'all'); modal.hall = DEMO_HALL; return render(); }
  const { data, error } = await sb.from('game_results').select('game_id, player_id, name, score, quartets, won, players, created_at, extras').order('created_at', { ascending: false }).limit(2000);
  if (error) { modal.error = 'Bestenliste konnte nicht geladen werden.'; return render(); }
  modal.raw = data; modal.stats = aggStats(data, modal.hallPer, modal.hallMode || 'all');
  loadProfiles(modal.stats.map((x) => x.id));
  render();
  loadHall();
}
// v2.18 (Alp, Variante A): Ruhmeshalle – Reiter, Top 3 als ganze Figuren auf dem Podest, darunter die Liste
// v2.32.1 (Alp): kleines ⓘ – was genau zählt in welcher Liste
const HALL_INFO = {
  wins: 'Wie oft jemand Platz 1 war – alle Spielarten (Klassisch, Turbo, Börsen-Chaos, Zu zweit, Teams). Bei Gleichstand zählt der Sieg für alle Gewinner. Klein darunter: gespielte Partien.',
  rate: 'Siege geteilt durch Partien. In der Wertung erst ab 3 Partien – vorher stehen Spieler unten.',
  best: 'Die höchste Punktzahl in einer einzigen Partie (Endwertung mit Quartetten, Spezialkarten und Aufträgen). Klein darunter: Ø Quartette pro Partie.',
  trade: 'Wie oft jemand einen Kuhhandel gewonnen hat – als Herausforderer oder als Verteidiger (wer das Tier am Ende bekommt).',
  demut: 'Wie oft jemand eine Spezialattacke ausgeteilt hat.',
  pech: 'Wie oft jemand Letzter wurde – nur Partien mit mindestens 3 Spielern. Wer gewonnen hat, zählt nie als Letzter.',
  plus: 'Die höchste Stufe, auf die jemand eine Waffe gebracht hat (geheime Stufen bleiben geheim). Der Zeitraum gilt hier nicht – zählt immer der aktuelle Stand.',
  book: 'Wie viele verschiedene Teile jemand gesammelt hat (Kleidung, Waffen, Untergründe …) – wie im Sammelbuch.',
};
const HALL_TABS = [['wins', '🏆 Siege'], ['rate', '📈 Quote'], ['best', '⭐ Rekord'], ['trade', '🐄 Handel'], ['demut', '💥 Demütiger'], ['pech', '🌧️ Pechvogel'], ['plus', '⚔️ Waffen'], ['book', '📖 Buch']];
const plusTxt = (n) => (n > ENH.shown ? '+?' : '+' + n); // geheime Stufen bleiben geheim
function hallRows(rows, tab) {
  const H = modal.hall || {}; const rate = (r) => r.wins / Math.max(1, r.games);
  const val = { wins: (r) => r.wins, rate: (r) => (r.games >= 3 ? rate(r) : -1 + rate(r) / 10), best: (r) => r.best, trade: (r) => r.trades || 0, demut: (r) => H[r.id]?.demuetig || 0, pech: (r) => r.last || 0, plus: (r) => H[r.id]?.best_plus || 0, book: (r) => H[r.id]?.book || 0 }[tab];
  return [...rows].sort((a, b) => val(b) - val(a) || b.wins - a.wins || b.best - a.best).map((r) => {
    const h = H[r.id] || {};
    const main = { wins: `${r.wins}`, rate: `${Math.round(rate(r) * 100)} %`, best: `${r.best}`, trade: `${r.trades || 0}`, demut: `${h.demuetig || 0}`, pech: `${r.last || 0}`, plus: h.best_plus ? plusTxt(h.best_plus) : '–', book: `${h.book || 0}` }[tab];
    const sub = { wins: `${r.games} Spiele`, rate: r.games >= 3 ? `${r.wins} von ${r.games}` : 'ab 3 Spielen', best: `Ø ${(r.quartets / r.games).toFixed(1).replace('.', ',')} Quartette`, trade: 'Kuhhandel gewonnen', demut: 'Spezialattacken ausgeteilt', pech: `${r.last || 0}× Letzter in ${r.games} Spielen`, plus: h.best_item ? esc(BOX_ITEMS[h.best_item]?.name || '') : 'keine Waffe', book: 'Teile gesammelt' }[tab];
    return { r, main, sub };
  });
}
function hallFig(id, crown = false) {
  const isMe = id === me?.id; const av = isMe ? shopMe.active : shopAvatars.get(id);
  if (!av) return `<div class="hall-ava">${avatarHtml(id, '', '')}${crown ? '<span class="hall-crown">👑</span>' : ''}</div>`;
  const fit = { ...(isMe ? myFit() : shopOutfits.get(id) || {}) }; if (crown) fit.kopf = 'kopf:ruhmkrone'; // v2.18.3: Platz 1 trägt die Ruhmeshallen-Krone statt seines Huts
  return shopAvatarFull(av, 'hall-full' + (crown ? ' hall-king' : ''), fit);
}
function hallBody(rows) {
  const tab = modal.hallTab || 'wins'; const list = hallRows(rows, tab);
  const nm = (r) => esc(profiles.get(r.id)?.name || r.name);
  const zero = ['trade', 'demut', 'pech'].includes(tab) && list.every((x) => x.main === '0'); // v2.19.1: noch niemand in dieser Liste
  if (zero) list.length = 0;
  const noMode = !rows.length; // v2.40: in dieser Spielart noch keine Partie
  const top = list.slice(0, 3); const order = [1, 0, 2].filter((k) => top[k]);
  const pod = `<div class="hall-pod">${order.map((k) => { const x = top[k]; return `<button type="button" class="hall-p p${k + 1}" data-m="statsOf" data-pid="${esc(x.r.id)}"><div class="hall-fig">${hallFig(x.r.id, k === 0)}</div><div class="hall-step"><b>${k + 1}.</b> ${nm(x.r)}<em>${x.main}</em></div></button>`; }).join('')}</div>`;
  const rest = list.slice(3).map((x, i) => `<button type="button" class="hall-row ${x.r.id === me?.id ? 'me' : ''}" data-m="statsOf" data-pid="${esc(x.r.id)}"><i>${i + 4}.</i>${avatarHtml(x.r.id, x.r.name, 'tiny')}<span>${nm(x.r)}<small>${x.sub}</small></span><b>${x.main}</b></button>`).join('');
  const meIdx = list.findIndex((x) => x.r.id === me?.id);
  return `<div class="hall-tabs" role="tablist">${HALL_TABS.map(([k, t]) => `<button type="button" role="tab" aria-selected="${k === tab}" class="hall-tab ${k === tab ? 'on' : ''}" data-m="hallTab" data-v="${k}">${t}</button>`).join('')}</div>
    <div class="hall-inforow">${['plus', 'book'].includes(tab) ? '<span></span>' : ''}<button type="button" class="hall-ibtn ${modal.hallInfo ? 'on' : ''}" data-m="hallInfo" aria-expanded="${!!modal.hallInfo}" aria-label="Was zählt hier?">ⓘ</button></div>${modal.hallInfo ? `<p class="hall-info">${esc(HALL_INFO[tab] || '')}${['plus', 'book', 'demut'].includes(tab) ? '' : ' Nur echte Partien zählen, keine Testspiele.'}</p>` : ''}
    ${['plus', 'book'].includes(tab) ? '' : `<div class="hall-per" role="group" aria-label="Zeitraum">${[['all', 'Allzeit'], ['month', 'Diesen Monat']].map(([k, t]) => `<button type="button" class="${(modal.hallPer || 'all') === k ? 'on' : ''}" data-m="hallPer" data-v="${k}" aria-pressed="${(modal.hallPer || 'all') === k}">${t}</button>`).join('')}</div>`}
    ${['plus', 'book'].includes(tab) ? '' : `<div class="hall-per hall-mode" role="group" aria-label="Spielart">${HALL_MODES.map(([k, t]) => `<button type="button" class="${(modal.hallMode || 'all') === k ? 'on' : ''}" data-m="hallMode" data-v="${k}" aria-pressed="${(modal.hallMode || 'all') === k}">${t}</button>`).join('')}</div>`}
    ${(['plus', 'book', 'demut'].includes(tab)) && !modal.hall ? '<p class="mtext small">Lädt …</p>' : ''}${tab === 'pech' ? '<p class="mtext small hall-note">Zum Lachen: wer am öftesten Letzter wurde (ab 3 Spielern).</p>' : ''}${noMode ? '<p class="mtext hall-empty">In dieser Spielart gibt es noch keine Partie.</p>' : ''}${zero ? `<p class="mtext hall-empty">${{ trade: 'Noch kein Kuhhandel gewonnen', demut: 'Noch niemand gedemütigt – Spezialattacke im Shop 💥', pech: 'Noch kein Pechvogel – gut so!' }[tab]}${modal.hallPer === 'month' ? ' (diesen Monat)' : ''}.</p>` : pod}
    ${rest ? `<div class="hall-list">${rest}</div>` : ''}${meIdx >= 3 ? '' : ''}`;
}

// Eigene Statistik (Startseite → „Meine Statistik“)
const DEMO_MYSTATS = Array.from({ length: 12 }, (_, k) => ({ score: [1500, 4870, 3200, 900, 7150, 2600, 3900, 1200, 5400, 2100, 3300, 4100][k], quartets: [3, 5, 4, 2, 6, 3, 4, 2, 5, 3, 4, 4][k], won: [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1][k] === 1,
  extras: k < 8 ? { animals: [['kuh', 'hund', 'katze'], ['kuh', 'pferd', 'esel', 'gans', 'hahn'], ['kuh', 'schaf', 'hund', 'ziege']][k % 3], maxBuy: { animal: ['pferd', 'kuh', 'schwein'][k % 3], amount: [620, 410, 380][k % 3] }, tradesWon: k % 3 + 1, tradesLost: k % 2 } : null }));
// v1.3 Fehlerliste: jeder meldet, alle sehen, Admin hakt ab und kopiert
const bugCtx = () => { const g = window.__khGame && Date.now() - window.__khGame.at < 10 * 60 * 1000 ? window.__khGame : null; const ua = navigator.userAgent;
  const dev = /iPad|Macintosh.*Mobile/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : 'Computer';
  return { v: APP_VERSION, geraet: dev, bild: `${innerWidth}×${innerHeight}`, ...(g ? { phase: g.phase, zug: g.zug, spieler: g.spieler, modus: g.modus } : { ort: 'Startseite' }) }; };
const PHASE_DE = { duel: 'Duell', turn: 'Zug', auction: 'Versteigerung', trade: 'Kuhhandel', rat: 'Rattenrunde', special: 'Spezialkarte', divide: 'Aufteilen', ended: 'Spielende', pfaendung: 'Pfändung' };
const bugCtxText = (c) => [c.v && 'v' + c.v, c.geraet, c.bild, c.phase ? `${PHASE_DE[c.phase] || c.phase}, Zug ${c.zug}, ${c.spieler} Spieler, ${c.modus}` : c.ort].filter(Boolean).join(' · ');
async function loadBugs() {
  if (DEMO) { modal.bugs = modal.bugs || [{ id: 2, name: 'Nico', text: 'Beim Kuhhandel springt das Angebot manchmal zurück.', context: { v: '1.2.0', geraet: 'iPhone', bild: '852×393', phase: 'trade', zug: 88, spieler: 4, modus: 'klassisch' }, votes: ['x'], done: false, created_at: new Date().toISOString() }, { id: 1, name: 'Alp', text: 'Shop-Knopf brauchte zwei Tipps.', context: { v: '1.1.0', geraet: 'iPad', bild: '1180×820', ort: 'Startseite' }, votes: [], done: true, created_at: new Date(Date.now() - 3600e3).toISOString() }]; return render(); }
  const { data, error } = await sb.from('feedback').select('id, user_id, name, text, context, votes, done, created_at').order('created_at', { ascending: false }).limit(200);
  if (!modal || modal.kind !== 'bugs') return;
  modal.bugs = error ? [] : data; modal.bugErr = error ? 'Die Fehlerliste ist gleich da (Datenbank wird eingerichtet).' : ''; render();
}
function bugsBody() {
  const list = modal.bugs; const open = (list || []).filter((b) => !b.done); const done = (list || []).filter((b) => b.done);
  const item = (b) => `<li class="bug ${b.done ? 'done' : ''}"><div class="bug-h"><b>${esc(b.name)}</b><small>${esc(fmtTime(b.created_at))} · ${esc(bugCtxText(b.context || {}))}</small></div><p>${esc(b.text)}</p>
    <div class="bug-a"><button type="button" class="abtn ${(b.votes || []).includes(me?.id) ? 'on' : ''}" data-m="bugVote" data-v="${b.id}">👍 auch bei mir${(b.votes || []).length ? ' · ' + b.votes.length : ''}</button>${ui.isAdmin ? `<button type="button" class="abtn ${b.done ? '' : 'primary'}" data-m="bugDone" data-v="${b.id}" data-d="${b.done ? '0' : '1'}">${b.done ? '↩︎ wieder offen' : '✅ erledigt'}</button>` : ''}</div></li>`;
  return `<h2>🐞 Fehler melden</h2>
    <form class="bugform"><textarea name="t" rows="3" maxlength="1000" placeholder="Was ist passiert? (z. B. „Beim Kuhhandel ging der Knopf erst beim 3. Mal“)" required>${esc(modal.bugDraft || '')}</textarea>
      <div class="bugform-f"><small>Automatisch dabei: ${esc(bugCtxText(bugCtx()))}</small><button type="submit" class="abtn primary">Senden</button></div></form>
    ${modal.okMsg ? `<p class="aok">${esc(modal.okMsg)}</p>` : ''}${modal.bugErr || modal.error ? `<p class="aerr">${esc(modal.bugErr || modal.error)}</p>` : ''}
    ${modal.bugCopyText ? `<textarea class="bugcopytxt" rows="5" readonly>${esc(modal.bugCopyText)}</textarea>` : ''}
    ${ui.isAdmin && open.length ? `<button type="button" class="abtn primary bugcopy" data-m="bugCopy">📋 Alle offenen kopieren (${open.length})</button>` : ''}
    ${list ? `<h3 class="bug-sec">Offen (${open.length})</h3><ul class="buglist">${open.map(item).join('') || '<li class="bug empty">Nichts offen 🎉</li>'}</ul>${done.length ? `<details class="bug-done"><summary>Erledigt (${done.length})</summary><ul class="buglist">${done.map(item).join('')}</ul></details>` : ''}` : '<p class="mtext">Lädt …</p>'}`;
}
// v1.8 Statistik für jeden Spieler (Bestenliste antippen oder oben wählen), mit Rivalen, Serien und Spielarten
async function loadMyStats() {
  if (DEMO) { modal.all = DEMO_ALLSTATS(); modal.mine = modal.all.filter((r) => r.player_id === me?.id); return render(); }
  let res = await sb.from('game_results').select('game_id, player_id, name, score, quartets, won, created_at, extras').order('created_at', { ascending: false }).limit(2000);
  if (res.error) { modal.error = 'Statistik konnte nicht geladen werden.'; return render(); }
  modal.all = res.data || []; modal.mine = modal.all.filter((r) => r.player_id === me?.id);
  // v2.1.6: Rückblick direkt nach Spielende – Ergebnis evtl. noch nicht gespeichert → kurz danach nochmal laden (höchstens 4×)
  if (modal.gid && modal.gidWait && !modal.all.some((r) => r.game_id === modal.gid)) { modal.gidTries = (modal.gidTries || 0) + 1; if (modal.gidTries < 5) setTimeout(() => { if (modal?.kind === 'mystats' && modal.gid) loadMyStats(); }, 1500); else modal.gidWait = false; }
  render();
}
const DEMO_ALLSTATS = () => { const out = []; const ppl = [['u1', 'Alp'], ['u2', 'Nico'], ['u3', 'Mira'], ['u4', 'Tom']];
  DEMO_MYSTATS.forEach((r, k) => { const gid = 'g' + k; const t = new Date(Date.now() - k * 864e5).toISOString();
    out.push({ ...r, game_id: gid, player_id: me?.id || 'u1', name: me?.name || 'Alp', created_at: t, extras: r.extras ? { ...r.extras, tradePaid: 120 + k * 10, tradeN: 2, freeTrades: k % 2, cheapBuys: 1 + (k % 3), freebies: k % 2, closeLosses: k % 3, bids: 9 + k, buys: 3, spent: 540, ratsTaken: k % 3, specialsWon: k % 2, bluffZeros: k % 4, mode: ['klassisch', 'turbo', 'boerse'][k % 3] } : null });
    ppl.slice(1, 2 + (k % 3)).forEach(([id, n], q) => out.push({ game_id: gid, player_id: id, name: n, score: Math.max(300, r.score + (q % 2 ? 900 : -700) - k * 40), quartets: 3, won: !r.won && q === 0, created_at: t, extras: { tradesWon: q + 1, tradesLost: 1, ratsTaken: q, mode: ['klassisch', 'turbo', 'boerse'][k % 3] } })); });
  // v2.1.6 Demo: Endstand, Momente, Duell-Bilanz
  out.forEach((r, k) => { if (!r.extras) return; Object.assign(r.extras, { hand: [{ kuh: 4, hund: 4, katze: 2, schaf: 1 }, { pferd: 4, esel: 3, ratte: 4, gans: 1 }, { ziege: 4, schwein: 2, hahn: 3 }][k % 3], specials: k % 2 ? ['kuh'] : [], len: 180, vs: { u1: { w: 1, l: 2 }, u2: { w: 2, l: 1 }, u3: { w: 1, l: 0 } },
    moments: [{ t: 'buy', n: 22, p: 'Nico', a: 'pferd', v: 620 }, { t: 'rat', n: 61, p: 'Alp', v: 230, c: 9 }, { t: 'trade', n: 98, p: 'Alp', o: 'Mira', a: 'kuh', k: 2, v: 410, d: 10 }, { t: 'special', n: 120, p: 'Mira', o: 'Alp', a: 'schwein', v: 160, c: 4 }, { t: 'pfand', n: 150, p: 'Nico', o: 'Alp', a: 'esel', v: 500 }] }); });
  return out; };
const MODE_NAME = { klassisch: 'Klassisch', turbo: 'Turbo', boerse: 'Börsen-Chaos', duo: 'Zu zweit' };
const TITLE_NAME = { krone: ['👑', 'Kuhhandel-König'], rattenschwanz: ['🐀', 'Ratten-Sammler'], geldregen: ['💸', 'Geldregen'] };
// v2.1.4 (Alp): einzelnes Spiel nachträglich ansehen – Ergebnis, Highlights, Vergleich (alles aus game_results)
const fmtDay = (iso) => { const d = new Date(iso); const t = new Date(); const y = new Date(Date.now() - 864e5); const hm = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  return d.toDateString() === t.toDateString() ? `Heute, ${hm}` : d.toDateString() === y.toDateString() ? `Gestern, ${hm}` : `${d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' })}, ${hm}`; };
function gameDetailBody(all, gid, pid) {
  const g = all.filter((r) => r.game_id === gid).sort((a, b) => (b.won - a.won) || b.score - a.score);
  if (!g.length) return modal.gidWait ? '<p class="mtext">Das Ergebnis wird gerade gespeichert … einen Moment.</p>' : '<p class="mtext">Dieses Spiel gibt es nicht mehr.</p>';
  const aname = (id) => ANIMALS.find((a) => a.id === id)?.name || id;
  const mineRows = all.filter((r) => r.player_id === pid); const idx = mineRows.findIndex((r) => r.game_id === gid);
  const prev = mineRows[idx + 1]; const next = mineRows[idx - 1];
  const head = g[0]; const ex = (r) => r.extras || {};
  const place = (r) => 1 + g.filter((o) => (o.won && !r.won) || (o.won === r.won && o.score > r.score)).length;
  const me1 = g.find((r) => r.player_id === pid);
  const top = (fn, min = 1) => { const best = g.map((r) => [r, fn(ex(r), r)]).filter(([, v]) => v != null && v >= min).sort((a, b) => b[1] - a[1])[0]; return best; };
  const hl = [];
  const win = g.filter((r) => r.won);
  const lose = g.filter((r) => !r.won); if (g.length > 1 && win.length && lose.length) { const gap = Math.min(...win.map((r) => r.score)) - Math.max(...lose.map((r) => r.score)); hl.push(['🏆', `${win.map((r) => esc(r.name)).join(' & ') || esc(g[0].name)} gewinnt`, gap <= 0 ? 'Gleichstand an der Spitze!' : gap <= 300 ? `Hauchdünn: nur ${gap.toLocaleString('de-DE')} Punkte Vorsprung` : `${gap.toLocaleString('de-DE')} Punkte Vorsprung`]); }
  let t;
  if ((t = top((e) => e.maxBuy?.amount))) hl.push([miniCard(ex(t[0]).maxBuy.animal), 'Teuerster Kauf', `${esc(t[0].name)}: ${esc(aname(ex(t[0]).maxBuy.animal))} für ${t[1]}`]);
  if ((t = top((e) => e.bestDeal?.gain))) hl.push([miniCard(ex(t[0]).bestDeal.animal), 'Bestes Schnäppchen', `${esc(t[0].name)}: ${esc(aname(ex(t[0]).bestDeal.animal))} für ${ex(t[0]).bestDeal.amount} (${t[1]} unter Wert)`]);
  if ((t = top((e) => e.tradesWon))) hl.push(['⇄', 'Kuhhandel-König', `${esc(t[0].name)}: ${t[1]} gewonnen, ${ex(t[0]).tradesLost || 0} verloren`]);
  if ((t = top((e) => e.specialsWon))) hl.push(['⭐', 'Spezialkarten', `${esc(t[0].name)}: ${t[1]} Stück`]);
  if ((t = top((e) => e.ratsTaken))) hl.push(['🐀', 'Rattenfänger', `${esc(t[0].name)}: ${t[1]} Ratte${t[1] === 1 ? '' : 'n'} geschnappt${ex(t[0]).ratCards ? ` · ${ex(t[0]).ratCards} Scheine dazu` : ''}`]);
  if ((t = top((e) => e.money))) hl.push(['💰', 'Dickste Brieftasche', `${esc(t[0].name)}: ${t[1].toLocaleString('de-DE')} Taler am Ende`]);
  if ((t = top((e) => e.bids))) hl.push(['🔨', 'Fleißigster Bieter', `${esc(t[0].name)}: ${t[1]} Gebote`]);
  if ((t = top((e) => e.bluffZeros))) hl.push(['🃏', 'Bluff-König', `${esc(t[0].name)}: ${t[1]}× mit Nullen geblufft`]);
  if ((t = top((e) => e.freebies))) hl.push(['🎁', 'Glückspilz', `${esc(t[0].name)}: ${t[1]} Tier${t[1] === 1 ? '' : 'e'} umsonst`]);
  if ((t = top((e) => e.closeLosses))) hl.push(['🌧️', 'Pechvogel', `${esc(t[0].name)}: ${t[1]}× knapp im Kuhhandel verloren`]);
  // Persönlich: Vergleich mit dem eigenen Schnitt / Rekord
  let mine = '';
  if (me1) { const others = mineRows.filter((r) => r.game_id !== gid); const avgS = others.length ? Math.round(others.reduce((a, r) => a + r.score, 0) / others.length) : null; const rec = Math.max(...mineRows.map((r) => r.score));
    const d = avgS == null ? null : me1.score - avgS;
    mine = `<div class="gd-me"><b>${place(me1)}. Platz</b> von ${g.length}${me1.score === rec && mineRows.length > 1 ? ' · <em>🏅 Rekord!</em>' : ''}${d != null ? ` · <span class="${d >= 0 ? 'up' : 'down'}">${d >= 0 ? '+' : '−'}${Math.abs(d).toLocaleString('de-DE')} zum Schnitt</span>` : ''}</div>`; }
  const cols = [['Quartette', (r) => r.quartets], ['Ersteigert', (r) => ex(r).buys], ['Ø Preis', (r) => (ex(r).buys ? Math.round((ex(r).spent || 0) / ex(r).buys) : null)], ['Kuhhandel', (r) => (ex(r).tradesWon != null ? `${ex(r).tradesWon}:${ex(r).tradesLost || 0}` : null)], ['Spezial', (r) => ex(r).specialsWon], ['Ratten', (r) => ex(r).ratsTaken], ['Geld am Ende', (r) => ex(r).money]];
  const usedCols = cols.filter(([, f]) => g.some((r) => f(r) != null));
  // v2.1.6: wichtige Momente (je Art der größte zuerst, dann die übrigen nach Größe; max. 5, in Spielreihenfolge)
  const mom = (g.find((r) => Array.isArray(ex(r).moments))?.extras.moments) || [];
  const len = Math.max(1, ...g.map((r) => ex(r).len || 0), ...mom.map((m) => m.n));
  const firsts = [...new Set(mom.map((m) => m.t))].map((t) => mom.filter((m) => m.t === t).sort((a, b) => b.v - a.v)[0]);
  const pickM = [...firsts, ...mom.filter((m) => !firsts.includes(m)).sort((a, b) => b.v - a.v)].slice(0, 5).sort((a, b) => a.n - b.n);
  const an = (a) => (a === 'ratte' ? 'Ratte' : aname(a));
  const momTxt = (m) => m.t === 'buy' ? (m.f ? `<b>${esc(m.p)}</b> ersteigert bei der Pfändung ${esc(an(m.a))} für <b>${m.v}</b>` : `<b>${esc(m.p)}</b> ersteigert ${esc(an(m.a))} für <b>${m.v}</b>`)
    : m.t === 'trade' ? (m.x ? `<b>${esc(m.o)}</b> nimmt <b>${m.v}</b> Taler an – <b>${esc(m.p)}</b> bekommt ${m.k}× ${esc(an(m.a))}` : `<b>${esc(m.p)}</b> gewinnt den Kuhhandel gegen <b>${esc(m.o)}</b> um ${m.k}× ${esc(an(m.a))} (${m.v} geboten${m.d <= 10 ? ', hauchdünn!' : ''})`)
    : m.t === 'rat' ? `<b>${esc(m.p)}</b> nimmt die Ratte und kassiert <b>${m.c} Scheine</b> (${m.v} Taler)`
    : m.t === 'pfand' ? `<b>${esc(m.p)}</b> lässt <b>${esc(m.o)}</b>s ${esc(an(m.a))} pfänden`
    : m.t === 'special' ? `<b>${esc(m.p)}</b> holt die ${esc(an(m.a))}-Spezialkarte für ${m.c} Scheine (${m.v} Taler)` : '';
  const momIco = { buy: '🔨', trade: '⇄', rat: '🐀', pfand: '⚖️', special: '⭐' };
  const when = (n) => { const q = n / len; return q < 0.34 ? 'früh' : q < 0.67 ? 'Mitte' : 'spät'; };
  const momHtml = pickM.length ? `<h3>Wichtige Momente</h3><div class="gd-tl"><div class="gd-tlbar">${pickM.map((m) => `<i style="left:${Math.round((m.n / len) * 100)}%"></i>`).join('')}</div>${pickM.map((m) => `<div class="gd-mo"><span class="gd-mi">${m.a && m.t !== 'rat' ? miniCard(m.a) : momIco[m.t]}</span><span class="gd-mt"><span>${momTxt(m)}</span><small>${momIco[m.t]} ${when(m.n)}</small></span></div>`).join('')}</div>` : '';
  // v2.1.6: Endstand – alle Tiere (auch ohne Quartett), Spezialkarten, Geld
  const handOf = (r) => ex(r).hand;
  const endHtml = g.some(handOf) ? `<h3>Endstand</h3><div class="gd-end">${g.map((r) => `<div class="gd-er ${r.player_id === pid ? 'me' : ''}"><b>${esc(r.name)}</b><span class="gd-eh">${Object.entries(handOf(r) || {}).sort((a, b) => b[1] - a[1]).map(([a, k]) => `<span class="gd-ec ${k >= 4 ? 'full' : ''}">${miniCard(a)}<em>${k}</em></span>`).join('')}${(ex(r).specials || []).map((a) => `<span class="gd-ec sp" title="Spezialkarte">${miniCard(a)}<em>★</em></span>`).join('')}</span><small>💰 ${(ex(r).money ?? 0).toLocaleString('de-DE')}</small></div>`).join('')}</div>` : '';
  return `<div class="gd">
    <div class="gd-nav"><button type="button" class="abtn" data-m="statsBack">← Statistik</button><span><b>${fmtDay(head.created_at)}</b><small>${MODE_NAME[ex(head).mode] || 'Spiel'} · ${g.length} Spieler</small></span>
      <span class="gd-pn"><button type="button" class="abtn" data-m="statsGame" data-gid="${esc(prev?.game_id || '')}" ${prev ? '' : 'disabled'} aria-label="Älteres Spiel">‹</button><button type="button" class="abtn" data-m="statsGame" data-gid="${esc(next?.game_id || '')}" ${next ? '' : 'disabled'} aria-label="Neueres Spiel">›</button></span></div>
    ${mine}
    <div class="gd-pod">${g.map((r) => `<div class="gd-p ${r.won ? 'w' : ''} ${r.player_id === pid ? 'me' : ''}"><span class="gd-rank">${r.won ? '🏆' : place(r) + '.'}</span><span class="gd-name"><b>${esc(r.name)}</b><small>${r.quartets} Quartett${r.quartets === 1 ? '' : 'e'}</small></span><span class="gd-an">${(ex(r).animals || []).map((a) => miniCard(a)).join('')}</span><b class="gd-score">${r.score.toLocaleString('de-DE')}</b></div>`).join('')}</div>
    ${momHtml}
    ${hl.length ? `<h3>Highlights</h3><div class="mysfacts gd-hl">${hl.map(([i, l, v]) => `<div>${String(i).startsWith('<') ? i : `<span class="mysvs">${i}</span>`}<span><small>${l}</small><b>${v}</b></span></div>`).join('')}</div>` : ''}
    ${usedCols.length > 1 ? `<h3>Im Vergleich</h3><div class="gd-tw"><table class="stats gd-tab"><thead><tr><th></th>${usedCols.map(([n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody>${g.map((r) => `<tr class="${r.player_id === pid ? 'me' : ''}"><td><b>${esc(r.name)}</b></td>${usedCols.map(([n, f]) => { const v = f(r); const vals = g.map(f).filter((x) => typeof x === 'number'); return `<td class="${typeof v === 'number' && vals.length > 1 && v === Math.max(...vals) && v > 0 ? 'best' : ''}">${v == null ? '–' : typeof v === 'number' ? v.toLocaleString('de-DE') : v}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    ${endHtml}
    ${!Object.keys(ex(head)).length ? '<p class="tnote">Für dieses ältere Spiel gibt es nur Punkte und Quartette – Highlights werden seit v1.8 gezählt.</p>' : ''}
  </div>`;
}
// v2.1.6 (Alp): Form, Rekorde, Spielart, Tageszeit
function trendHtml(rows, all) {
  if (rows.length < 3) return '';
  const byGame = new Map(); all.forEach((r) => { if (!byGame.has(r.game_id)) byGame.set(r.game_id, []); byGame.get(r.game_id).push(r); });
  const placeOf = (r) => { const g = byGame.get(r.game_id) || [r]; return r.won ? 1 : 1 + g.filter((o) => o.won || o.score > r.score).length; };
  const last = rows.slice(0, 10);
  const avg = (xs) => xs.reduce((a, r) => a + r.score, 0) / Math.max(1, xs.length);
  const a5 = avg(rows.slice(0, 5)), b5 = avg(rows.slice(5, 10));
  const trend = rows.length < 8 ? '' : a5 > b5 * 1.1 ? '<b class="up">📈 im Aufwind</b>' : a5 < b5 * 0.9 ? '<b class="down">📉 etwas schwächer</b>' : '<b>➡️ stabil</b>';
  const modes = {}; rows.forEach((r) => { const m = r.extras?.mode; if (!m) return; const x = modes[m] || (modes[m] = { g: 0, w: 0 }); x.g += 1; x.w += r.won ? 1 : 0; });
  const favMode = Object.entries(modes).sort((a, b) => b[1].g - a[1].g)[0];
  const bestMode = Object.entries(modes).filter(([, x]) => x.g >= 2).sort((a, b) => b[1].w / b[1].g - a[1].w / a[1].g)[0];
  const slot = (iso) => { const h = new Date(iso).getHours(); return h < 6 ? 'Nachts' : h < 12 ? 'Morgens' : h < 18 ? 'Nachmittags' : 'Abends'; };
  const tod = {}; rows.forEach((r) => { const s = slot(r.created_at); const x = tod[s] || (tod[s] = { g: 0, w: 0, p: 0 }); x.g += 1; x.w += r.won ? 1 : 0; x.p += r.score; });
  const bestTod = Object.entries(tod).filter(([, x]) => x.g >= 2).sort((a, b) => b[1].w / b[1].g - a[1].w / a[1].g || b[1].p / b[1].g - a[1].p / a[1].g)[0];
  const maxQ = rows.reduce((m, r) => (r.quartets > (m?.quartets ?? -1) ? r : m), null);
  const maxS = rows.reduce((m, r) => (r.score > (m?.score ?? -1) ? r : m), null);
  const maxMoney = rows.filter((r) => r.extras?.money != null).reduce((m, r) => (r.extras.money > (m?.extras.money ?? -1) ? r : m), null);
  const rec = (ico, label, r, val) => (r ? `<button type="button" class="mys-rec" data-m="statsGame" data-gid="${esc(r.game_id)}"><i>${ico}</i><span><small>${label}</small><b>${val}</b><em>${fmtDay(r.created_at)}</em></span></button>` : '');
  return `<h3>Form &amp; Rekorde</h3>
    <div class="mys-form"><span class="mys-fl">Letzte ${last.length}:</span>${[...last].reverse().map((r) => { const p = placeOf(r); return `<button type="button" class="mys-fp p${Math.min(p, 4)}" data-m="statsGame" data-gid="${esc(r.game_id)}" title="${p}. Platz · ${r.score} Punkte">${p === 1 ? '🏆' : p + '.'}</button>`; }).join('')}${trend ? `<span class="mys-tr">${trend}</span>` : ''}</div>
    <div class="mys-recs">${rec('🥇', 'Höchste Punktzahl', maxS, maxS ? maxS.score.toLocaleString('de-DE') : '')}${rec('🐄', 'Meiste Quartette', maxQ, maxQ ? `${maxQ.quartets} in einem Spiel` : '')}${maxMoney ? rec('💰', 'Meistes Geld am Ende', maxMoney, `${maxMoney.extras.money.toLocaleString('de-DE')} Taler`) : ''}</div>
    <div class="mys-chips">${favMode ? `<span>🎲 Lieblings-Spielart: <b>${MODE_NAME[favMode[0]] || favMode[0]}</b> (${favMode[1].g}×)</span>` : ''}${bestMode && bestMode[0] !== favMode?.[0] ? `<span>🏅 Am erfolgreichsten: <b>${MODE_NAME[bestMode[0]] || bestMode[0]}</b> (${Math.round((bestMode[1].w / bestMode[1].g) * 100)} %)</span>` : ''}${bestTod ? `<span>🕗 Beste Zeit: <b>${bestTod[0]}</b> (${bestTod[1].w}/${bestTod[1].g} Siege)</span>` : ''}</div>`;
}
// v2.1.6 (Alp): Duell-Bilanz – du gegen einen Mitspieler über alle gemeinsamen Spiele
function duelBody(all, pid, oid) {
  const mine = all.filter((r) => r.player_id === pid); const theirs = new Map(all.filter((r) => r.player_id === oid).map((r) => [r.game_id, r]));
  const both = mine.filter((r) => theirs.has(r.game_id)).map((r) => [r, theirs.get(r.game_id)]);
  const myName = mine[0]?.name || 'Du', oName = all.find((r) => r.player_id === oid)?.name || '?';
  if (!both.length) return `<div class="gd"><div class="gd-nav"><button type="button" class="abtn" data-m="statsBack">← Statistik</button></div><p class="mtext">Noch keine gemeinsamen Spiele.</p></div>`;
  const ahead = both.filter(([a, b]) => a.score > b.score).length, behind = both.filter(([a, b]) => a.score < b.score).length;
  const winsA = both.filter(([a]) => a.won).length, winsB = both.filter(([, b]) => b.won).length;
  const avgA = Math.round(both.reduce((n, [a]) => n + a.score, 0) / both.length), avgB = Math.round(both.reduce((n, [, b]) => n + b.score, 0) / both.length);
  const tv = both.reduce((acc, [a]) => { const x = a.extras?.vs?.[oid]; if (x) { acc.w += x.w; acc.l += x.l; acc.n += 1; } return acc; }, { w: 0, l: 0, n: 0 });
  const big = both.reduce((m, [a, b]) => (Math.abs(a.score - b.score) > Math.abs((m?.[0].score ?? 0) - (m?.[1].score ?? 0)) ? [a, b] : m), null);
  const close = both.filter(([a, b]) => a.score !== b.score).reduce((m, [a, b]) => (!m || Math.abs(a.score - b.score) < Math.abs(m[0].score - m[1].score) ? [a, b] : m), null);
  const bar = (l, a, b, fmt = (x) => x) => { const t = Math.max(1, a + b); return `<div class="dstat-row"><b class="${a > b ? 'win' : ''}">${fmt(a)}</b><span class="du-bar"><i style="width:${Math.round((a / t) * 100)}%"></i></span><small>${l}</small><span class="du-bar r"><i style="width:${Math.round((b / t) * 100)}%"></i></span><b class="${b > a ? 'win' : ''}">${fmt(b)}</b></div>`; };
  const fmtN = (x) => x.toLocaleString('de-DE');
  const gameBtn = (pair, label) => (pair ? `<button type="button" class="mys-rec" data-m="statsGame" data-gid="${esc(pair[0].game_id)}"><i>${label[0]}</i><span><small>${label[1]}</small><b>${fmtN(pair[0].score)} : ${fmtN(pair[1].score)}</b><em>${fmtDay(pair[0].created_at)}</em></span></button>` : '');
  return `<div class="gd du">
    <div class="gd-nav"><button type="button" class="abtn" data-m="statsBack">← Statistik</button><span><b>${esc(myName)} ⚔️ ${esc(oName)}</b><small>${both.length} gemeinsame Spiel${both.length === 1 ? '' : 'e'}</small></span></div>
    <div class="du-head"><span>${esc(myName)}</span><span>${esc(oName)}</span></div>
    ${bar('Mehr Punkte', ahead, behind)}${bar('Siege', winsA, winsB)}${bar('Ø Punkte', avgA, avgB, fmtN)}${tv.n ? bar('Kuhhandel gegeneinander', tv.w, tv.l) : ''}
    ${!tv.n ? '<p class="tnote">Kuhhandel gegeneinander wird ab v2.1.6 gezählt.</p>' : ''}
    <div class="mys-recs">${gameBtn(big, ['💥', 'Deutlichstes Spiel'])}${gameBtn(close, ['🤏', 'Knappstes Spiel'])}</div>
    <h3>Gemeinsame Spiele</h3>
    <div class="mysgames">${both.slice(0, 12).map(([a, b]) => `<button type="button" class="mysg ${a.score > b.score ? 'w' : ''}" data-m="statsGame" data-gid="${esc(a.game_id)}"><span class="mysg-pl">${a.score > b.score ? '✅' : a.score < b.score ? '❌' : '='}</span><span class="mysg-t"><b>${fmtDay(a.created_at)}</b><small>${MODE_NAME[a.extras?.mode] || 'Spiel'}${a.won ? ' · 🏆 ' + esc(myName) : b.won ? ' · 🏆 ' + esc(oName) : ''}</small></span><span class="mysg-s"><b>${fmtN(a.score)} : ${fmtN(b.score)}</b><small>Punkte</small></span><i>›</i></button>`).join('')}</div>
  </div>`;
}
// v2.19.1 (Alp): Waffen-Vitrine in der Spielerkarte – alle Waffen des Spielers mit ihrer Stufe
const DEMO_VIT = [{ item_id: 'ding:regenbogenklinge', plus: 8 }, { item_id: 'ding:donnerhammer', plus: 6 }, { item_id: 'ding:laser-lila', plus: 4 }, { item_id: 'ding:katana', plus: 2 }, { item_id: 'ding:gummihuhn', plus: 0 }, { item_id: 'ding:bumerang', plus: 0 }];
function vitrineHtml(pid) {
  modal.vit = modal.vit || {};
  if (!(pid in modal.vit)) {
    modal.vit[pid] = null;
    if (DEMO) modal.vit[pid] = DEMO_VIT;
    else sb.rpc('shop_vitrine', { p_user: pid }).then(({ data, error }) => { if (!modal?.vit) return; modal.vit[pid] = error ? [] : (data || []); render(); }, () => {});
  }
  // v2.23 (Alp: „Waffen-Vitrine sollte nur 3 Waffen präsentieren“): die drei stärksten (Stufe, dann Seltenheit)
  const RK = { mythisch: 5, legendaer: 4, episch: 3, selten: 2, gewoehnlich: 1 };
  const list = (modal.vit[pid] || []).filter((x) => BOX_ITEMS[x.item_id]).sort((a, b) => (b.plus || 0) - (a.plus || 0) || (RK[BOX_ITEMS[b.item_id].rarity] || 0) - (RK[BOX_ITEMS[a.item_id].rarity] || 0)).slice(0, 3);
  if (!list.length) return '';
  return `<h3>⚔️ Waffen-Vitrine <small>Top 3</small></h3><div class="mys-vit">${list.map((x) => `<span class="vit r-${BOX_ITEMS[x.item_id].rarity}" title="${esc(BOX_ITEMS[x.item_id].name)}"><svg viewBox="62 16 68 146" aria-hidden="true">${dingArt(x.item_id)}</svg>${x.plus ? `<b>${x.plus > ENH.shown ? '+?' : '+' + x.plus}</b>` : ''}<small>${esc(BOX_ITEMS[x.item_id].name)}</small></span>`).join('')}</div>`;
}
function myStatsBody(all, pid) {
  if (!all) return '<p class="mtext">Lädt …</p>';
  if (modal.gid) return gameDetailBody(all, modal.gid, pid);
  if (modal.duel) return duelBody(all, pid, modal.duel);
  // v2.23 (Alp: „Statistiken müssen pro Modus gesondert sein“): Umschalter Alle / Klassisch / Turbo / Börse / Zu zweit
  const rowsAll = all.filter((r) => r.player_id === pid);
  const sm = modal.statMode && MODE_NAME[modal.statMode] ? modal.statMode : null;
  const rows = sm ? rowsAll.filter((r) => (r.extras?.mode || 'klassisch') === sm) : rowsAll;
  const modeBar = `<div class="mys-who mys-modes">${[['', 'Alle'], ...Object.entries(MODE_NAME)].map(([k, l]) => { const c = k ? rowsAll.filter((r) => (r.extras?.mode || 'klassisch') === k).length : rowsAll.length; return `<button type="button" class="${(sm || '') === k ? 'on' : ''}" data-m="statMode" data-v="${k}">${esc(l)} <small>${c}</small></button>`; }).join('')}</div>`;
  const people = new Map(); all.forEach((r) => { if (!people.has(r.player_id)) people.set(r.player_id, r.name); });
  const pick = `<div class="mys-who">${[...people.entries()].sort((a, b) => (a[0] === me?.id ? -1 : b[0] === me?.id ? 1 : a[1].localeCompare(b[1]))).map(([id, n]) => `<button type="button" class="${id === pid ? 'on' : ''}" data-m="statsOf" data-pid="${esc(id)}">${id === me?.id ? 'Ich' : esc(n)}</button>`).join('')}</div>`;
  if (!rows.length) return pick + modeBar + (sm ? `<p class="mtext">Noch keine fertigen Spiele in „${esc(MODE_NAME[sm])}“.</p>` : '<p class="mtext">Noch keine fertigen Spiele. Nach dem ersten Spielende steht hier die Statistik.</p>');
  const n = rows.length; const wins = rows.filter((r) => r.won).length;
  const avg = (k) => Math.round(rows.reduce((a, r) => a + (r[k] || 0), 0) / n * (k === 'quartets' ? 10 : 1)) / (k === 'quartets' ? 10 : 1);
  const best = Math.max(...rows.map((r) => r.score));
  const ex = rows.map((r) => r.extras).filter(Boolean);
  const sumX = (k) => ex.reduce((a, e) => a + (Number(e[k]) || 0), 0);
  const count = {}; ex.forEach((e) => (e.animals || []).forEach((a) => { count[a] = (count[a] || 0) + 1; }));
  const fav = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
  const buy = ex.map((e) => e.maxBuy).filter(Boolean).sort((a, b) => b.amount - a.amount)[0];
  const deal = ex.map((e) => e.bestDeal).filter(Boolean).sort((a, b) => b.gain - a.gain)[0];
  const tw = sumX('tradesWon'); const tl = sumX('tradesLost');
  const aname = (id) => ANIMALS.find((a) => a.id === id)?.name || id;
  // Serien (neueste zuerst)
  let cur = 0; for (const r of rows) { if (r.won) cur += 1; else break; }
  let top = 0, run = 0; [...rows].reverse().forEach((r) => { run = r.won ? run + 1 : 0; top = Math.max(top, run); });
  // Rivalen: in gemeinsamen Spielen – wer hatte mehr Punkte?
  const byGame = new Map(); all.forEach((r) => { if (!byGame.has(r.game_id)) byGame.set(r.game_id, []); byGame.get(r.game_id).push(r); });
  const riv = new Map();
  rows.forEach((mine) => (byGame.get(mine.game_id) || []).forEach((o) => { if (o.player_id === pid) return; const x = riv.get(o.player_id) || { id: o.player_id, name: o.name, w: 0, l: 0 }; if (mine.score > o.score) x.w += 1; else if (mine.score < o.score) x.l += 1; riv.set(o.player_id, x); }));
  const rivals = [...riv.values()].sort((a, b) => (b.w + b.l) - (a.w + a.l)).slice(0, 4);
  const fear = [...riv.values()].filter((x) => x.w + x.l >= 2 && x.l > x.w).sort((a, b) => (b.l - b.w) - (a.l - a.w))[0];
  const prey = [...riv.values()].filter((x) => x.w + x.l >= 2 && x.w > x.l).sort((a, b) => (b.w - b.l) - (a.w - a.l))[0];
  // Spielarten
  const modes = {}; rows.forEach((r) => { const m = r.extras?.mode; if (!m) return; const x = modes[m] || (modes[m] = { g: 0, w: 0 }); x.g += 1; x.w += r.won ? 1 : 0; });
  const titles = (shopTitles.get(pid) || []).filter((t) => TITLE_NAME[t]);
  const buys = sumX('buys'); const spent = sumX('spent');
  const last = rows.slice(0, 12).reverse();
  const fact = (icon, label, val, sub = '') => `<div>${icon}<span><small>${label}</small><b>${val}</b>${sub ? `<em>${sub}</em>` : ''}</span></div>`;
  const ico = (t) => `<span class="mysvs">${t}</span>`;
  // v2.18.5 (Alp: „Profil zeigt den Avatar mit seiner Waffe, Statistik sauber mit den wichtigsten Zahlen“): Spielerkarte – Figur links, Zahlen rechts
  const fitOf = pid === me?.id ? myFit() : shopOutfits.get(pid); const avOf = pid === me?.id ? shopMe.active : shopAvatars.get(pid);
  const wId = fitOf?.ding; const wPl = wId ? Number(fitOf?.plus?.[wId]) || 0 : 0;
  const figHtml = avOf ? `<div class="mys-fig">${shopAvatarFull(avOf, 'mys-full', fitOf)}${wId ? `<span class="mys-w r-${BOX_ITEMS[wId]?.rarity || ''}">⚔️ ${esc(BOX_ITEMS[wId]?.name || '')}${wPl ? ` <b>${wPl > ENH.shown ? '+?' : '+' + wPl}</b>` : ''}</span>` : ''}</div>` : '';
  return `${pick}${modeBar}<div class="mys">
    <div class="mys-top${figHtml ? ' withfig' : ''}">${figHtml}<div class="mys-right">
    ${titles.length ? `<div class="mys-badges">${titles.map((t) => `<span>${TITLE_NAME[t][0]} ${TITLE_NAME[t][1]}</span>`).join('')}</div>` : ''}
    <div class="mysnums">
      <div><b>${n}</b><small>Spiele</small></div><div><b>${wins}</b><small>Siege</small></div><div><b>${Math.round((wins / n) * 100)} %</b><small>Quote</small></div>
      <div><b>${best}</b><small>Rekord</small></div><div><b>${avg('score')}</b><small>Ø Punkte</small></div><div><b>${String(avg('quartets')).replace('.', ',')}</b><small>Ø Quartette</small></div>
    </div></div></div>
    ${vitrineHtml(pid)}
    <h3>Letzte Spiele</h3>
    <div class="myslast">${last.map((r) => `<button type="button" class="${r.won ? 'w' : ''}" data-m="statsGame" data-gid="${esc(r.game_id)}" title="${r.score} Punkte – antippen für Details"><i style="height:${Math.max(8, Math.round((r.score / best) * 46))}px"></i><small>${r.won ? '🏆' : ''}</small></button>`).join('')}</div>
    <div class="mysfacts">
      ${fact(ico('🔥'), 'Siegesserie', `${cur} aktuell`, `Rekord: ${top} in Folge`)}
      ${ex.length ? fact(ico('⇄'), 'Kuhhandel', tw + tl ? `${Math.round((tw / (tw + tl)) * 100)} % gewonnen` : '–', `${tw} gewonnen · ${tl} verloren`) : ''}
      ${fav ? fact(miniCard(fav[0]), 'Lieblingstier', esc(aname(fav[0])), `${fav[1]}× als Quartett`) : ''}
      ${buy ? fact(miniCard(buy.animal), 'Teuerster Kauf', `${esc(aname(buy.animal))} für ${buy.amount}`) : ''}
      ${deal ? fact(miniCard(deal.animal), 'Bestes Schnäppchen', `${esc(aname(deal.animal))} für ${deal.amount}`, `${deal.gain} unter Wert`) : ''}
      ${buys ? fact(ico('🛍️'), 'Ø Preis pro Tier', Math.round(spent / buys), `${buys} Tiere ersteigert`) : ''}
      ${ex.length ? fact(ico('🐀'), 'Ratten', String(Math.round((sumX('ratsTaken') / ex.length) * 10) / 10).replace('.', ',') + ' pro Spiel', `${sumX('ratsTaken')} insgesamt`) : ''}
      ${ex.length ? fact(ico('⭐'), 'Spezialkarten', sumX('specialsWon'), sumX('bluffZeros') ? `${sumX('bluffZeros')} Bluff-Nullen im Kuhhandel` : '') : ''}
      ${sumX('tradeN') ? fact(ico('⚖️'), 'Ø Kuhhandel-Differenz', `${Math.round(sumX('tradePaid') / sumX('tradeN'))} Taler`, `pro gewonnenem Kuhhandel · ${sumX('freeTrades')}× für 0`) : ''}
      ${sumX('buys') || sumX('freebies') ? fact(ico('🏷️'), 'Günstig / umsonst', `${sumX('cheapBuys')}× unter Wert · ${sumX('freebies')}× umsonst`, sumX('overpaid') ? `${sumX('overpaid')} Taler zu viel bezahlt (kein Wechselgeld)` : '') : ''}
      ${sumX('closeLosses') ? fact(ico('🌧️'), 'Knapp verloren', `${sumX('closeLosses')}×`, 'Kuhhandel mit höchstens 10 Unterschied') : ''}
      ${sumX('bids') ? fact(ico('🔨'), 'Gebote', `${sumX('bids')} insgesamt`, `Ø ${Math.round(sumX('bids') / ex.length)} pro Spiel`) : ''}
      ${Object.keys(modes).length ? fact(ico('🎲'), 'Nach Spielart', Object.entries(modes).map(([m, x]) => `${MODE_NAME[m] || m} ${x.w}/${x.g}`).join(' · ')) : ''}
    </div>
    <h3>Alle Spiele <small>(antippen für Ergebnis &amp; Highlights)</small></h3>
    <div class="mysgames">${rows.slice(0, modal.showAll ? 500 : 15).map((r) => { const g = byGame.get(r.game_id) || [r]; const place = 1 + g.filter((o) => o.score > r.score).length;
      return `<button type="button" class="mysg ${r.won ? 'w' : ''}" data-m="statsGame" data-gid="${esc(r.game_id)}"><span class="mysg-pl">${r.won ? '🏆' : `${place}.`}</span><span class="mysg-t"><b>${fmtDay(r.created_at)}</b><small>${MODE_NAME[r.extras?.mode] || 'Spiel'} · ${g.length} Spieler · ${g.filter((o) => o.player_id !== pid).map((o) => esc(o.name)).join(', ')}</small></span><span class="mysg-an">${(r.extras?.animals || []).slice(0, 5).map((a) => miniCard(a)).join('')}</span><span class="mysg-s"><b>${r.score.toLocaleString('de-DE')}</b><small>Punkte</small></span><i>›</i></button>`; }).join('')}</div>
    ${rows.length > 15 && !modal.showAll ? `<button type="button" class="abtn mysmore" data-m="statsAll">Alle ${rows.length} Spiele zeigen</button>` : ''}
    ${trendHtml(rows, all)}
    ${rivals.length ? `<h3>Rivalen <small>(wer hatte mehr Punkte · antippen für das Duell)</small></h3><div class="mys-riv">${rivals.map((x) => `<button type="button" class="${x.w > x.l ? 'up' : x.w < x.l ? 'down' : ''}" data-m="statsDuel" data-pid="${esc(x.id)}" title="Duell-Bilanz ansehen"><b>${esc(x.name)}</b><span>${x.w} : ${x.l}</span><i>›</i></button>`).join('')}
      ${fear ? `<div class="tag">😱 Angstgegner: <b>${esc(fear.name)}</b></div>` : ''}${prey ? `<div class="tag">😈 Lieblingsopfer: <b>${esc(prey.name)}</b></div>` : ''}</div>` : ''}
    ${ex.length < n || !rows.some((r) => r.extras?.buys !== undefined) ? `<p class="tnote">Manche Werte (Schnäppchen, Ø Preis, Spielart) werden erst seit v1.8 gezählt.</p>` : ''}
  </div>`;
}

async function afterLogin() {
  ui.screen = 'start';
  sb.rpc('is_admin').then(({ data }) => { if (data === true) { ui.isAdmin = true; if (store.get('kh_perfhud') === '1') setPerfHud(true); render(); } }, () => {});
  const autoTest = store.get('kh_dbg_autostart'); // Testspiel aus dem Admin-Bereich (nach dem Neuladen)
  if (autoTest && DEBUG) { store.del('kh_dbg_autostart'); const [n, m] = String(autoTest).split(':'); return startLocalGame(Number(n), m === 'boerse' ? { boerse: true } : null); } // v2.58: „3:boerse“ = Börsen-Chaos
  watchLobby();
  loadProfiles([me.id]);
  const join = params.get('join');
  if (join) return joinByCode(join);
  const saved = store.get('kh_game');
  if (saved) {
    const { data, error } = await sb.from('games').select('*').eq('id', saved).maybeSingle();
    if (data && data.players.some((p) => p.id === me.id)) { showGame(data); return watchRoom(data.id); }
    if (!error) store.del('kh_game'); // nur vergessen, wenn das Spiel wirklich weg ist
  }
  openStart();
}


// Gemeinsame Uhr: Abstand zur Server-Uhr messen, damit der Countdown auf allen Geräten gleich läuft
async function syncClock() {
  try {
    const t0 = Date.now();
    const { data, error } = await sb.rpc('server_now');
    const t1 = Date.now();
    if (error || !data) return; // Funktion fehlt: dann eigene Uhr benutzen
    clockOffset = Date.parse(data) + (t1 - t0) / 2 - t1;
  } catch { /* egal, eigene Uhr */ }
}

async function loadGames() {
  const since = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(); // nur Spiele der letzten 3 Stunden
  const { data, error } = await sb.from('games')
    .select('id, code, host, status, players, created_at, state')
    .eq('status', 'lobby').gte('created_at', since)
    .order('created_at', { ascending: false }).limit(30);
  if (error) { ui.error = 'Spiele konnten nicht geladen werden.'; return; }
  ui.games = data;
  // Laufende Spiele, in denen ich sitze (z. B. nach „Spiel verlassen“ oder Handywechsel)
  const recent = new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString();
  const mine = await sb.from('games')
    .select('id, code, host, status, players, updated_at, state')
    .eq('status', 'playing').gte('updated_at', recent)
    .contains('players', [{ id: me.id }])
    .order('updated_at', { ascending: false }).limit(5);
  ui.myGames = mine.data || [];
}

function watchLobby() {
  if (lobbyChannel) return;
  lobbyChannel = sb.channel('lobby')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'games' }, async () => {
      if (ui.screen !== 'start') return;
      await loadGames();
      render();
    })
    .subscribe();
}

function watchRoom(id) {
  if (roomChannel) sb.removeChannel(roomChannel);
  roomChannel = sb.channel('game-' + id, { config: { presence: { key: seatIn(ui.game) } } })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'games', filter: `id=eq.${id}` }, (payload) => {
      if (payload.eventType === 'DELETE') {
        // Supabase meldet Löschungen ALLER Spiele – nur reagieren, wenn wirklich unser Spiel weg ist
        if (payload.old?.id !== id) return;
        store.del('kh_game');
        openStart();
        toastRoom('Das Spiel wurde geschlossen.'); // v2.35.5 (Nico): Hinweis verschwindet nach 3 s wieder (blieb vorher stehen)
        return;
      }
      dbg.lastSync = Date.now();
      if (payload.new?.updated_at && payload.new.version > (ui.game?.version || 0)) hudSync(Date.now() - Date.parse(payload.new.updated_at)); // v2.32: ungefähr (Uhren der Handys)
      showGame(payload.new);
    })
    .on('broadcast', { event: 'nudge' }, ({ payload }) => gotNudge(payload))
    .on('broadcast', { event: 'outfit' }, ({ payload }) => { // v2.18.5: Mitspieler hat im Spiel die Waffe gewechselt
      const ids = [...(ui.game?.state?.players?.map((p) => p.id) || []), ...(ui.game?.players?.map((p) => p.id) || [])]; // v2.31: auch im Warteraum
      if (!payload || typeof payload.uid !== 'string' || !ids.includes(payload.uid) || payload.uid === me?.id || !payload.outfit || typeof payload.outfit !== 'object') return;
      const o = {}; for (const k of ['kopf', 'brust', 'beine', 'ding']) if (typeof payload.outfit[k] === 'string' && BOX_ITEMS[payload.outfit[k]]) o[k] = payload.outfit[k];
      if (payload.outfit.plus && typeof payload.outfit.plus === 'object') { const pl = {}; for (const [k, n] of Object.entries(payload.outfit.plus)) if (BOX_ITEMS[k] && Number(n) >= 1 && Number(n) <= 10) pl[k] = Number(n); if (Object.keys(pl).length) o.plus = pl; }
      shopOutfits.set(payload.uid, o); render(); })
    .on('broadcast', { event: 'scene' }, ({ payload }) => {
      const ids = ui.game?.state?.players?.map((p) => p.id) || [];
      if (!payload || !SCENE_OK.includes(payload.kind) || !ids.includes(payload.from)) return;
      if (payload.to != null && (!ids.includes(payload.to) || payload.to === payload.from)) return;
      if (payload.partner != null && (!ids.includes(payload.partner) || payload.partner === payload.from || payload.partner === payload.to)) return;
      const last = sceneFromSeen.get(payload.from) || 0;
      if (Date.now() - last < 4000) return; // höchstens alle 4 s eine Szene pro Spieler
      sceneFromSeen.set(payload.from, Date.now());
      const isW = ['waffe', 'waffe2', 'spezial', 'flaeche'].includes(payload.kind);
      const wx = isW && /^ding:[a-z0-9-]+$/.test(String(payload.ding || '')) && BOX_ITEMS[payload.ding] ? /* v2.23 Fix (Alp: „die anderen sehen meine Attacken nicht“): Waffen mit Bindestrich/Ziffer (laser2-blau …) wurden verworfen */ { lvl: Math.max(0, Math.min(10, Number(payload.lvl) | 0)), ding: payload.ding, k: Math.max(.6, Math.min(1.45, Number(payload.k) || 1)) } : {};
      if (isW && !wx.ding) return;
      showScene({ kind: payload.kind, from: payload.from, to: payload.to || null, partner: payload.partner || null, seed: Number(payload.seed) || 0, ...wx });
    })
    .on('broadcast', { event: 'punch' }, ({ payload }) => {
      const ids = ui.game?.state?.players?.map((p) => p.id) || [];
      if (!payload || !ids.includes(payload.from) || !ids.includes(payload.to) || payload.from === payload.to) return;
      showPunch(payload.from, payload.to);
    })
    // v0.86 Buzzer: sofort allen zeigen, wer bei welcher Zahl gedrückt hat (schneller als der gespeicherte Spielstand)
    .on('broadcast', { event: 'rps' }, ({ payload }) => rpsGot(payload))
    .on('broadcast', { event: 'buzz' }, ({ payload }) => {
      const sp = ui.game?.state?.special;
      if (!payload || !sp || payload.startsAt !== sp.startsAt || !ui.game.state.players.some((p) => p.id === payload.seat) || !(payload.n >= 1 && payload.n <= 10)) return;
      if (!buzzHint || buzzHint.startsAt !== sp.startsAt || payload.n > buzzHint.n) { buzzHint = { seat: payload.seat, n: payload.n, startsAt: sp.startsAt }; render(); }
    })
    .on('broadcast', { event: 'react' }, ({ payload }) => {
      if (!payload?.seat || !(REACTIONS.includes(payload.text) || SAYING_TEXTS.includes(payload.text) || REACT_EMOJI.includes(payload.text) || (payload.text && customSayings.get(userOfSeat(payload.seat)) === payload.text))) return;
      const to = typeof payload.to === 'string' && ui.game?.state?.players?.some((p) => p.id === payload.to) ? payload.to : null;
      showReaction(payload.seat, payload.text, to);
    })
    .on('presence', { event: 'sync' }, () => {
      const ps = roomChannel.presenceState();
      const before = online;
      online = new Set(Object.keys(ps));
      if (before && [...online].some((k) => !before.has(k)) && Date.now() - outfitSentAt > 1500) setTimeout(sendMyOutfit, 300 + Math.random() * 700); // v2.31: Neuer am Tisch → er bekommt meine Ausrüstung
      versions = Object.fromEntries(Object.entries(ps).map(([k, arr]) => [k, arr?.[0]?.v || '0.0.0']));
      const t = Date.now();
      for (const p of ui.game?.players || []) {
        const seat = p.seat || p.id;
        if (online.has(seat)) delete offlineSince[seat];
        else if (!offlineSince[seat]) offlineSince[seat] = t;
      }
      if (ui.screen === 'playing' || ui.screen === 'room') render();
    })
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') { roomChannel.track({ name: me.name, v: APP_VERSION }); sendMyOutfit(); }
      // Verbindung weg (z. B. Handy im Standby): Stand neu laden und neu verbinden
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') scheduleResync();
    });
}

// Erst nach 15 Sekunden ohne Verbindung als „offline“ anzeigen (kurze Aussetzer ignorieren)
function onlineForDisplay() {
  if (!online || !ui.game) return null;
  const t = Date.now();
  return new Set(ui.game.players.map((p) => p.seat || p.id).filter((id) => !(offlineSince[id] && t - offlineSince[id] > 15000)));
}

// ---------- Verbindung: nach Standby / Netzwechsel neu abgleichen ----------

let resyncTimer = null;
function scheduleResync() {
  clearTimeout(resyncTimer);
  resyncTimer = setTimeout(resync, 1500);
}

async function resync() {
  if (!sb || DEMO || ui.game?.local) return;
  const id = ui.game?.id || store.get('kh_game');
  if (ui.screen === 'start' || !id) { await loadGames(); return render(); }
  const { data, error } = await sb.from('games').select('*').eq('id', id).maybeSingle();
  if (error) { logError(`Abgleich: ${error.message}`); return scheduleResync(); } // keine Verbindung: später nochmal versuchen, NICHT rauswerfen
  if (!data) { store.del('kh_game'); return openStart(); }
  dbg.lastSync = Date.now();
  const changed = !ui.game || ui.game.id !== data.id || ui.game.version !== data.version || ui.game.status !== data.status;
  if (changed && !busy) { ui.game = null; showGame(data); } else if (ui.screen === 'playing') render(); // Offline-Anzeige aktualisieren
  if (!roomChannel || roomChannel.state === 'closed' || roomChannel.state === 'errored') watchRoom(id);
}

document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') resync(); });
window.addEventListener('online', resync);
// Sicherheitsnetz: im Warteraum und im Spiel alle 3 Sekunden abgleichen, auch wenn die Live-Verbindung hakt
setInterval(() => { if ((ui.screen === 'playing' || ui.screen === 'room') && document.visibilityState === 'visible') resync(); }, 3000);

// v2.52 Zug zurück: Admin nimmt eine Aktion zurück (Server stellt den Stand davor wieder her)
async function adminUndo(id) {
  if (!id) return;
  if (DEMO) return toast('⏪ Zug zurückgenommen – noch 3 Schritte möglich.');
  const { data, error } = await sb.rpc('admin_undo', { p_game: id });
  if (error) return toast(`Zurück hat nicht geklappt: ${error.message}`);
  if (data < 0) return toast('Kein Zug mehr zum Zurücknehmen.');
  toast(`⏪ Zug zurückgenommen – noch ${data} ${data === 1 ? 'Schritt' : 'Schritte'} möglich.`);
  if (modal && modal.kind === 'admin') loadAdmin();
  resync();
}
// alle Spieler: kurzer Hinweis, wenn der Admin zurückgespult hat
let undoSeen = null;
function noteUndo(g) {
  const at = g?.state?.undone?.at;
  if (!at || at === undoSeen) return;
  const neu = undoSeen !== null || Date.now() - at < 15000;
  undoSeen = at;
  if (neu && g.status === 'playing') toast('⏪ Admin hat einen Zug zurückgenommen');
}

// v2.4: Admin hat das Spiel pausiert → Abdeckung, bis es weitergeht.
// v2.60 (Alp): in der Pause bleiben Einstellungen (Ton, Aussehen, Regeln) und für Admins der Admin-Teil bedienbar – nur der Tisch ist gesperrt.
function pauseInner(g) {
  const adm = !!ui.isAdmin || !!g.local;
  return `<div><b>⏸ Pause</b><span>${g.local ? 'Testspiel angehalten.' : 'Ein Admin hat das Spiel angehalten.'}<br>Gleich geht es weiter – deine Zeit läuft nicht ab.</span>
    ${adm ? '<button type="button" class="pill pill-red" data-p="resume">▶ Fortsetzen</button>' : ''}
    <div class="pzrow"><button type="button" class="pill pill-white pill-small" data-p="m:sound">🔊 Ton</button><button type="button" class="pill pill-white pill-small" data-p="m:design">🎨 Aussehen</button><button type="button" class="pill pill-white pill-small" data-p="m:rules">📖 Regeln</button></div>
    ${adm ? `<div class="pzrow adm"><button type="button" class="pill pill-small ${ui.pzUndoAsk ? 'pill-red' : 'pill-white'}" data-p="undo">${ui.pzUndoAsk ? '⏪ Wirklich? Nochmal tippen' : '⏪ Zug zurück'}</button><button type="button" class="pill pill-white pill-small" data-p="hud">📊 Leistungsanzeige: ${hudOn() ? 'an' : 'aus'}</button>${ui.isAdmin && !g.local ? `<button type="button" class="pill pill-white pill-small" data-p="measure">📈 Messen: ${flags.perf ? 'an' : 'aus'}</button>` : ''}</div>` : ''}
  </div>`;
}
function syncPause(g) {
  let el = document.getElementById('pauseov');
  if (g && g.paused_at && g.status === 'playing') {
    if (!el) {
      el = document.createElement('div'); el.id = 'pauseov';
      el.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-p]'); if (!b || !ui.game) return; const k = b.dataset.p;
        if (k.startsWith('m:')) return openModal(k.slice(2));
        if (k === 'hud') { const on = !hudOn(); store.set('kh_perfhud', on ? '1' : ''); setPerfHud(on); return syncPause(ui.game); }
        if (k === 'measure') { await setFlag('perf', { on: !flags.perf }); return syncPause(ui.game); }
        if (k === 'undo') { if (!ui.pzUndoAsk) { ui.pzUndoAsk = true; syncPause(ui.game); setTimeout(() => { ui.pzUndoAsk = false; if (ui.game) syncPause(ui.game); }, 4000); return; } ui.pzUndoAsk = false; if (ui.game.local) { const lp = ui.game.paused_at; localUndo(); ui.game = { ...ui.game, paused_at: lp }; } else await adminUndo(ui.game.id); return syncPause(ui.game); }
        if (k === 'resume') { if (ui.game.local) return localPause(false); b.disabled = true; const { error } = await sb.rpc('admin_resume_game', { p_game: ui.game.id }); if (error) { b.disabled = false; toast(`Hat nicht geklappt: ${error.message}`); } }
      });
      document.body.appendChild(el);
    }
    const h = pauseInner(g); if (el.dataset.h !== h) { el.innerHTML = h; el.dataset.h = h; }
  } else if (el) el.remove();
}
function showGame(g) {
  if (ui.game && ui.game.id === g.id && (g.version < ui.game.version || (ui.game.pending && g.version <= ui.game.version))) return; // veraltete Meldung (v2.31: auch nicht über den gerade gezeigten eigenen Zug)
  if (g.status === 'lobby' && !g.local && !DEMO && !g.players.some((p) => p.id === me.id)) {
    store.del('kh_game');
    ui.error = 'Du wurdest aus dem Warteraum entfernt.';
    if (roomChannel) { sb.removeChannel(roomChannel); roomChannel = null; }
    return openStart();
  }
  loadProfiles(g.players.map((p) => p.id));
  if (!ui.game || ui.game.id !== g.id || ui.game.status !== g.status) refreshOutfits(g.players.map((p) => p.id), g.status === 'ended'); // v2.34.1: zur Siegerehrung immer frisch (Waffe + Stufe des Siegers); v2.31: neuer Tisch / Partie startet → Ausrüstung frisch
  noteUndo(g); // v2.52
  ui.game = g; syncPause(g);
  ui.screen = g.status === 'lobby' ? 'room' : 'playing';
  render();
}

const randomCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');

async function onCreate(settings = null) {
  ui.error = '';
  const st = settings && Object.keys(settings).length ? { state: { settings } } : {}; // v0.73: Modus + Einstellungen gleich mitgeben
  const { data, error } = await sb.from('games')
    .insert({ code: randomCode(), host: me.id, players: [{ id: me.id, name: me.name }], ...st })
    .select().single();
  if (error) { ui.error = 'Spiel konnte nicht erstellt werden.'; logError(`Erstellen: ${error.message}`); return render(); }
  enterRoom(data);
}

async function onJoin(id) {
  ui.error = '';
  const { data, error } = await sb.rpc('join_game', { p_game: id, p_name: me.name });
  if (error) { ui.error = error.message || 'Beitreten hat nicht geklappt.'; await loadGames(); return render(); }
  enterRoom(data);
}

function enterRoom(g) {
  store.set('kh_game', g.id);
  ui.game = null;
  showGame(g);
  watchRoom(g.id);
}

async function onLeave() {
  const id = ui.game.id;
  store.del('kh_game');
  if (roomChannel) { sb.removeChannel(roomChannel); roomChannel = null; }
  await sb.rpc('leave_game', { p_game: id });
  openStart();
}

async function onStart() {
  const g = ui.game;
  ui.error = '';
  const state = createGame({ players: g.players.map((p) => ({ id: p.seat || p.id, name: p.name })), seed: Math.floor(Math.random() * 2 ** 31), settings: g.state?.settings || null, startRps: true, now: now() });
  state.minVersion = APP_VERSION;
  const { data, error } = await sb.from('games')
    .update({ status: 'playing', state, version: g.version + 1, updated_at: new Date().toISOString() })
    .eq('id', g.id).eq('version', g.version)
    .select().single();
  if (error) { ui.error = 'Start hat nicht geklappt – bitte nochmal versuchen.'; return render(); }
  showGame(data);
}

async function openStart() {
  if (sb && !DEMO) sb.rpc('cleanup_old_games').then(() => {}, () => {}); // alte Spiele löschen (still)
  ui.screen = 'start';
  ui.game = null;
  await loadGames();
  render();
}

// ---------- Revanche ----------

// Revanche: wer im letzten Spiel die wenigsten Punkte hatte, fängt an
function loserStarts(state, old) {
  try {
    const sc = scores(old).sort((a, b) => a.score - b.score);
    const i = state.players.findIndex((p) => p.id === sc[0]?.id);
    if (i >= 0) state.turn = i;
  } catch { /* dann eben wie immer */ }
}
async function onRematch() {
  const g = ui.game;
  if (g.local) {
    const players = g.state.players.map((p) => ({ id: p.id, name: p.name }));
    const state = createGame({ players, seed: Math.floor(Math.random() * 2 ** 31), settings: g.state.settings || null, startRps: true, now: now() });
    loserStarts(state, g.state);
    Object.keys(gameLocal).forEach((k) => delete gameLocal[k]);
    ui.game = { ...g, version: 0, status: 'playing', state };
    return render();
  }
  // Gibt es schon eine Revanche? Dann einfach beitreten
  const goTo = async (id) => {
    for (let i = 0; i < 5; i++) {
      const { data } = await sb.from('games').select('*').eq('id', id).maybeSingle();
      if (data) { gameLocal.menu = false; return enterRoom(data); }
      await new Promise((r) => setTimeout(r, 800));
    }
    toast('Revanche nicht gefunden – bitte nochmal tippen.');
  };
  if (g.state.rematchId) return goTo(g.state.rematchId);
  const newId = crypto.randomUUID();
  // Erst im alten Spiel eintragen (wer zuerst tippt, gewinnt) – dann neues Spiel anlegen
  const { data: claimed } = await sb.from('games')
    .update({ state: { ...g.state, rematchId: newId }, version: g.version + 1, updated_at: new Date().toISOString() })
    .eq('id', g.id).eq('version', g.version).select();
  if (!claimed || !claimed.length) {
    const fresh = await sb.from('games').select('*').eq('id', g.id).single();
    if (fresh.data?.state?.rematchId) return goTo(fresh.data.state.rematchId);
    return toast('Hat nicht geklappt – bitte nochmal tippen.');
  }
  const players = g.players.map((p) => ({ id: p.id, name: p.name }));
  const state = createGame({ players, seed: Math.floor(Math.random() * 2 ** 31), settings: g.state.settings || null, startRps: true, now: now() });
  loserStarts(state, g.state);
  state.minVersion = APP_VERSION;
  // v0.55: Revanche über die Server-Funktion (prüft: nur nach Spielende, nur dieselben Spieler).
  // Solange das v0.55-SQL noch nicht eingespielt ist, gibt es die Funktion nicht → wie bisher direkt anlegen.
  let { data, error } = await sb.rpc('create_rematch', { p_from: g.id, p_id: newId, p_code: randomCode(), p_players: players, p_state: state });
  if (error && (error.code === 'PGRST202' || /create_rematch/.test(error.message || ''))) {
    ({ data, error } = await sb.from('games')
      .insert({ id: newId, code: randomCode(), host: me.id, status: 'playing', players, state, version: 1 })
      .select().single());
  }
  if (error) { logError(`Revanche: ${error.message}`); return toast('Revanche konnte nicht starten.'); }
  enterRoom(data);
}

// ---------- Fenster: Regeln, Installieren, Wiedereinstieg ----------

// v0.80 (Alp) „Mein Profil“: Figur, alles Gekaufte, Kurz-Statistik und Konto an einem Ort
function profileBody() {
  const pr = profiles.get(me.id) || {};
  const shopOk = shopMe.state === 'ok';
  const active = shopOk ? shopMe.active : shopAvatars.get(me.id) || null;
  const activeItem = SHOP_AVATARS.find((a) => a.id === active);
  const tab = modal.tab || 'figur';
  const rows = modal.mine;
  const games = rows ? rows.length : null; const wins = rows ? rows.filter((r) => r.won).length : null; const best = rows && rows.length ? Math.max(...rows.map((r) => r.score)) : null;
  const big = activeItem ? `<button type="button" class="pf-big shop" data-m="pfWear" aria-label="Figur anziehen">${shopAvatarFull(activeItem.id, '', myFit())}<span class="pf-wear">👕 Anziehen</span></button>` : `<div class="pf-big">${avatarHtml(me.id, me.name)}</div>`;
  const ownedAv = SHOP_AVATARS.filter((a) => shopMe.owned.has(a.id));
  const ownedSay = SHOP_SAYINGS.filter((x) => shopMe.owned.has(x.id));
  const ownedEmo = SHOP_EMOTES.filter((x) => shopMe.owned.has(x.id) || ui.isAdmin);
  const custom = shopMe.owned.has(SHOP_CUSTOM.id) ? (shopMe.custom || '(noch kein Text)') : null;
  const tabs = [['figur', '🖼️ Profilbild'], ['sachen', '💬 Sprüche & Emotes'], ['konto', '🔑 Konto']];
  let main = '';
  if (tab === 'figur') {
    main = `<h3 class="ph">Profilbild &amp; Grundtier <small>${ownedAv.length} gekauft · antippen zum Wählen</small></h3>
      ${ownedAv.length ? `<div class="pf-avs">${ownedAv.map((a) => `<button type="button" class="pf-av ${a.id === active ? 'on' : ''}" data-m="pfAv" data-v="${esc(a.id)}" aria-pressed="${a.id === active}"><span class="pf-avart">${shopAvatarFull(a.id)}</span><b>${esc(a.name)}</b>${a.id === active ? '<em>✓ trägst du</em>' : ''}</button>`).join('')}</div>` : '<p class="mtext">Noch keine – im Shop gibt es 14 Figuren.</p>'}
      <h3 class="ph">Gratis-Tiere ${active ? '<small>antippen = Shop-Figur ablegen</small>' : ''}</h3>
      <div class="pick-animals">${ANIMALS.map((a) => `<button type="button" class="pa ${!active && pr.animal === a.id ? 'on' : ''}" data-m="animal" data-v="${a.id}" aria-label="${a.name}" style="--bg:${esc(pr.color || '#7FA88A')}">${art(a.id)}</button>`).join('')}</div>
      ${!active ? `<h3 class="ph">Farbe</h3>
      <div class="pick-colors">${PROFILE_COLORS.map((c) => `<button type="button" class="pc ${pr.color === c ? 'on' : ''}" data-m="color" data-v="${c}" aria-label="Farbe" style="background:${c}"></button>`).join('')}</div>` : ''}`;
  } else if (tab === 'sachen') {
    main = `<h3 class="ph">Sprüche <small>${ownedSay.length + (custom ? 1 : 0)} gekauft</small></h3>
      ${custom || ownedSay.length ? `<div class="pf-says">${custom ? `<span class="pf-say own">✏️ ${esc(custom)}</span>` : ''}${ownedSay.map((x) => `<span class="pf-say">${esc(x.text)}</span>`).join('')}</div>` : '<p class="mtext">Noch keine Sprüche – zwei gibt es im Shop gratis.</p>'}
      <h3 class="ph">Emotes <small>${ui.isAdmin ? 'als Admin alle' : `${ownedEmo.length} gekauft`}</small></h3>
      ${ownedEmo.length ? `<div class="pf-emos">${ownedEmo.map((x) => `<div class="pf-emo"><i>${x.icon}</i><b>${esc(x.name)}</b><small>${esc(x.text)}</small></div>`).join('')}</div>` : '<p class="mtext">Noch keine Emotes.</p>'}
      <p class="mtext pf-hint">Sprüche und Emotes setzt du im Spiel ein: deine Figur antippen (💬).</p>`;
  } else {
    main = `<h3 class="ph">Passwort ändern</h3>
      <form id="pw-form" class="pwform">
        <input name="pw" type="password" minlength="6" autocomplete="new-password" placeholder="Neues Passwort (mind. 6 Zeichen)" required>
        <button type="submit" class="pill pill-white pill-small">Speichern</button>
      </form>
      ${modal.pwMsg ? `<div class="${modal.pwOk ? 'okmsg' : 'error'}" role="status">${esc(modal.pwMsg)}</div>` : ''}`;
  }
  return `<h2>🧍 Mein Profil</h2>
    <div class="prof2">
      <aside class="pf-side">
        ${big}
        <strong class="pf-name">${esc(me.name)}</strong>
        <span class="pf-title">${activeItem ? esc(activeItem.name) : `Gratis-Tier · ${esc(ANIMAL_BY_ID[pr.animal]?.name || '–')}`}</span>
        ${shopOk ? `<span class="pf-dub"><i class="dub" aria-hidden="true"></i> ${shopMe.balance} Dublonen</span>` : ''}
        <div class="pf-stats"><span><b>${games ?? '…'}</b>Spiele</span><span><b>${wins ?? '…'}</b>Siege</span><span><b>${best ?? '–'}</b>Rekord</span></div>
        <div class="pf-links"><button type="button" class="pill pill-white pill-small" data-m="pfStats">📊 Statistik</button><button type="button" class="pill pill-white pill-small" data-m="pfShop">🛒 Shop</button></div>
      </aside>
      <div class="pf-main">
        <div class="pf-tabs" role="tablist">${tabs.map(([k, l]) => `<button type="button" role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-m="pfTab" data-v="${k}">${l}</button>`).join('')}</div>
        ${modal.pfErr ? `<div class="error" role="status">${esc(modal.pfErr)}</div>` : ''}
        ${main}
      </div>
    </div>`;
}

let modal = null; // { kind, pin, error }
function openModal(kind) {
  const [k0, sub] = String(kind).split(':'); kind = k0; // v0.80: „rules:boerse“ öffnet die Regeln gleich beim passenden Reiter
  modal = { kind, ...(sub ? { rtab: sub } : {}) };
  gameLocal.menu = false;
  if (kind === 'pin') loadPin();
  if (kind === 'stats') loadStats();
  if (kind === 'mystats') loadMyStats();
  if (kind === 'bugs') loadBugs();
  if (kind === 'kasse') loadKasse();
  if (kind === 'profile') { modal.tab = 'figur'; loadMyStats(); loadShop(); } // v0.80 Mein Profil
  if (kind === 'admin') { modal.tab = 'home'; loadAdmin(); }
  if (kind === 'studio') myReactions(); // v2.41 Sprüche-Liste fürs Studio
  if (kind === 'studio' && sb && !DEMO) sb.from('game_results').select('player_id, name, created_at').order('created_at', { ascending: false }).limit(800).then(({ data }) => { // v2.43 Namen zum Einsprechen: alle, die schon mitgespielt haben
    const m = new Map(); for (const r of data || []) if (r.player_id && !m.has(r.player_id)) m.set(r.player_id, profiles.get(r.player_id)?.name || r.name);
    setPeople([...m].sort((a, b) => String(a[1]).localeCompare(String(b[1]), 'de'))); if (modal?.kind === 'studio') render();
  }, () => {});
  if (kind === 'studio' && sb && !DEMO) refreshVoices(sb).then(render);
  render();
}
async function loadPin() {
  if (!ui.game || ui.game.local) { modal.pin = '—'; return render(); }
  const { data, error } = await sb.rpc('my_pin', { p_game: ui.game.id });
  modal.pin = error ? null : data;
  modal.error = error ? 'PIN konnte nicht geladen werden.' : '';
  render();
}

// v0.80 (Alp) Spielregeln mit Reitern je Spielart – im Spiel öffnet „ⓘ“ direkt die laufende Spielart
// v2.54 (Alp): eine Erklärung je Börsen-Karte – für die Regeln, den neuen Reiter „Börsen-Karten“ und das ⓘ im Warteraum
const NEWS_HELP = {
  rallye: 'Zufall beim Aufdecken: Ein Tier steigt um +30 bis +100 % (meist wenig) – bis Spielende, ohne Obergrenze.',
  crash: 'Zufall beim Aufdecken: Ein Tier fällt um −23 bis −50 % (meist wenig) – genau das Gegenstück zur Rallye (+100 % und danach −50 % = wieder wie vorher).',
  hype: 'Ein Tier ist doppelt so viel wert (×2).',
  blase: 'Ein Tier ist nur noch halb so viel wert (÷2).',
  kapital: 'Wird beim Aufdecken ausgelost: Kapitalerhöhung (eine Karte mehr fürs Quartett), Aktienrückkauf (eine weniger), Rattenplage (+1 Ratte) oder Kammerjäger (−1 Ratte).',
  dividende: 'Jeder bekommt 50 aus der Bank – je eigenem fertigen Quartett (im Team je Team-Quartett). Ohne Quartett gibt es nichts. <b>Danach schüttet jeder Esel die Dividende nochmal aus</b> (zusätzlich zum Esel-Bonus).',
  steuer: 'Jeder gibt seinen höchsten Schein ab (du siehst nur deinen).',
  panik: 'Jeder schiebt einen zufälligen Schein verdeckt nach links. Standardmäßig aus – hier wieder einschaltbar.',
  hektik: 'Die nächsten 3 Versteigerungen laufen nur halb so lang.',
  blind: 'Die nächsten 3 Versteigerungen laufen verdeckt – auch der Auktionator sieht das Tier nicht. Aufgedeckt wird beim Zuschlag.',
  pfaendung: 'Handkarte, <b>kostet deinen Zug</b>: Ein Tier oder eine ⭐ Spezialkarte eines Mitspielers wird versteigert, er bekommt das Geld oder kauft es zum Höchstgebot zurück. Geschützt: nur Ratten und versicherte Quartette. <b>💸 Notverkauf:</b> Damit kannst du auch ein eigenes Tier versteigern – der Höchstbietende zahlt dir.',
  einspruch: 'Handkarte. Wirst du gepfändet oder zum Duell gefordert, fragt das Spiel, ob du sie einsetzt – dann ist der Angriff abgewehrt. Auch gegen jedes Gerücht (egal ob ↑ oder ↓, auch wenn du das Tier nicht hast): Wer zuerst Ja sagt, blockt – das Rad dreht sich nicht.',
  duell: 'Handkarte, <b>kostet deinen Zug</b>: Fordere jemanden um ein Tier, das ihr beide habt. Schnick-Schnack-Schnuck – wer zuerst 3 Runden gewinnt, bekommt 1 Tier des anderen ohne Geld.',
  versicherung: 'Handkarte, <b>kostet keinen Zug</b>: Ein volles Quartett von dir (im Team: eures) ist bis Spielende vor Pfändung und Duell geschützt (🛡️ am Tisch). Kuhhandel bleibt möglich.',
  geruecht: 'Handkarte, <b>kostet keinen Zug</b>: Wähle ein Tier, ein Glücksrad dreht sich für alle. Hast du das Tier, wettest du auf teurer, sonst auf billiger. 60 % in deine Richtung (20–40 %; 5 % Jackpot: ×2 bzw. auf 0), 40 % umgekehrt (5 % Rückschlag). Mitspieler können es mit Einspruch blocken. Liegt ein Tier auf 0, rechnet die nächste Steigerung vom Grundwert.',
};
const NEWS_RULES = NEWS_KINDS.map((k) => [NEWS_LABEL[k][0], NEWS_LABEL[k][1], `${NEWS_DEFAULT[k]}×`, NEWS_HELP[k]]);
const RULE_TABS = [['classic', '🐄 Grundregeln'], ['turbo', '⚡ Turbo'], ['boerse', '📈 Börsen-Chaos'], ['karten', '🃏 Börsen-Karten'], ['duo', '👥 Zu zweit']];
function rulesBody(tab = 'classic') {
  const tabs = `<div class="pf-tabs rtabs" role="tablist">${RULE_TABS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-m="rTab" data-v="${k}">${l}</button>`).join('')}</div>`;
  let body = '';
  if (tab === 'turbo') body = `
  <h3>⚡ Turbo – schnelle Runde</h3><p>Alles wie in den Grundregeln, nur kürzer:</p>
  <ul class="rlist"><li><b>7 Tierarten</b> – ohne Hahn, Gans und Katze (28 Tierkarten).</li><li><b>Versteigerung 6 s</b> statt 10 s (nach jedem Gebot wieder 6 s).</li><li><b>Kuhhandel-Zeit 12 s</b>, wenn sie eingeschaltet ist.</li><li>Nicht zusammen mit Börsen-Chaos oder Zu zweit.</li></ul>`;
  else if (tab === 'boerse') body = `
  <h3>📈 Börsen-Chaos</h3><p>Wie die Grundregeln, dazu liegen <b>18 Börsen-News</b> im Stapel (jede Karte erklärt im Reiter „🃏 Börsen-Karten“). Ihre Rückseite ist schwarz-gold mit Kurve – du siehst also, wenn als Nächstes eine News kommt. Wird eine aufgedeckt, passiert sie sofort für alle, danach deckt der Aufdecker nochmal auf.</p>
  <div class="rnews">${NEWS_RULES.map(([i, n, c, t]) => `<div class="rnew"><i>${i}</i><b>${n} <small>${c}</small></b><span>${t}</span></div>`).join('')}</div>
  <p><b>Kurse</b> rechnen wie an der Börse mal (×2 und danach ÷2 = wieder normal), ohne Obergrenze; nur ein Gerücht kann ein Tier auf 0 bringen – steigt es danach, rechnet das vom Grundwert (+100 % = wieder Grundwert). Der Kurszettel neben dem Stapel zeigt den aktuellen Wert. Auf allen Tierkarten steht der Kurs sofort: alter Wert durchgestrichen, neuer grün (gestiegen) oder rot (gefallen). Gewertet wird mit den Kursen am Spielende; Spezialkarten (250) und Esel-Bonus bleiben gleich.</p>`;
  else if (tab === 'karten') body = `
  <h3>🃏 Börsen-Karten</h3><p>Alle Karten aus Börsen-Chaos. Die Zahl sagt, wie oft sie normalerweise im Stapel liegt (im Warteraum 0–3 einstellbar). <b>Handkarten</b>: Wer eine zieht, zeigt sie kurz allen – danach sehen die anderen nur noch die Anzahl (merken!). Jeder startet zusätzlich mit 1 Einspruch und 1 Gerücht. Höchstens <b>eine Handkarte pro Zug</b>, vor dem Aufdecken bzw. Kuhhandel. 📢 Gerücht und 🛡️ Versicherung sind gratis (danach normal weiter), ⚖️ Pfändung/💸 Notverkauf und ✊ Duell kosten den Zug.</p>
  <div class="rnews">${NEWS_RULES.map(([i, n, c, t]) => `<div class="rnew"><i>${i}</i><b>${n} <small>${c}</small></b><span>${t}</span></div>`).join('')}<div class="rnew"><i>💸</i><b>Notverkauf <small>mit Pfändung</small></b><span>Statt deines Zuges ein eigenes Tier oder eine eigene Spezialkarte (keine Ratte) versteigern: Der Höchstbietende zahlt dir, kein Zurückkaufen, ohne Gebot behältst du es.</span></div></div>`;
  else if (tab === 'duo') body = `
  <h3>👥 Zu zweit (Kuhhandel-Master-Variante)</h3>
<p>Genau 2 Spieler. Statt zu versteigern wird <b>aufgeteilt</b>: Wer dran ist, schaut sich die oberste Karte heimlich an und <b>behält</b> sie – dann bekommt der andere die nächste Karte – oder <b>gibt sie ab</b> und bekommt selbst die nächste. 10 s Bedenkzeit, danach wird automatisch behalten. Die Rückseite der nächsten Karte zeigt, ob ein Tier oder 💰 Geld kommt. Geldscheine (ohne 0er) liegen im Stapel – wer welchen Schein bekommt, sehen beide. Der Esel bringt wie sonst beiden den Esel-Bonus, Ratten und Spezialkarten werden einfach mit aufgeteilt. Statt aufzuteilen darf man auch einen Kuhhandel starten. Ist der Stapel leer, gibt es nur noch Kuhhandel; verzichten beide nacheinander, ist das Spiel vorbei. Wertung wie immer.</p>
  <p><b>✋ Warte, warte, warte!</b> Einmal pro Karte darfst du die Bedenkzeit verlängern.</p>`;
  else body = `
  <h3>Ziel</h3><p>Sammle Quartette (alle 4 Karten einer Tierart). Am Ende zählt: (Summe deiner Quartettwerte + passende Spezialkarten) × Anzahl deiner Quartette. Spezialkarten ohne eigenes Quartett: +250 danach.</p>
  <h3>Karten</h3><div class="rcards">${ANIMALS.map((a) => `<span class="rcard">${miniCard(a.id)}<b>${a.value}</b><small>${a.name}</small></span>`).join('')}</div><p>Dazu 10 Spezialkarten (je 250) und 4 Ratten. 54 Karten.</p>
  <h3>Start</h3><p>Jeder hat 100 Taler: 2× 0, 3× 10, 1× 20, 1× 50. Wie viel die anderen haben, siehst du nicht – nur wie viele Scheine.</p>
  <h3>Versteigern</h3><p>Du deckst eine Karte auf. 3 s lang schauen alle sie an, dann läuft die Uhr: 10 s, nach jedem Gebot wieder 10 s. Geboten wird mit +10 / +20 / +50 / +100. Ist die Zeit um, entscheidest du: Zuschlag an den Höchstbietenden – oder du kaufst selbst zum Höchstgebot.<br>
  <b>✋ Warte, warte, warte!</b> Jeder Bieter darf einmal pro Versteigerung drücken: Die Uhr bekommt die Versteigerungszeit obendrauf (ab dem zweiten Drücken nur die halbe).<br>
  <b>Esel:</b> Wird ein Esel aufgedeckt, bekommen alle Geld von der Bank (50, 100, 200, 500).<br>
  <b>Kein Wechselgeld:</b> Wer zahlt, wählt seine Scheine selbst. Zu viel gezahlt ist weg.<br>
  <b>Kann nicht zahlen?</b> Dann alle Scheine offen zeigen (sie bleiben bis zum Ende der Versteigerung sichtbar), die Auktion startet neu – du darfst danach höchstens so viel bieten, wie du auf der Hand hast (Summe deiner Scheine). Bietet dann keiner, gibt es das Tier nicht umsonst: es wird nochmal von vorn versteigert.</p>
  <h3>Kuhhandel</h3><p>Fordere jemanden heraus, der dieselbe Tierart hat. Du bietest verdeckt. Er nimmt dein Geld und gibt das Tier ab – oder bietet verdeckt dagegen. Die Gebote werden immer getauscht, das höhere gewinnt die Tiere, bei Gleichstand der Herausforderer. Haben beide 2 Karten, geht es um 2. Mit „Kuhhandel-Zeit“ (Warteraum) hat der Herausgeforderte 20 s – einmal darf er „Warte, warte, warte!“ drücken.</p>
  <h3>Ratte</h3><p>Wird eine Ratte aufgedeckt, geht es reihum (links vom Aufdecker, er selbst macht mit): Jeder legt eine Karte verdeckt in die Mitte (auch ein 0er) – oder nimmt die Ratte und bekommt alle gelegten Karten. Wer keine Karten mehr hat, muss sie nehmen. Danach deckt der Aufdecker noch eine Karte auf (ist der Stapel leer: Kuhhandel).<br>
  <b>Rattenhandel:</b> Nur wenn beide eine Ratte haben. Wie Kuhhandel, aber umgekehrt: Wer mehr bietet, wird die Ratte los. Gleichstand: Herausforderer.<br>
  <b>👑 Rattenkönig:</b> Am Ende hat einer alle 4 Ratten – er bekommt die Rattenmütze und wählt eines seiner Quartette, das nicht zählt.</p>
  <h3>Spezialkarte</h3><p>Nicht handelbar, Wert 250. Erst 3 s „Zeig Batzen!“ (jeder darf drücken – dann liegen alle Geldstapel mit Anzahl kurz offen), dann zählt für alle außer dem Aufdecker ein Countdown von 10 abwärts. Wer zuerst „Buzz“ drückt, bietet so viele verdeckte Karten, wie die Zahl zeigt. Gleichstand: Schnick-Schnack-Schnuck. Der Aufdecker entscheidet: selbst kaufen (er zahlt dem Buzzer so viele Karten) oder verkaufen (der Buzzer zahlt ihm). Der Zahler sucht die Karten selbst aus. Drückt niemand, bekommt der Aufdecker sie umsonst. Wer nicht genug Karten hat, zeigt alle offen und darf danach erst bei seiner Kartenanzahl drücken.</p>
  <h3>Im Warteraum einstellbar</h3><p><b>Tempo</b> (🐢 Gemütlich / Normal / ⚡ Schnell): Denkzeiten ×1,5 / ×1 / ×0,7, Ergebnis-Fenster nur leicht. <b>Geld im Stapel:</b> Geldscheine zwischen den Tieren (grüne Rückseite mit 💰) – wer einen aufdeckt, bekommt ihn, sein Zug ist vorbei. <b>Kuhhandel-Zeit</b> und <b>Geld zählt am Ende</b>.<br><b>🎯 Geheimaufträge:</b> Jeder bekommt zu Beginn verdeckt einen Auftrag (z. B. „Gewinne mindestens 3 Kuhhandel“ oder „Sammle das Esel-Quartett“) – nur du siehst deinen (🎯 oben links, mit Stand). Am Ende werden alle aufgedeckt; wer seinen erfüllt, bekommt 300–500 Punkte dazu.<br><b>🤝 Teams 2 gegen 2</b> (nur zu viert): Platz 1 + 3 und 2 + 4 sind ein Team und sitzen sich gegenüber. Eure Tiere zählen zusammen – 2 + 2 Kühe sind euer Kuh-Quartett. Das Geld deines Partners siehst du offen (🤝), Kuhhandel im eigenen Team gibt es nicht. Gewertet wird pro Team wie ein Spieler (Quartette zusammen), plus erfüllte Geheimaufträge beider; das bessere Team gewinnt gemeinsam.<br><b>💶 Einsatz</b> (jede Spielart): Jeder setzt den gleichen Betrag (1–20 €), alle bestätigen im Warteraum mit „💶 Dabei“. Platz 1 bekommt den ganzen Topf (Gleichstand/Team: geteilt). Die App bewegt kein Geld – in der 💶 Kasse steht, wer wem was schuldet; abhaken kann nur, wer das Geld bekommt.</p>
  <h3>Knöpfe</h3><p class="rlegend"><span class="rl rl-get">Grün</span> du bekommst etwas (+ ⬇) · <span class="rl rl-pay">Orange</span> du zahlst (− ⬆) · <span class="rl rl-move">Rot</span> Karte aufdecken · <span class="rl rl-trade">Lila</span> Kuhhandel · <span class="rl rl-neutral">Weiß</span> neutral / zurück. Gestrichelt = gerade gesperrt. Der Knopf, der gerade erwartet wird, leuchtet nach ein paar Sekunden sanft.</p>
  <h3>Ende</h3><p>Ist der Stapel leer, wird nur noch gehandelt – bis alle Quartette komplett sind und einer alle Ratten hat.</p>`;
  return `<h2>📖 Spielregeln</h2>${tabs}<div class="rules">${body}</div>`;
}

initStudio({ sb: () => sb, me: () => me, render: () => render() });
function renderModal() {
  if (modal?.kind !== 'studio') closeStudio(); // v2.38 Mikrofon nur, solange das Sprach-Studio offen ist
  let el = document.getElementById('modal');
  if (!modal) { el?.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'modal'; document.body.appendChild(el); }
  let body = '';
  if (modal.kind === 'design') body = themeModal(theme, [...shopMe.owned, ...(shopMe.inventory || [])]);
  if (modal.kind === 'rules') body = rulesBody(modal.rtab);
  if (modal.kind === 'install') {
    body = `<h2>📲 Als App aufs Handy</h2>
      ${installPrompt ? '<button type="button" class="pill pill-red pill-small" data-m="doInstall">Jetzt installieren</button>' : ''}
      <div class="rules">
        <h3>iPhone (Safari)</h3><p>Unten auf das Teilen-Symbol (Quadrat mit Pfeil) tippen → „Zum Home-Bildschirm“ → „Hinzufügen“.</p>
        <h3>Android (Chrome)</h3><p>Oben rechts auf ⋮ tippen → „App installieren“ oder „Zum Startbildschirm hinzufügen“.</p>
        <p>Danach startest du die Tier Börse über das Kuh-Symbol – im Vollbild, ohne Browserleisten.</p>
      </div>`;
  }
  if (modal.kind === 'pin') {
    body = `<h2>🔁 Wiedereinstieg</h2>
      <p class="mtext">Damit kommst du auf einem anderen Gerät zurück auf deinen Platz. Nicht weitergeben!</p>
      <div class="pinbox"><div><small>Spiel-Code</small><b>${esc(ui.game?.code || '—')}</b></div><div><small>Deine PIN</small><b>${modal.pin === undefined ? '…' : esc(modal.pin || '—')}</b></div></div>
      ${modal.error ? `<div class="error">${esc(modal.error)}</div>` : ''}`;
  }
  if (modal.kind === 'profile') body = profileBody();
  if (modal.kind === 'stake') { const cur = ui.game?.state?.settings?.stake || 0; body = `<h2>💶 Einsatz</h2>
    <p class="mtext">Jeder setzt den gleichen Betrag – <b>Platz 1 bekommt den ganzen Topf</b> (bei Gleichstand oder im Team wird geteilt). Gestartet wird erst, wenn alle „💶 Dabei“ bestätigt haben.</p>
    <div class="stake-picks">${[0, 1, 2, 5, 10, 20].map((v) => `<button type="button" class="stake-pick ${cur === v ? 'on' : ''}" data-m="stakeSet" data-v="${v}">${v ? `${v} €` : 'Ohne'}</button>`).join('')}</div>
    <p class="mtext small">Die App bewegt kein Geld – sie merkt sich nur in der 💶 Kasse, wer wem was schuldet. Bezahlt wird unter euch.</p>`; }
  if (modal.kind === 'newscnt') { const nc = newsCountsOf(ui.game?.state?.settings); const tot = Object.values(nc).reduce((a, b) => a + b, 0); // v2.28 (Alp): wie „Geld im Stapel“
    body = `<h2>📰 Börsen-News im Stapel</h2><p class="mtext">Wie oft kommt jede Karte in den Stapel? Zusammen: <b>${tot}</b> Karten.</p>
    <div class="newsgrid">${NEWS_KINDS.map((k) => { const [ic, nm] = NEWS_LABEL[k]; return `<div class="nrow ${nc[k] ? 'on' : ''}"><span>${ic} ${nm} <button type="button" class="newsinfo" data-m="newsInfo" data-v="${k}" aria-label="Was macht ${nm}?" aria-expanded="${modal.newsInfo === k}">i</button></span><button type="button" data-m="newsStep" data-v="${k}:-1" ${nc[k] ? '' : 'disabled'} aria-label="${nm} weniger">−</button><b>${nc[k]}</b><button type="button" data-m="newsStep" data-v="${k}:1" ${nc[k] < NEWS_MAX ? '' : 'disabled'} aria-label="${nm} mehr">+</button></div>${modal.newsInfo === k ? `<p class="nhelp">${NEWS_HELP[k]}</p>` : ''}`; }).join('')}</div>
    <button type="button" class="abtn" data-m="newsReset">↺ Standard</button>`; }
  if (modal.kind === 'tutorial') body = tutorialBody(modal.step || 0);
  if (modal.kind === 'kasse') body = kasseBody();
  if (modal.kind === 'admin') body = adminBody();
  if (modal.kind === 'bugs') body = bugsBody();
  if (modal.kind === 'gift') body = giftBody();
  if (modal.kind === 'kistepop') { const st = shopMe.streak || 0; const nx = 7 - (st % 7); const near = nearSets().filter((x) => !BOX_ITEMS[x.miss[0]]?.forge && x.id !== 'goldkuh').slice(0, 3);
    const bo = shopMe.bonus; // v2.44 Tagesbonus: Tag 1–7 mit steigenden Dublonen
    const bonusHtml = bo?.claimed ? `<div class="kpop-bonus"><b>☀️ Tagesbonus: +${bo.amount} ${DUB}</b><div class="kpop-bdays">${(bo.plan || []).map((a, i) => `<i class="${i + 1 < bo.day ? 'on' : i + 1 === bo.day ? 'now' : ''}"><small>Tag ${i + 1}</small>${a}</i>`).join('')}</div><small>${bo.day < 7 ? `Morgen: <b>+${bo.next}</b> – einen Tag auslassen, und es geht bei Tag 1 los.` : 'Tag 7 geschafft! Morgen geht’s wieder bei Tag 1 los.'}</small></div>` : '';
    if (!shopMe.daily) { body = `<div class="kpop">${bonusHtml}<button type="button" class="abtn primary kpop-go" data-m="close">Super!</button></div>`; }
    else body = `<div class="kpop">${bonusHtml}<div class="kpop-box" aria-hidden="true">🎁</div><h2>Deine Gratis-Truhe ist bereit!</h2>
      <p class="kpop-streak">🔥 ${st ? `Serie: <b>${st} Tag${st === 1 ? '' : 'e'}</b> · ` : ''}${nx === 7 && st ? '<b>Heute gibt’s 5 Bonus-Truhen dazu!</b>' : `noch <b>${nx}</b> Tag${nx === 1 ? '' : 'e'} bis zu <b>5 Bonus-Truhen</b>`}</p>
      <div class="kpop-days">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<i class="${d <= (st % 7 || (st ? 7 : 0)) ? 'on' : ''}">${d === 7 ? '🎁' : d}</i>`).join('')}</div>
      ${near.length ? `<div class="kpop-near">${near.map((x) => `<span>🧩 Nur noch 1 Teil zum <b>${esc(x.s.name)}</b>-Set!</span>`).join('')}</div>` : ''}
      <button type="button" class="abtn primary kpop-go" data-m="kisteGo">Jetzt öffnen</button><button type="button" class="abtn kpop-later" data-m="close">Später</button></div>`; }
  else if (modal.kind === 'mystats' && modal.gid) { body = `<h2>🎲 Spiel-Rückblick</h2>${myStatsBody(modal.all, modal.pid || me?.id)}`; }
  else if (modal.kind === 'mystats' && modal.duel) { body = `<h2>⚔️ Duell-Bilanz</h2>${myStatsBody(modal.all, modal.pid || me?.id)}`; }
  else if (modal.kind === 'mystats') { const pid = modal.pid || me?.id; const nm = pid === me?.id ? 'Meine Statistik' : `Statistik: ${esc((modal.all || []).find((r) => r.player_id === pid)?.name || '')}`; body = `<h2>📊 ${nm}</h2>${myStatsBody(modal.all, pid)}`; }
  if (modal.kind === 'stats') {
    const rows = modal.stats;
    body = `<h2>🏛️ Ruhmeshalle</h2>
      ${!rows ? '<p class="mtext">Lädt …</p>' : !rows.length && !(modal.raw || []).length ? '<p class="mtext">Noch keine fertigen Spiele. Nach dem ersten Spielende steht hier, wer vorne liegt.</p>' : hallBody(rows)}
      ${modal.error ? `<div class="error">${esc(modal.error)}</div>` : ''}`;
  }
  if (modal.kind === 'news') {
    body = `<h2>📰 Was ist neu?</h2><div class="news">${WHATS_NEW.map((n, i) => `<section class="${i === 0 ? 'cur' : ''}"><h3>v${n.v} <small>${n.date}</small>${n.v === APP_VERSION ? '<em>deine Version</em>' : ''}</h3><ul>${n.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>`).join('')}</div>`;
  }
  if (modal.kind === 'settings') {
    const row = (m, v, icon, label, right = '›', cls = '') => `<button type="button" class="srow ${cls}" data-m="${m}" ${v ? `data-v="${v}"` : ''}><i>${icon}</i><span>${label}</span><em>${right}</em></button>`;
    const pr = profiles.get(me.id);
    body = `<h2>⚙️ Einstellungen</h2><div class="srows">
      ${row('go', 'profile', '🖼️', 'Profilbild', pr ? esc(ANIMALS.find((a) => a.id === pr.animal)?.name || '') + ' ›' : '›')}
      ${row('go', 'design', '🎨', 'Aussehen')}
      ${row('go', 'studio', '🎙️', 'Sprach-Studio', `${myCount(me.id)}/${VOICE_LINES.length} ›`)}
      ${row('go', 'sound', '🔊', 'Ton & Sounds', `${SOUND_NAMES[soundLevel()]} ›`)}
      ${PUSH_PUBLIC_KEY ? row('push', '', '🔔', 'Benachrichtigen', `<span class="stog ${pushOn() ? 'on' : ''}"></span>`) : ''}
      ${isStandalone() ? '' : row('go', 'install', '📲', 'Als App installieren')}
      ${row('go', 'mystats', '📊', 'Meine Statistik')}
      ${row('go', 'bugs', '🐞', 'Fehler melden', 'Testphase ›')}
      ${row('go', 'tutorial', '🎓', 'Tutorial: Wie werde ich der Beste?')}
      ${row('go', 'news', '📰', 'Was ist neu?', `v${APP_VERSION} ›`)}
      ${ui.isAdmin ? row('go', 'admin', '🛠️', 'Admin') : ''}
      ${row('logout', '', '🚪', 'Abmelden', '', 'out')}
    </div>`;
  }
  if (modal.kind === 'studio') body = studioBody();
  if (modal.kind === 'sound') { // v2.39 (Alp, Variante B): jede Sound-Gruppe aus / leise / laut
    const seg = (key, cur, opts) => `<div class="sseg">${opts.map(([v, l]) => `<button type="button" class="${cur === v ? 'on' : ''}" data-m="snd" data-v="${key}:${v}">${l}</button>`).join('')}</div>`;
    const line = (icon, label, desc, ctl, cls = '') => `<div class="sndrow ${cls}"><i>${icon}</i><div><b>${label}</b>${desc ? `<small>${desc}</small>` : ''}</div>${ctl}</div>`;
    const lvl3 = [['off', 'aus'], ['low', 'leise'], ['high', 'laut']];
    const off = soundLevel() === 'off';
    body = `<h2>🔊 Ton & Sounds</h2><p class="mtext">Gilt nur auf diesem Gerät. Antippen spielt gleich eine Hörprobe.</p><div class="sndrows">
      ${line('🔊', 'Ton gesamt', 'Lautstärke für alles (außer Musik)', seg('all', soundLevel(), [['off', 'aus'], ['low', 'leise'], ['on', 'normal'], ['high', 'laut']]), 'master')}
      ${line('🎵', 'Musik', '', seg('music', musicLevel(), [['off', 'aus'], ['low', 'leise'], ['on', 'mittel']]))}
      ${SOUND_CATS.map(([k, icon, label, desc]) => line(icon, label, desc, seg(`cat.${k}`, catLevel(k), lvl3), off ? 'dim' : '')).join('')}
      ${line('📳', 'Vibration', 'Wenn du dran bist und bei Treffern', seg('vibe', vibeOn() ? 'on' : 'off', [['off', 'aus'], ['on', 'an']]))}
      ${line('🎙️', 'Stimmen haben Vorrang', 'Nur eine Stimme gleichzeitig – Ansagen zuerst, Sprüche warten kurz', seg('prio', voicePrioOn() ? 'on' : 'off', [['off', 'aus'], ['on', 'an']]))}
    </div>
    <h3 class="snd-h">🎚️ Alle Sounds einzeln</h3><p class="mtext">▶ anhören · Lautstärke nur für diesen Sound · 🎙️ selbst einsprechen im Sprach-Studio</p>
    <div class="sndall">${SOUND_LIST.map(([icon, label, list]) => {
      const open = modal.sndOpen === label; const changed = list.filter(([k]) => oneLevel(k) !== 'norm').length;
      return `<div class="sndgrp ${open ? 'open' : ''}"><button type="button" class="sndgrp-h" data-m="snd1grp" data-v="${esc(label)}"><i>${icon}</i><b>${label}</b><small>${list.length} Sounds${changed ? ` · ${changed} geändert` : ''}</small><em>${open ? '▴' : '▾'}</em></button>
        ${open ? `<div class="snd1rows">${list.map(([k, l]) => { const rec = studioLineFor(k);
          return `<div class="snd1"><button type="button" class="snd1-play" data-m="snd1play" data-v="${k}" aria-label="Anhören">▶</button><span>${esc(l)}</span>${seg(`one.${k}`, oneLevel(k), [['off', 'aus'], ['low', 'leise'], ['norm', 'normal'], ['loud', 'laut']])}${rec ? `<button type="button" class="snd1-rec" data-m="snd1rec" data-v="${rec}" aria-label="Einsprechen">🎙️</button>` : '<i class="snd1-norec"></i>'}</div>`; }).join('')}</div>` : ''}</div>`;
    }).join('')}</div>`;
  }
  if (modal.kind === 'rejoin') {
    body = `<h2>🔑 Mit Code zurück ins Spiel</h2>
      <p class="mtext">Code und PIN findest du auf deinem alten Gerät im Spiel unter Menü → „Wiedereinstieg-Code“.</p>
      <form id="rejoin-form" class="rejoin">
        <label>Spiel-Code<input name="code" maxlength="4" autocomplete="off" autocapitalize="characters" required></label>
        <label>PIN<input name="pin" maxlength="4" inputmode="numeric" autocomplete="off" required></label>
        <button type="submit" class="pill pill-red pill-small">Einsteigen</button>
      </form>
      ${modal.error ? `<div class="error" role="alert">${esc(modal.error)}</div>` : ''}`;
  }
  const html = `<div class="mback" data-m="close"></div><div class="mbox" role="dialog" aria-modal="true">
    <button type="button" class="mclose" data-m="close" aria-label="Schließen">✕</button>${body}</div>`;
  if (el._html === html) return; // nichts geändert: Eingaben nicht wegwerfen
  el._html = html;
  // Scrollstand behalten (z. B. beim Durchprobieren im Fenster „Aussehen“)
  const keep = el.querySelector('.mbox')?.scrollTop || 0;
  const sameKind = el._kind === modal.kind;
  el._kind = modal.kind;
  const snapM = sameKind ? snapScroll(el) : null;
  el.innerHTML = html;
  if (snapM) restoreScroll(el, snapM);
  if (sameKind && keep) { const box = el.querySelector('.mbox'); if (box) box.scrollTop = keep; }
  // v2.19.1 (Alp: „Rekord, Waffen, Sammelbuch muss man doppelt klicken“): Die Figuren-Leuchteffekte werden kurz nach dem Zeichnen
  // fertig gerechnet und das Fenster neu gezeichnet – fällt das zwischen Finger-runter und Finger-hoch, verschluckt iOS den Klick.
  // Darum Reiter und Figuren schon beim Loslassen auswerten (das Fenster-Element selbst bleibt bestehen).
  if (!el._fastTap) {
    el._fastTap = true;
    el.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-m="hallTab"], [data-m="statsOf"]'); el._tap = b ? { m: b.dataset.m, v: b.dataset.v, pid: b.dataset.pid, x: e.clientX, y: e.clientY } : null; });
    el.addEventListener('pointerup', (e) => {
      const t = el._tap; el._tap = null;
      if (!t || Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10) return;
      el._tapDone = Date.now();
      if (t.m === 'hallTab') { if (modal) { modal.hallTab = t.v; render(); } return; }
      if (t.m === 'statsOf' && t.pid) { if (modal?.kind !== 'mystats') openModal('mystats'); modal.pid = t.pid; modal.gid = null; modal.duel = null; modal.showAll = false; render(); }
    });
  }
  el.onclick = async (e) => {
    const b = e.target.closest('[data-m]');
    if (!b) return;
    if ((b.dataset.m === 'hallTab' || b.dataset.m === 'statsOf') && Date.now() - (el._tapDone || 0) < 700) return; // schon beim Loslassen erledigt
    if (b.dataset.m === 'hallTab') { modal.hallTab = b.dataset.v; render(); return; } // v2.18 Ruhmeshalle-Reiter
    if (b.dataset.m === 'statMode') { modal.statMode = b.dataset.v || null; return render(); } // v2.23 Statistik je Spielart
    if (b.dataset.m === 'hallInfo') { modal.hallInfo = !modal.hallInfo; render(); return; } // v2.32.1
    if (b.dataset.m === 'hallMode') { modal.hallMode = b.dataset.v; if (modal.raw) modal.stats = aggStats(modal.raw, modal.hallPer, modal.hallMode); return render(); } // v2.40 Spielart
    if (b.dataset.m === 'hallPer') { modal.hallPer = b.dataset.v; if (modal.raw) modal.stats = aggStats(modal.raw, modal.hallPer, modal.hallMode || 'all'); render(); if (!DEMO) loadHall(); return; } // v2.19.1 Monat/Allzeit
    if (b.dataset.m === 'statsOf') { const pid = b.dataset.pid; if (modal?.kind !== 'mystats') openModal('mystats'); modal.pid = pid; modal.gid = null; modal.duel = null; modal.showAll = false; return render(); }
    if (b.dataset.m === 'statsGame' && b.dataset.gid) { modal.gid = b.dataset.gid; render(); document.querySelector('.mbox')?.scrollTo?.(0, 0); return; } // v2.1.4
    if (b.dataset.m === 'statsBack') { if (modal.gid && modal.duel) modal.gid = null; else { modal.gid = null; modal.duel = null; } return render(); }
    if (b.dataset.m === 'statsDuel') { modal.duel = b.dataset.pid; modal.gid = null; render(); document.querySelector('.mbox')?.scrollTo?.(0, 0); return; } // v2.1.6
    if (b.dataset.m === 'statsAll') { modal.showAll = true; return render(); }
    if (b.dataset.m === 'close' && modal?.kind === 'tutorial' && me?.id) store.set('kh_tut_' + me.id, '1');
    if (b.dataset.m === 'close' || b.dataset.m === 'giftOk') { if (modal?.kind === 'gift' && !DEMO) sb.rpc('shop_gifts_seen').then(() => {}, () => {}); modal = null; return render(); }
    if (b.dataset.m === 'go') return openModal(b.dataset.v);
    if (b.dataset.m === 'studio') return studioAction(b.dataset.v);
    if (b.dataset.m === 'snd1grp') { modal.sndOpen = modal.sndOpen === b.dataset.v ? null : b.dataset.v; return render(); } // v2.49 Alle Sounds
    if (b.dataset.m === 'snd1play') { audio(); playOriginal(b.dataset.v); return; }
    if (b.dataset.m === 'snd1rec') { const l = b.dataset.v; openModal('studio'); studioDemo(l); render(); setTimeout(() => document.querySelector('.st-line.open, [data-v="open:' + l + '"]')?.scrollIntoView({ block: 'center' }), 60); return; }
    if (b.dataset.m === 'snd') { // v2.39 Ton & Sounds
      const [key, val] = String(b.dataset.v).split(':');
      if (key === 'all') { store.set('kh_sound', val); setVolume(SOUND_LEVELS[val]); if (val !== 'off') playSound('bid'); }
      else if (key === 'music') { store.set('kh_music', val); setMusicLevel(DEMO ? 0 : MUSIC_LEVELS[val]); }
      else if (key === 'vibe') { store.set('kh_vibe', val); if (val === 'on') haptic('turn', true); }
      else if (key === 'prio') setVoicePrio(val === 'on');
      else if (key.startsWith('one.')) { const k = key.slice(4); setOneLevel(k, val); if (val !== 'off' && soundOn()) { audio(); playSound(k); } }
      else if (key.startsWith('cat.')) { const c = key.slice(4); setCatLevel(c, val); const smp = SOUND_CATS.find((x) => x[0] === c)?.[4]; if (smp && soundOn()) playSound(smp); }
      return render();
    }
    if (b.dataset.m === 'tutNext' || b.dataset.m === 'tutPrev') { modal.step = Math.max(0, Math.min(TUT_STEPS.length - 1, (modal.step || 0) + (b.dataset.m === 'tutNext' ? 1 : -1))); return render(); }
    if (b.dataset.m === 'tutDone' || b.dataset.m === 'tutKiste') { if (me?.id) store.set('kh_tut_' + me.id, '1'); modal = null; render(); if (b.dataset.m === 'tutKiste') openShop('kiste'); return; }
    if (b.dataset.m === 'push') { await togglePush(); return render(); }
    if (b.dataset.m === 'music') { const order = ['off', 'low', 'on']; const next = order[(order.indexOf(musicLevel()) + 1) % order.length]; store.set('kh_music', next); setMusicLevel(DEMO ? 0 : MUSIC_LEVELS[next]); return render(); }
    if (b.dataset.m === 'logout') { modal = null; render(); return doLogout(); }
    if (b.dataset.m === 'doInstall' && installPrompt) { installPrompt.prompt(); installPrompt = null; modal = null; return render(); }
    if (b.dataset.m === 'animal') { if (shopMe.active || shopAvatars.get(me.id)) return setMyAvatar(null, b.dataset.v); return saveProfile({ animal: b.dataset.v }); }
    if (b.dataset.m === 'themeShop') { modal = null; render(); return openShop('designs'); }
    if (b.dataset.m === 'kisteGo') { modal = null; render(); return openShop('kiste'); } // v2.2
    if (b.dataset.m === 'theme' || b.dataset.m === 'themePreset' || b.dataset.m === 'themeReset') {
      if (b.dataset.m === 'theme') theme = { ...theme, [b.dataset.k]: b.dataset.v };
      if (b.dataset.m === 'themePreset') theme = { ...(PRESETS[b.dataset.v] || SPECIAL_PRESETS[b.dataset.v]).v, bigText: theme.bigText, fx: theme.fx, hand: theme.hand, dswap: theme.dswap };
      if (b.dataset.m === 'theme' && b.dataset.k === 'table') theme = { ...theme, bg: bgForTable(b.dataset.v), bgPat: theme.tablePat === 'glatt' ? 'glatt' : 'filz' }; // v0.90: Hintergrund passt automatisch
      if (b.dataset.m === 'themeReset') theme = { ...DEFAULT_THEME, bigText: theme.bigText, fx: theme.fx, hand: theme.hand, dswap: theme.dswap };
      saveTheme(store, theme); applyTheme(theme); return render();
    }
    if (modal.kind === 'bugs') {
      const id = Number(b.dataset.v);
      if (b.dataset.m === 'bugVote') { if (DEMO) { const x = modal.bugs.find((y) => y.id === id); x.votes = x.votes.includes(me?.id) ? x.votes.filter((y) => y !== me?.id) : [...x.votes, me?.id]; return render(); } sb.rpc('feedback_vote', { p_id: id }).then(loadBugs); return; }
      if (b.dataset.m === 'bugDone') { const d = b.dataset.d === '1'; if (DEMO) { modal.bugs.find((y) => y.id === id).done = d; return render(); } sb.rpc('admin_feedback_done', { p_id: id, p_done: d }).then(loadBugs); return; }
      if (b.dataset.m === 'bugCopy') {
        const open = (modal.bugs || []).filter((x) => !x.done);
        const txt = 'Fehlerliste Kuhhandel (' + new Date().toLocaleDateString('de-DE') + ', ' + open.length + ' offen):\n' + open.map((x, i) => `${i + 1}. ${x.text.replace(/\s+/g, ' ')} — ${x.name}${(x.votes || []).length ? ` (+${x.votes.length} auch)` : ''} [${bugCtxText(x.context || {})}]`).join('\n');
        const done = () => { modal.okMsg = '📋 Kopiert – einfach bei Claude einfügen.'; render(); };
        (navigator.clipboard?.writeText(txt) || Promise.reject()).then(done, () => { modal.bugCopyText = txt; modal.okMsg = 'Kopieren ging nicht automatisch – Text unten markieren und kopieren.'; render(); });
        return;
      }
    }
    if (modal.kind === 'admin') {
      const v = b.dataset.v;
      const nameOf = (id) => modal.adminData?.users?.find((u) => u.id === id)?.name || 'Spieler';
      if (b.dataset.m === 'dbgToggle') { if (DEBUG) store.del('kh_debug'); else store.set('kh_debug', '1'); if (!DEMO) location.reload(); return; }
      if (b.dataset.m === 'dbgBoerse') { if (store.get('kh_dbg_boerse')) store.del('kh_dbg_boerse'); else store.set('kh_dbg_boerse', '1'); return render(); }
      if (b.dataset.m === 'dbgMoney') { if (store.get('kh_dbg_money')) store.del('kh_dbg_money'); else store.set('kh_dbg_money', '1'); return render(); }
      if (b.dataset.m === 'dbgStart') {
        if (DEMO) return;
        if (!DEBUG) { store.set('kh_debug', '1'); store.set('kh_dbg_autostart', v); location.reload(); return; }
        modal = null; return startLocalGame(Number(v));
      }
      if (b.dataset.m === 'tab') { modal.tab = v; modal.confirm = null; modal.pwFor = null; modal.okMsg = ''; modal.error = ''; render(); return loadAdmin(); }
      if (b.dataset.m === 'ask') { modal.confirm = v; return render(); }
      if (b.dataset.m === 'giftOpen') { modal.giftFor = modal.giftFor === v ? null : v; modal.pwFor = null; return render(); }
      if (b.dataset.m === 'pwOpen') { modal.pwFor = modal.pwFor === v ? null : v; return render(); }
      if (b.dataset.m === 'mkadmin') return adminAction('admin_set_admin', { p_user: v, p_on: true }, `${nameOf(v)} ist jetzt Admin.`);
      if (b.dataset.m === 'unadmin') return adminAction('admin_set_admin', { p_user: v, p_on: false }, `${nameOf(v)} ist kein Admin mehr.`);
      if (b.dataset.m === 'delUser') return adminAction('admin_delete_user', { p_user: v }, `${nameOf(v)} wurde gelöscht.`);
      if (b.dataset.m === 'undoGame') return adminUndo(v);
      if (b.dataset.m === 'perfFlag') return setFlag('perf', { on: !flags.perf }); // v2.59
      if (b.dataset.m === 'pauseGame') return adminAction('admin_pause_game', { p_game: v }, '⏸ Spiel pausiert – alle sehen eine Pause-Anzeige.');
      if (b.dataset.m === 'resumeGame') return adminAction('admin_resume_game', { p_game: v }, '▶ Spiel läuft weiter, die Zeiten sind angepasst.');
      if (b.dataset.m === 'delGame') return adminAction('admin_delete_game', { p_game: v }, 'Spiel gelöscht.');
      if (b.dataset.m === 'delResult') return adminAction('admin_delete_result', { p_game: v }, 'Ergebnis entfernt.');
      if (b.dataset.m === 'resetResults') return adminAction('admin_reset_results', {}, 'Bestenliste zurückgesetzt.');
      if (b.dataset.m === 'clearErrors') return adminAction('admin_clear_errors', {}, 'Fehlerberichte gelöscht.');
    }
    if (b.dataset.m === 'color') return saveProfile({ color: b.dataset.v });
    if (b.dataset.m === 'newsInfo') { modal.newsInfo = modal.newsInfo === b.dataset.v ? null : b.dataset.v; render(); return; } // v2.54 ⓘ je Börsen-Karte
    if (b.dataset.m === 'newsStep') { const [k, d] = String(b.dataset.v).split(':'); saveSettings((cur) => { const nc = newsCountsOf(cur); nc[k] = Math.max(0, Math.min(NEWS_MAX, nc[k] + Number(d))); return { news: nc }; }); return; } // v2.28
    if (b.dataset.m === 'newsReset') { saveSettings({ news: null }); return; }
    if (b.dataset.m === 'stakeSet') { const v = Number(b.dataset.v) || null; const k = seatIn(ui.game) || me.id; modal = null; render(); return saveSettings({ stake: v, stakeOk: v ? { [k]: true } : null }); }
    if (b.dataset.m === 'kassePaid') return kassePaid(b.dataset.v);
    if (b.dataset.m === 'rTab') { modal.rtab = b.dataset.v; render(); el.querySelector('.mbox')?.scrollTo?.(0, 0); return; }
    if (b.dataset.m === 'pfTab') { modal.tab = b.dataset.v; modal.pfErr = ''; return render(); }
    if (b.dataset.m === 'pfStats') return openModal('mystats');
    if (b.dataset.m === 'pfShop') { modal = null; render(); return openShop(); }
    // v0.92: Figur im Profil antippen → Garderobe (Kopf, Brust, Beine, Gegenstand anziehen); danach zurück ins Profil
    if (b.dataset.m === 'pfWear') return openShop('garderobe', 'garderobe');
    if (b.dataset.m === 'pfAv') return setMyAvatar(b.dataset.v);
  };
  // v1.1 Admin: Dublonen / Gratis-Kisten verschenken
  el.querySelectorAll('form.bugform').forEach((f) => {
    f.t.oninput = () => { modal.bugDraft = f.t.value; };
    f.onsubmit = async (e) => { e.preventDefault(); const t = String(f.t.value || '').trim(); if (!t) return; f.t.blur(); modal.okMsg = ''; modal.error = '';
      if (DEMO) { modal.bugs = [{ id: Date.now(), name: me?.name || 'Du', text: t, context: bugCtx(), votes: [], done: false, created_at: new Date().toISOString() }, ...(modal.bugs || [])]; modal.bugDraft = ''; modal.okMsg = 'Danke! Steht jetzt in der Liste.'; return render(); }
      const { error } = await sb.rpc('feedback_add', { p_text: t, p_context: bugCtx() });
      if (error) { modal.error = String(error.message || 'Hat nicht geklappt.').replace(/^.*?:\s*/, ''); return render(); }
      modal.bugDraft = ''; modal.okMsg = 'Danke! Steht jetzt in der Liste.'; loadBugs(); };
  });
  el.querySelectorAll('form.agift').forEach((f) => { f.onsubmit = async (e) => {
    e.preventDefault(); const u = f.dataset.user; const who = modal.adminData?.users?.find((x) => x.id === u)?.name || 'Spieler';
    const parts = [['dublonen', Number(f.dub.value) || 0, '💰'], ['luck', Number(f.luck.value) || 0, '🧪'], ['boxes', Number(f.boxes.value) || 0, '📦']].filter((x) => x[1]);
    modal.giftFor = null;
    if (!parts.length) { modal.error = 'Nichts eingetragen.'; return render(); }
    if (!DEMO) for (const [kind, amount] of parts) { const { error } = await sb.rpc('admin_give', { p_user: u, p_kind: kind, p_amount: amount }); if (error) { modal.error = `Hat nicht geklappt: ${error.message}`; return render(); } }
    if (u === me.id) setTimeout(() => loadShop(true).then(() => render(), () => {}), 1200);
    modal.error = ''; modal.okMsg = `🎁 ${who}: ${parts.map(([, a, ic]) => `${ic} ${a > 0 ? '+' : ''}${a}`).join(' · ')}`;
    if (DEMO) return render(); loadAdmin();
  }; });
  el.querySelectorAll('form.apw:not(.agift)').forEach((f) => { f.onsubmit = (e) => {
    e.preventDefault();
    const pw = String(new FormData(f).get('pw')).trim();
    const id = f.dataset.user;
    const name = modal.adminData?.users?.find((u) => u.id === id)?.name || 'Spieler';
    if (pw.length < 6) { modal.error = 'Mindestens 6 Zeichen.'; return render(); }
    adminAction('admin_set_password', { p_user: id, p_password: pw }, `Neues Passwort für ${name} gesetzt: ${pw}`);
  }; });
  const pwForm = el.querySelector('#pw-form');
  if (pwForm) pwForm.onsubmit = async (e) => {
    e.preventDefault();
    const pw = String(new FormData(pwForm).get('pw'));
    if (pw.length < 6) { modal.pwMsg = 'Mindestens 6 Zeichen.'; modal.pwOk = false; return render(); }
    if (DEMO) { modal.pwMsg = 'Passwort geändert.'; modal.pwOk = true; return render(); }
    const { error } = await sb.auth.updateUser({ password: pw });
    modal.pwOk = !error;
    modal.pwMsg = error ? 'Hat nicht geklappt – bitte nochmal versuchen.' : 'Passwort geändert. Ab jetzt mit dem neuen anmelden.';
    render();
  };
  const form = el.querySelector('#rejoin-form');
  if (form) form.onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const { data, error } = await sb.rpc('claim_seat', { p_code: String(f.get('code')).trim().toUpperCase(), p_pin: String(f.get('pin')).trim() }); // v0.73: Kleinbuchstaben/Leerzeichen egal
    if (error || !data) { modal.error = 'Code oder PIN stimmt nicht.'; return render(); }
    modal = null;
    enterRoom(data);
  };
}

// ---------- Admin-Bereich (nur Alp und Nico, geprüft in Supabase) ----------

const ADMIN_DEMO = {
  home: { players: 6, playing: 1, paused: 0, games_today: 4, errors: 2, dublonen: 1840, staub: 96 },
  log: [{ at: new Date(Date.now() - 3e5).toISOString(), admin_name: 'Alp', action: 'give', target_name: 'Nico', detail: { kind: 'staub', amount: 20 } }, { at: new Date(Date.now() - 36e5).toISOString(), admin_name: 'Alp', action: 'pause', target_name: null, detail: { game: 'ABCD' } }],
  users: [
    { id: 'u1', name: 'Alp', email: 'alp@kuhhandel.app', last_sign_in_at: new Date(Date.now() - 6e5).toISOString(), games: 9, wins: 3, is_admin: true, balance: 105, staub: 60, luck: 1, free_boxes: 2, streak: 3, items: 12, best_plus: 5 },
    { id: 'u2', name: 'Nico', email: 'nico@kuhhandel.app', last_sign_in_at: new Date(Date.now() - 864e5).toISOString(), games: 9, wins: 4, is_admin: true },
    { id: 'u3', name: 'Bennet', email: 'bennet@kuhhandel.app', last_sign_in_at: new Date(Date.now() - 3 * 864e5).toISOString(), games: 7, wins: 2, is_admin: false },
    { id: 'u5', name: 'Test', email: 'test@kuhhandel.app', last_sign_in_at: null, games: 0, wins: 0, is_admin: false },
  ],
  games: [
    { id: 'g1', code: 'HOFX', status: 'playing', phase: 'special', players: [{ name: 'Alp' }, { name: 'Nico' }, { name: 'Bennet' }], updated_at: new Date(Date.now() - 2e5).toISOString() },
    { id: 'g2', code: 'MUHH', status: 'lobby', phase: null, players: [{ name: 'Nico' }], updated_at: new Date(Date.now() - 36e5).toISOString() },
  ],
  results: [
    { game_id: 'r1', created_at: new Date(Date.now() - 864e5).toISOString(), rows: [{ name: 'Nico', score: 4870, won: true }, { name: 'Alp', score: 3750, won: false }, { name: 'Bennet', score: 1500, won: false }] },
  ],
  errors: [
    { id: 1, created_at: new Date(Date.now() - 9e5).toISOString(), name: 'Bennet', version: '0.13.0', message: 'Fehler: Cannot read properties of undefined (reading \'money\')', context: { phase: 'rat', screen: 'playing' } },
  ],
};
const ADMIN_RPC = { home: 'admin_overview', users: 'admin_players', games: 'admin_games', results: 'admin_results', errors: 'admin_errors', log: 'admin_log_list' };
async function loadAdmin() {
  const tab = modal.tab;
  if (tab === 'debug') return render(); // läuft nur auf diesem Gerät, nichts zu laden
  modal.adminData = modal.adminData || {};
  if (DEMO) { modal.adminData[tab] = ADMIN_DEMO[tab]; return render(); }
  const { data, error } = await sb.rpc(ADMIN_RPC[tab]);
  if (!modal || modal.kind !== 'admin') return;
  if (error) { modal.error = 'Laden hat nicht geklappt (Admin-SQL ausgeführt?).'; return render(); }
  modal.adminData[tab] = data || [];
  render();
}
async function adminAction(rpc, args, okMsg) {
  modal.error = ''; modal.okMsg = '';
  if (DEMO) { modal.okMsg = okMsg; modal.confirm = null; modal.pwFor = null; return render(); }
  const { error } = await sb.rpc(rpc, args);
  modal.confirm = null;
  if (error) { modal.error = `Hat nicht geklappt: ${error.message}`; return render(); }
  modal.okMsg = okMsg; modal.pwFor = null;
  loadAdmin();
}
const fmtTime = (iso) => {
  if (!iso) return 'nie';
  const d = new Date(iso);
  const mins = Math.round((Date.now() - d) / 60000);
  if (mins < 60) return `vor ${Math.max(1, mins)} Min.`;
  if (mins < 24 * 60) return `vor ${Math.round(mins / 60)} Std.`;
  return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
};
const PHASE_NAMES = { turn: 'Zug', auction: 'Versteigerung', payment: 'Bezahlen', trade: 'Kuhhandel', rat: 'Rattenrunde', special: 'Spezialkarte', block: 'Blockieren', ended: 'Ende' };
// Zweistufiges Bestätigen statt Browser-Dialog: erster Tipp → „Wirklich?“, zweiter Tipp → ausführen
const confirmBtn = (key, label, act, v) => modal.confirm === key
  ? `<button type="button" class="abtn danger" data-m="${act}" data-v="${esc(v)}">Wirklich ${label.toLowerCase()}?</button>`
  : `<button type="button" class="abtn" data-m="ask" data-v="${esc(key)}">${label}</button>`;

function adminBody() {
  const tab = modal.tab;
  const d = modal.adminData?.[tab];
  const tabs = [['home', '📊 Übersicht'], ['users', '👥 Spieler'], ['games', '🎲 Spiele'], ['results', '🏆 Bestenliste'], ['errors', '🐞 Fehler'], ['log', '📜 Protokoll'], ['debug', 'Debug']]
    .map(([k, l]) => `<button type="button" class="atab ${tab === k ? 'on' : ''}" data-m="tab" data-v="${k}">${l}</button>`).join('');
  let list = '<p class="mtext">Lädt …</p>';
  if (tab === 'debug') {
    const money = !!store.get('kh_dbg_money');
    list = `<ul class="alist">
      <li><div class="arow"><b>📈 Leistung messen (alle Handys)</b><small>Für einen Messabend: Jedes Handy schickt in Online-Partien jede Minute FPS, Ruckler, Zeichen- und Server-Zeit (Fehlerliste, „Messung: …“). Danach wieder ausschalten.</small></div>
        <div class="aacts"><button type="button" class="toggle ${flags.perf ? 'on' : ''}" data-m="perfFlag" aria-pressed="${flags.perf}" aria-label="Leistung messen"><i></i></button></div></li>
      <li><div class="arow"><b>Debug-Modus auf diesem Gerät</b><small>Zeigt im Spiel die DEBUG-Leiste (Sicht wechseln, Test-Spieler, Abkürzungen, Infofenster). Die Seite lädt dafür kurz neu.</small></div>
        <div class="aacts"><button type="button" class="toggle ${DEBUG ? 'on' : ''}" data-m="dbgToggle" aria-pressed="${DEBUG}" aria-label="Debug-Modus"><i></i></button></div></li>
      <li><div class="arow"><b>Testspiel</b><small>Läuft nur auf diesem Gerät mit Test-Spielern – ohne Datenbank, echte Spiele bleiben unberührt.${DEBUG ? '' : ' Schaltet den Debug-Modus dafür mit ein.'}</small></div>
        <div class="aacts"><button type="button" class="abtn" data-m="dbgMoney">Geld im Stapel: ${money ? 'an' : 'aus'}</button>
          <button type="button" class="abtn" data-m="dbgBoerse">📈 Börsen-Chaos: ${store.get('kh_dbg_boerse') ? 'an' : 'aus'}</button>
          <button type="button" class="abtn primary" data-m="dbgStart" data-v="3">3 Spieler</button>
          <button type="button" class="abtn primary" data-m="dbgStart" data-v="4">4 Spieler</button></div></li>
    </ul>`;
  }
  if (d && tab === 'users') {
    list = `<ul class="alist">${d.map((u) => `<li>
      <div class="arow">${avatarHtml(u.id, u.name, 'tiny')}<b>${esc(u.name)}</b>${u.is_admin ? '<span class="abadge">Admin</span>' : ''}
        <small>zuletzt ${fmtTime(u.last_sign_in_at)} · ${u.games} Spiele · ${u.wins} Siege</small>
        <div class="achips"><span title="Dublonen">💰 ${u.balance ?? 0}</span><span title="Glückstränke">🧪 ${u.luck ?? 0}</span><span title="Gratis-Kisten">📦 ${u.free_boxes ?? 0}</span><span title="Kisten-Serie">🔥 ${u.streak ?? 0}</span><span title="Teile im Besitz">🎒 ${u.items ?? 0}</span>${u.best_plus ? `<span title="Höchste Plus-Stufe">⚔️ +${u.best_plus}</span>` : ''}</div></div>
      <div class="aacts">
        <button type="button" class="abtn primary" data-m="giftOpen" data-v="${esc(u.id)}">🎁 Schenken</button>
        <button type="button" class="abtn" data-m="pwOpen" data-v="${esc(u.id)}">Passwort</button>
        ${u.id === me.id ? '' : u.is_admin ? confirmBtn(`unadmin:${u.id}`, 'Admin weg', 'unadmin', u.id) : `<button type="button" class="abtn" data-m="mkadmin" data-v="${esc(u.id)}">Zum Admin</button>`}
        ${u.id === me.id ? '' : confirmBtn(`del:${u.id}`, 'Löschen', 'delUser', u.id)}
      </div>
      ${modal.giftFor === u.id ? `<form class="apw agift" data-user="${esc(u.id)}"><label>💰 Dublonen <input name="dub" type="number" min="-100000" max="100000" step="10" value="100" inputmode="numeric"></label><label>🧪 Tränke <input name="luck" type="number" min="-100000" max="100000" value="0" inputmode="numeric"></label><label>📦 Kisten <input name="boxes" type="number" min="-100000" max="100000" value="0" inputmode="numeric"></label><small>Minus = abziehen</small><button type="submit" class="abtn primary">Übernehmen</button></form>` : ''}
      ${modal.pwFor === u.id ? `<form class="apw" data-user="${esc(u.id)}"><input name="pw" type="text" minlength="6" placeholder="Neues Passwort für ${esc(u.name)}" autocomplete="off" required><button type="submit" class="abtn primary">Setzen</button></form>` : ''}
    </li>`).join('')}</ul>`;
  }
  if (d && tab === 'home') {
    const o = d || {}; const card = (ic, n, l) => `<div class="astat"><b>${ic} ${new Intl.NumberFormat('de-DE').format(n ?? 0)}</b><small>${l}</small></div>`;
    list = `<div class="astats">${card('👥', o.players, 'Spieler')}${card('🎲', o.playing, 'spielen gerade')}${card('⏸', o.paused, 'pausiert')}${card('📅', o.games_today, 'Partien in 24 Std.')}${card('🐞', o.errors, 'Fehler in 24 Std.')}${card('💰', o.dublonen, 'Dublonen im Umlauf')}</div><p class="mtext">Tipp: unter „Spiele“ laufende Partien pausieren, unter „Spieler“ Dublonen, Tränke und Kisten verschenken oder abziehen.</p>`;
  }
  if (d && tab === 'log') {
    const AN = { give: '🎁 Verschenkt', pause: '⏸ Pausiert', resume: '▶ Fortgesetzt', item: '🎒 Teil vergeben', plus: '⚔️ Plus gesetzt', undo: '⏪ Zug zurück' };
    list = d.length ? `<ul class="alist">${d.map((l) => `<li><div class="arow"><b>${AN[l.action] || esc(l.action)}</b><small>${fmtTime(l.at)} · ${esc(l.admin_name || '?')}${l.target_name ? ` → ${esc(l.target_name)}` : ''}${l.detail ? ` · ${esc(Object.values(l.detail).join(' '))}` : ''}</small></div></li>`).join('')}</ul>` : '<p class="mtext">Noch keine Aktionen.</p>';
  }
  if (d && tab === 'games') {
    list = d.length ? `<ul class="alist">${d.map((g) => `<li>
      <div class="arow"><b>${esc(g.code)}</b><span class="abadge ${g.status}">${g.status === 'lobby' ? 'Warteraum' : g.paused_at ? '⏸ pausiert' : g.status === 'playing' ? 'läuft' : 'beendet'}</span>
        <small>${(g.players || []).map((p) => esc(p.name)).join(' · ')}${g.phase ? ` · ${PHASE_NAMES[g.phase] || esc(g.phase)}` : ''} · ${fmtTime(g.updated_at)}</small></div>
      <div class="aacts">${g.status === 'playing' ? (g.paused_at ? `<button type="button" class="abtn primary" data-m="resumeGame" data-v="${esc(g.id)}">▶ Fortsetzen</button>` : `<button type="button" class="abtn" data-m="pauseGame" data-v="${esc(g.id)}">⏸ Pausieren</button>`) : ''}${g.status === 'playing' ? `<button type="button" class="abtn" data-m="undoGame" data-v="${esc(g.id)}">⏪ Zug zurück</button>` : ''}${confirmBtn(`game:${g.id}`, 'Löschen', 'delGame', g.id)}</div>
    </li>`).join('')}</ul>` : '<p class="mtext">Gerade gibt es keine Spiele.</p>';
  }
  if (d && tab === 'results') {
    list = (d.length ? `<ul class="alist">${d.map((r) => `<li>
      <div class="arow"><b>${fmtTime(r.created_at)}</b><small>${(r.rows || []).map((x) => `${x.won ? '🏆 ' : ''}${esc(x.name)} ${x.score}`).join(' · ')}</small></div>
      <div class="aacts">${confirmBtn(`res:${r.game_id}`, 'Entfernen', 'delResult', r.game_id)}</div>
    </li>`).join('')}</ul>` : '<p class="mtext">Noch keine Ergebnisse.</p>')
      + (d.length ? `<div class="afoot">${confirmBtn('resall', 'Bestenliste zurücksetzen', 'resetResults', '')}</div>` : '');
  }
  if (d && tab === 'errors') {
    list = (d.length ? `<ul class="alist">${d.map((e) => `<li>
      <div class="arow"><b>${esc(e.name)}</b><span class="abadge">v${esc(e.version || '?')}</span><small>${fmtTime(e.created_at)}${e.context?.phase ? ` · ${PHASE_NAMES[e.context.phase] || esc(e.context.phase)}` : ''}</small></div>
      <code class="aerr">${esc(e.message)}</code>
    </li>`).join('')}</ul><div class="afoot">${confirmBtn('errall', 'Alle löschen', 'clearErrors', '')}</div>` : '<p class="mtext">Keine Fehler gemeldet. 🎉</p>');
  }
  return `<h2>⚙ Admin</h2><div class="atabs">${tabs}</div>
    ${modal.okMsg ? `<div class="okmsg">${esc(modal.okMsg)}</div>` : ''}${modal.error ? `<div class="error">${esc(modal.error)}</div>` : ''}${list}`;
}

// ---------- Demo für Screenshots ----------

function demo(kind) {
  if (params.get('shopav')) shopAvatars.set('u2', params.get('shopav'));
  if (params.get('fits')) { shopOutfits.set('u2', { brust: 'brust:goldruestung', beine: 'beine:raketenstiefel', ding: 'ding:donnerhammer' }); shopOutfits.set('u3', { ding: 'ding:gummihuhn' }); shopOutfits.set('u4', { kopf: 'kopf:krone', ding: 'ding:egitarre' }); ['u2', 'u3', 'u4'].forEach((id, k) => { if (!shopAvatars.get(id)) shopAvatars.set(id, ['boersen-gauner', 'opa-ratte', 'disco-kuh'][k]); }); } // v0.91 Demo
  if (params.get('titles')) { shopTitles = new Map([['u2', ['krone']], ['u3', ['rattenschwanz']], ['u4', ['geldregen']], ['u1', ['krone', 'geldregen']]]); }
  if (params.get('podw')) { const [w, d, l] = params.get('podw').split(':'); shopOutfits.set(w, { ding: `ding:${d}`, plus: { [`ding:${d}`]: Number(l) } }); } // v2.13 Screenshots: ?podw=u2:donnerhammer:6
  if (params.get('vsw')) params.get('vsw').split(',').forEach((x) => { const [w, l] = x.split(':'); shopOutfits.set(w, { ding: 'ding:donnerhammer', plus: { 'ding:donnerhammer': Number(l) } }); }); // v2.46 Screenshots VS-Hintergrund: ?vsw=u1:3,u2:9
  if (params.get('heavy')) { const L = Number(params.get('heavy')); const W = ['drachenwacht', 'flammenschwert', 'regenbogenklinge', 'einhornlanze']; ['u1', 'u2', 'u3', 'u4'].forEach((id, k) => shopOutfits.set(id, { kopf: 'kopf:kosmoskrone', brust: 'brust:sternenmantel', beine: 'beine:kometenstiefel', ding: `ding:${W[k]}`, plus: { [`ding:${W[k]}`]: L } })); } // v2.58.2 Leistungstest: alle mit Set + Waffe +10 (?heavy=10)
  if (params.get('allav')) [['u1', 'alp-quasselt'], ['u2', 'nico-schreit'], ['u3', 'bennet-verletzt'], ['u4', 'kuh-kaiser']].forEach(([id, av]) => shopAvatars.set(id, av));
  const demoProfiles = { u1: ['Alp', 'pferd', '#1D5FC2'], u2: ['Nico', 'schwein', '#B8285F'], u3: ['Bennet', 'esel', '#0B7A68'], u4: ['Mo', 'hahn', '#B58A00'] };
  Object.entries(demoProfiles).forEach(([id, [name, animal, color]]) => profiles.set(id, { id, name, animal, color }));
  if (params.get('admin')) ui.isAdmin = true; // v2.18.4: auch im Testspiel (Screenshots/Tests)
  if (kind === 'testspiel' || kind === 'testspiel3') { me = { id: 'u1', name: 'Alp' }; return startLocalGame(kind === 'testspiel3' ? 3 : 4, params.get('teams') && kind === 'testspiel' ? { teams: true } : null); } // v0.85: &teams=1
  if (kind === 'testspiel2') { me = { id: 'u1', name: 'Alp' }; return startLocalGame(2, { duo: true }); } // v0.77 Zu zweit
  me = { id: 'u1', name: 'Alp' };
  if (params.get('scene')) setTimeout(() => showScene({ kind: params.get('scene'), from: params.get('sfrom') || 'u1', to: params.get('sto') || null, partner: params.get('spartner') || null, seed: Number(params.get('seed')) || 0, lvl: Number(params.get('lvl')) || 0, ding: params.get('ding') || 'ding:donnerhammer', k: Number(params.get('k')) || 1 }), Number(params.get('sdelay')) || 300); // Screenshots: Figuren-Theater
  if (params.get('punch')) { ui.isAdmin = true; setTimeout(() => showPunch(params.get('pfrom') || 'u1', params.get('punch')), 300); } // Screenshots: Prügel-Animation
  if (kind === 'login' || kind === 'create') { ui.screen = 'login'; auth.mode = kind === 'create' ? 'create' : 'login'; me.name = ''; return render(); }
  if (params.get('react')) reactions.set(params.get('react'), { text: params.get('rtext') === 'ehrlich' ? EHRLICH : params.get('rtext') === 'unehrlich' ? UNEHRLICH : params.get('rtext') === 'mehr' ? REACTIONS[2] : params.get('rtext') === 'lach' ? '😂' : params.get('rtext') === 'nico' ? 'Nico, schrei nicht!' : 'Bluff!', from: params.get('reactfrom') || null, until: Date.now() + 600000 });
  if (params.get('pick')) gameLocal.reactTo = params.get('pick'); if (params.get('rptab')) gameLocal.rpTab = params.get('rptab');
  if (params.get('score')) gameLocal.scoreOpen = params.get('score');
  if (params.get('oldv')) versions = { u3: '0.11.0' };
  if (params.get('admin')) ui.isAdmin = true;
  if (params.get('mode')) ui.mode = params.get('mode'); // v0.73 Screenshot: ?demo=start&mode=classic|turbo|boerse|join
  if (params.get('recap')) gameLocal.recap = true;
  ui.editingName = kind === 'name';
  if (kind === 'name') me.name = '';
  ui.games = [
    { id: 'g1', code: 'KUHX', host: 'u2', players: [{ id: 'u2', name: 'Nico' }, { id: 'u3', name: 'Lea' }] },
    { id: 'g2', code: 'MUHH', host: 'u4', players: [{ id: 'u4', name: 'Jana' }] },
    { id: 'g3', code: 'ESEL', host: 'u5', players: [{ id: 'u5', name: 'Mo' }, { id: 'u6', name: 'Sally' }, { id: 'u7', name: 'Liam' }, { id: 'u8', name: 'Chris' }] },
  ];
  if (kind === 'room') {
    ui.screen = 'room';
    ui.game = { id: 'g0', code: 'HOFX', host: params.get('guest') ? 'u2' : 'u1', status: 'lobby', version: 2, players: [{ id: 'u1', name: 'Alp' }, { id: 'u2', name: 'Nico' }, { id: 'u3', name: 'Lea' }],
      state: params.get('money') ? { settings: { money: { 200: 4, 0: 5, 50: 2 } } } : params.get('teams') ? { settings: { teams: true, missions: true } } : params.get('stake') ? { settings: { stake: 5, stakeOk: { u2: true } } } : params.get('turbo') ? { settings: { turbo: true, tradeTimer: 20 } } : params.get('boerse') ? { settings: { boerse: true } } : null };    if (params.get('join')) setTimeout(() => { ui.game = { ...ui.game, players: [...ui.game.players, { id: 'u4', name: 'Mo' }] }; render(); }, 300); // Screenshots: jemand steigt ein
  }
  const demoState = buildDemoState(kind, gameLocal);
  if (kind === 'turn' || kind === 'menu') online = new Set(['u1', 'u2', 'u4']); // Lea offline zeigen
  if (kind === 'start') ui.myGames = [{ id: 'g9', players: [{ name: 'Alp' }, { name: 'Nico' }, { name: 'Lea' }], state: { phase: 'turn', turn: 0, players: [{ id: me.id }] } }];
  if (demoState && params.get('herd')) { const me0 = demoState.players[0]; ['hahn', 'gans', 'katze', 'hund', 'schaf', 'ziege', 'esel', 'schwein', 'kuh', 'pferd'].forEach((id, k) => { me0.animals[id] = 1 + (k % 3); }); me0.rats = 2; } // Screenshots: volle Auslage
  if (demoState && params.get('cash')) { const n = Number(params.get('cash')); const vals = [0, 10, 10, 20, 50, 100, 200, 500]; demoState.players[0].money = Array.from({ length: n }, (_, k) => vals[k % vals.length]).sort((x, y) => x - y); } // Screenshots: viele Geldkarten
  if (demoState && params.get('ev')) demoState.lastEvent = { n: 1, ...({ special: { type: 'special_won', buyer: 'u1', payer: 'u1', payee: 'u2', animal: 'pferd', count: 3 }, auction: { type: 'auction_won', buyer: 'u3', payee: 'u4', animal: 'schwein', amount: 130 }, self: { type: 'auction_won', buyer: 'u2', payee: 'u3', animal: 'kuh', amount: 90, self: true }, trade: { type: 'trade', accepted: true, offer: [10, 20], offerSum: 30, winner: 'u2', challenger: 'u2', target: 'u4', animal: 'ziege', count: 2 }, money: { type: 'money_drawn', player: 'u1', value: 50 }, rat: { type: 'rat_taken', player: 'u3', count: 3 }, ratgot: { type: 'rat_taken', player: 'u1', count: 3, cards: [50, 10, 0] }, gift: { type: 'special_won', buyer: 'u3', animal: 'kuh', count: 0 }, specialself: { type: 'special_won', buyer: 'u1', payer: 'u1', payee: 'u3', animal: 'kuh', count: 4, self: true } })[params.get('ev')] }; // Screenshots: Ereigniszeile
  if (demoState && params.get('bots')) demoState.autoplay = params.get('bots').split(',');
  if (params.get('takeover')) online = new Set(['u1', 'u2', 'u4']);
  if (demoState) {
    ui.screen = 'playing';
    ui.game = { id: 'g0', code: 'HOFX', host: 'u1', status: 'playing', version: 5, players: demoState.players, state: demoState };
  }
  if (params.get('modal')) { modal = { kind: params.get('modal'), gifts: [{ from: 'Nico', item: params.get('gift') || 'ding:egitarre' }], pin: '4821', stats: params.get('modal') === 'stats' ? DEMO_STATS : undefined, raw: params.get('modal') === 'stats' ? DEMO_RAW() : undefined }; }
  if (params.get('modal') === 'stats') { modal.hall = DEMO_HALL; modal.hallTab = params.get('htab') || 'wins'; } // v2.18 Screenshots: ?modal=stats&htab=plus
  if (params.get('modal') === 'mystats') { modal.all = DEMO_ALLSTATS(); if (params.get('pid')) modal.pid = params.get('pid'); if (params.get('gid')) modal.gid = params.get('gid'); }
  if (params.get('modal') === 'kasse') modal.kasse = DEMO_KASSE;
  if (params.get('modal') === 'sound' && params.get('grp')) modal.sndOpen = params.get('grp'); // v2.49 Screenshots: ?modal=sound&grp=Tiere
  if (params.get('modal') === 'studio') { myReactions(); setPeople([['u1', 'Alp'], ['u2', 'Nico'], ['u3', 'Bennetto']]); demoVoices(me.id || 'me'); studioDemo(params.get('line') || 'n30', params.get('take') === '1'); } // v2.38 Screenshots
  if (params.get('modal') === 'admin') { modal.tab = params.get('tab') || 'users'; modal.adminData = { ...ADMIN_DEMO }; modal.pwFor = params.get('pwfor') || null; modal.confirm = params.get('confirm') || null; }
  render();
  if (demoState) return;
  // In der Demo nichts speichern oder senden
  if (!params.get('klick')) app.addEventListener('click', (e) => { if (ui.screen !== 'playing' && e.target.closest('button')) e.stopPropagation(); }, true); // ?klick=1: Startseite in der Demo durchklicken (Tests)
}

// ---------- Start ----------

async function main() {
  if (DEMO) return demo(DEMO);
  app.innerHTML = '<section class="center-msg"><h2>Team Rockets Tier Börse</h2><p>Verbinde …</p></section>';
  let loggedIn;
  try {
    loggedIn = await connect();
  } catch (e) {
    app.innerHTML = '<section class="center-msg"><h2>Keine Verbindung</h2><p>Bitte Internet prüfen und die Seite neu laden.</p></section>';
    return;
  }
  if (!loggedIn) { ui.screen = 'login'; return render(); }
  afterLogin();
}

main();
if (DEMO && params.get('tut')) setTimeout(() => { openModal('tutorial'); modal.step = Number(params.get('tut')) - 1 || 0; render(); }, 400); // Screenshot: ?demo=start&tut=1 … 8
if (DEMO && params.get('kpop')) setTimeout(() => { shopMe.streak = 3; shopMe.daily = true; shopMe.bonus = { claimed: true, day: 3, amount: 50, next: 60, plan: [30, 40, 50, 60, 70, 80, 100] }; openModal('kistepop'); render(); }, 400); // Screenshot: ?demo=start&kpop=1
