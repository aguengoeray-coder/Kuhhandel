import { RECIPES, RECIPE_NEED, recipesFor, dingOff, SLOTS, RARITIES, BOX_ITEMS, BOX_PRICE, PITY_LEGEND, PITY_EPIC, itemInfo, ownedParts, fullOutfit, setOf, SET_FX, partName, BOX_SETS, setPrice, boxSetOf, boxSetProgress, boxSetParts, dingArt, weaponAura, ENH, SALVAGE, RAR_ORDER, LUCK_PRICE, EARN, WAFFE_BOX_PRICE, BOX_BONUS, DUPE_MAX, REPAIR, LUCK_BIG_PRICE } from './outfits.js';
import { snapScroll, restoreScroll } from './keepscroll.js';
import { SHOP_DESIGNS } from './theme.js';
import { SHOP_AVATARS, SHOP_AVATAR_CSS, SHOP_AVATAR_FULL_CSS, shopAvatarFull } from './shopavatars.js';

export const SHOP_SAYINGS = [
  { id:'spruch-daumen', text:'👍👍', price:10 },
  { id:'spruch-passt-schon', text:'Passt schon, passt schon!', price:10 },
  { id:'spruch-blablabla', text:'BLABLABLABLA!!', price:10 },
  { id:'spruch-nico', text:'Nico, schrei nicht!', price:10 },
  { id:'spruch-gute-idee', text:'Das ist eine gute Idee!', price:10 },
  { id:'spruch-ihh', text:'IHH, du Ekliger!', price:10 },
  { id:'spruch-bastard', text:'Bastard', price:10 },
  { id:'spruch-gute-ideen', text:'Ich habe nur gute Ideen', price:20 },
  { id:'spruch-dickes-huhn', text:'Ich bin das dicke Huhn und gehe heute schwimmen', price:10 },
  { id:'spruch-dumme-kuh', text:'Hey, du bist eine dumme Kuh!', price:10 },
  { id:'spruch-hunger', text:'Ich habe Hunger', price:10 },
  { id:'spruch-bau-mal', text:'Bau mal einen', price:10 },
  { id:'spruch-kurzer', text:'Lass uns auf einen Kurzen zu den ukrainischen Nachbarn', price:10 },
  { id:'spruch-schmatz', text:'Schmatz nicht!!', price:10 },
  { id:'spruch-how-old', text:'Can I ask you by any chance how old you are? 📱', price:10 }
];
// v0.63 Eigener Spruch: Text selbst wählen (1–40 Zeichen), jederzeit kostenlos änderbar
export const SHOP_CUSTOM = { id:'spruch-eigener', name:'Eigener Spruch', price:50, max:40 };
// v0.61 Emotes: Fähigkeiten für deine Figur (Admins haben sie immer)
export const SHOP_EMOTES = [
  { id:'emote-pruegel', name:'Verprügeln', icon:'🥊', price:100, text:'Deine Figur läuft zu einem Mitspieler und verprügelt ihn – Comic-Staubwolke mit POW! BAM! KLATSCH!' },
  { id:'emote-waffe', scene:'waffe', name:'Nahkampf-Angriff', icon:'⚔️', price:200, text:'Lauf hin und greif mit deiner getragenen Waffe an – je höher die Stufe, desto krasser: +0 Wurf · +1 Blitz · +2 Eis (friert ein) · +3 Feuersturm · +4 Lila-Laser (verwirrt, kotzt) · +5 blaues Feuer mit Tornados · +6 Donnerblitze – heult und liegt 10 s K.O. Seltene Waffen hauen größer zu. Nur Show, alle 5 Sekunden.' },
  { id:'emote-waffe-plus', scene:'waffe2', name:'Fernkampf-Angriff', icon:'🎯', price:300, text:'Fernkampf vom eigenen Platz: deine Figur lädt die Waffe auf und schießt quer über den Tisch – +0 Bumerang · +1 Blitzstrahl · +2 Froststrahl · +3 Flammenwerfer · +4 Lila-Dauerlaser · +5 blauer Riesenlaser mit Tornados · +6 Donnerstrahl mit Blitzhagel und 10 s K.O. Stärker und länger als der Nahkampf-Angriff. Nur Show, alle 5 Sekunden.' },
  { id:'emote-spezial', scene:'spezial', name:'Spezialattacke', icon:'💥', price:400, text:'Die Figur lädt sich auf, leuchtet in der Farbe ihrer Waffenstufe und legt einen völlig übertriebenen Angriff hin: Sprung mit Feuer, Anschleichen mit Gift, Donner vom Himmel …' }, // v2.19 (Alp Go 04.12.)
  { id:'emote-flaeche', scene:'flaeche', name:'Flächenschaden', icon:'🌋', price:500, text:'Deine Figur schreit, alles bebt – dann trifft ein gewaltiger Angriff ALLE Mitspieler gleichzeitig. Art des Angriffs nach deiner Waffenstufe.' }, // v2.20 (Alp Go 04.12.)
  // v0.67 Figuren-Theater als Emotes (Alp: alle im Shop, interaktive teurer als Sprüche)
  { id:'emote-auslachen', scene:'laugh', name:'Auslachen', icon:'😂', price:60, text:'Deine Figur watschelt hin, zeigt auf ihn und kugelt sich vor Lachen am Boden – HA! HA! HA!' },
  { id:'emote-schleimen', scene:'schleim', name:'Schleimen', icon:'🍯', price:60, text:'Hinwatscheln, Schulter klopfen, Herzchen – und ein Schein wird zugesteckt (nur Show).' },
  { id:'emote-torte', scene:'torte', name:'Torte ins Gesicht', icon:'🥧', price:80, text:'Mit einer Sahnetorte hinlaufen, ausholen – mitten ins Gesicht. Die Sahne klebt noch eine Weile.' },
  { id:'emote-verschwoerung', scene:'verschwoerung', name:'Verschwörung', icon:'🤫', price:100, text:'Du und ein zufälliger Komplize trefft euch in der Mitte, tuschelt, zeigt auf ihn – und pfeift unschuldig.' },
  { id:'emote-baum', scene:'baum', name:'Baum-Runde', icon:'🌿', price:120, text:'Alle setzen sich um den Stapel: Schale, Gras, drehen – und der Joint geht reihum. Für den ganzen Tisch.' }
];
// Szene → Shop-Artikel (für die Freischaltung im Spiel)
export const SCENE_ITEM = Object.fromEntries(SHOP_EMOTES.filter((x) => x.scene).map((x) => [x.scene, x.id]));
const AVATARS = SHOP_AVATARS.map(({id,name,tier,price,animal}) => ({id,name,tier,price,animal}));
const TIERS = [
  { id:'selten', label:'Selten', items:AVATARS.filter(x=>x.tier==='selten') },
  { id:'episch', label:'Episch', items:AVATARS.filter(x=>x.tier==='episch') },
  { id:'legendaer', label:'Legendär', items:AVATARS.filter(x=>x.tier==='legendaer') },
  { id:'kult', label:'Kult', items:AVATARS.filter(x=>x.tier==='kult') }
];
// Goldene Dublone als eigenes Zeichen (statt „D“) – sieht auf allen Geräten gleich aus
export const DUB = '<i class="dub" role="img" aria-label="Dublonen"></i>';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tierName = (t) => t === 'legendaer' ? 'Legendär' : t[0].toUpperCase()+t.slice(1);

function addAvatarCss() {
  if (document.getElementById('shop-avatar-runtime-css')) return;
  const style = document.createElement('style');
  style.id = 'shop-avatar-runtime-css';
  style.textContent = SHOP_AVATAR_CSS + SHOP_AVATAR_FULL_CSS;
  document.head.append(style);
}

/** ctx = { me:{id,name}, balance, owned:Set<itemId>, activeAvatar,
 * buy(itemId):Promise, setAvatar(id):Promise, close() } */
export function renderShop(root, ctx) {
  // v1.2.1 Zuverlässige Knöpfe auf dem Handy: ein Tipp = sofort auslösen (beim Loslassen), auch wenn iOS den „click“
  // verschluckt (z. B. direkt nach dem Scrollen oder wenn sich der Knopf beim Drücken verändert). Der doppelte click danach wird ignoriert.
  if (!root.dataset.fasttap) {
    root.dataset.fasttap = '1';
    let down = null, fired = null;
    const pick = (e) => e.target.closest && e.target.closest('button:not([disabled]), [data-tryitem], [role="tab"]');
    root.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return; const el = pick(e); down = el && root.contains(el) ? { el, x: e.clientX, y: e.clientY, t: Date.now() } : null; }, { passive: true });
    root.addEventListener('pointercancel', () => { down = null; });
    root.addEventListener('pointerup', (e) => {
      const d = down; down = null; if (!d) return;
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12 || Date.now() - d.t > 900) return; // gewischt/lange gehalten = kein Tipp
      if (pick(e) !== d.el || !d.el.isConnected) return;
      fired = { el: d.el, until: Date.now() + 700 }; e.preventDefault(); d.el.click(); fired.synthetic = false;
    });
    root.addEventListener('click', (e) => {
      if (!fired || Date.now() > fired.until) return;
      if (e.isTrusted) { e.stopPropagation(); e.preventDefault(); fired = null; } // echter click nach unserem Tipp → nicht doppelt
    }, true);
  }

  if (!root || !ctx || typeof ctx.buy !== 'function' ||
      typeof ctx.setAvatar !== 'function' || typeof ctx.close !== 'function') {
    throw new TypeError('renderShop benötigt root und einen vollständigen Shop-Kontext.');
  }
  addAvatarCss();
  let balance = Math.max(0, Number(ctx.balance) || 0);
  // v2.7 (Alp 03.12.): nur noch Dublonen + Glückstränke (Essenz entfällt); Plus und gewählter Leuchteffekt je Gegenstand
  let luck = Number(ctx.luck) || 0; let useLuck = false; let luckBig = Number(ctx.luckBig) || 0; let useBig = false; /* v2.17 großer Trank */ let ladPrev = null; let askNoLuck = null; let dupePrev = false; let keepLeg = true; // v2.9.3 Schmiede: Stufen-Vorschau (v2.14 Fix: Variablen standen versehentlich im Kommentar)
  const plusMap = { ...(ctx.plusMap || {}) }; const fxMap = { ...(ctx.fxMap || {}) };
  const shownPlus = () => { const m = {}; for (const [id, p] of Object.entries(plusMap)) { const f = fxMap[id] != null ? Math.min(fxMap[id], p) : p; if (f > 0) m[id] = f; } return m; };
  let enhFx = null; // { st: 'smith' | 'done', id, res }
  const owned = new Set(ctx.owned || []);
  let activeAvatar = ctx.activeAvatar || null;
  let freeLeft = Math.max(0, Number(ctx.freeLeft) || 0); // v0.58: zwei Sprüche gratis
  let customText = ctx.customText || ''; // v0.63
  let busy = false;
  let notice = '';
  let noticeKind = 'info';

  // v2.5 (Alp): vier Bereiche – Ausrüstung, Kuh-Kiste, Schmiede, Laden (Sets/Figuren/Designs/Sprüche/Emotes). Shop-Knopf → Kiste, Figur → Ausrüstung
  const LADEN = ['sets', 'avatare', 'designs', 'sprueche', 'emotes'];
  let lsub = 'sets';
  let tab = ctx.only ? 'garderobe' : ctx.tab || 'kiste';
  if (LADEN.includes(tab)) { lsub = tab; tab = 'laden'; } else if (!['garderobe', 'kiste', 'schmiede', 'laden'].includes(tab)) tab = 'kiste';
  let fsel = null; let fmode = 'plus'; let salvSel = null; let bookOn = false; let fxPick = false; let ladenSel = null;
  const only = null;
  let offer = null; const recent = [];
  if (typeof ctx.dailyOffer === 'function') Promise.resolve(ctx.dailyOffer()).then((o) => { offer = o || null; render(); }, () => {});
  // NEU-Schilder: was seit dem letzten Ansehen dazukam (auf diesem Gerät); beim allerersten Mal gilt alles als gesehen
  const SKEY = 'kh_seen_' + ((ctx.me && ctx.me.id) || 'gast');
  const seen = (() => { try { const v = JSON.parse(localStorage.getItem(SKEY) || 'null'); return Array.isArray(v) ? new Set(v) : null; } catch { return null; } })() || new Set(ctx.inventory || []);
  const saveSeen = () => { try { localStorage.setItem(SKEY, JSON.stringify([...seen])); } catch { /* egal */ } };
  saveSeen();
  const isNew = (id) => inventory.has(id) && !seen.has(id);
  const markSeen = (id) => { if (id && !seen.has(id)) { seen.add(id); saveSeen(); } };
  // v0.94 Outfit-Speicher (v2.9.1: 5 Plätze, im Konto + Gerät)
  const PKEY = 'kh_outfits_' + ((ctx.me && ctx.me.id) || 'gast');
  let presets = Array.isArray(ctx.presets) && ctx.presets.some(Boolean) ? ctx.presets.slice(0, 5) : (() => { try { const v = JSON.parse(localStorage.getItem(PKEY) || '[]'); return Array.isArray(v) ? v.slice(0, 5) : []; } catch { return []; } })();
  let presetSel = 0;
  let infoId = null; // v0.96 zuletzt angetipptes Teil → Info-Kasten
  // v0.96 Chance pro Kiste: Seltenheits-Chance / Anzahl Teile dieser Seltenheit (Saison-Teile nur in ihrem Monat)
  const RAR_P = { gewoehnlich: 0.60, selten: 0.27, episch: 0.10, legendaer: 0.03 };
  const chanceOf = (id) => { const it = BOX_ITEMS[id]; if (!it) return null; if (it.forge) return -1; const mon = new Date().getMonth() + 1; if (it.month && it.month !== mon) return 0;
    const n = Object.values(BOX_ITEMS).filter((x) => x.rarity === it.rarity && (!x.month || x.month === mon)).length; return RAR_P[it.rarity] / Math.max(1, n); };
  const RNAME = { gewoehnlich: 'Gewöhnlich', selten: 'Selten', episch: 'Episch', legendaer: 'Legendär', mythisch: '🌈 Mythisch' };
  const infoHtml = (id) => { if (!id) return ''; const it = itemInfo(id); const has = inventory.has(id) || partsOwned().has(id); const n = (ctx.invCount || {})[id] || (has ? 1 : 0); const ch = chanceOf(id); const st = boxSetOf(id);
    // v1.2.1 kompakt: Name + eine Zeile mit Seltenheit · Anzahl · Herkunft
    const src = ch === null ? '🛒 Avatar' : ch === -1 ? '⚒️ nur Schmiede (2× gleiches Legendär)' : ch === 0 ? '📦 nur im ' + MONTHS[it.month - 1] : '📦 ' + (ch * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' %';
    return '<div class="wd-info r-' + rarOf(id) + '"><b>' + esc(it ? it.name : partName(id, avName)) + '</b><span>' + (it ? RNAME[it.rarity] || '' : 'Avatar-Teil') + (st ? ' · ' + BOX_SETS[st].icon + ' ' + esc(BOX_SETS[st].name) : '') + ' · ' + (has ? (n > 1 ? n + '× ✓' : '✓') : '🔒') + ' · ' + src + '</span>' + giftHtml(id, n) + '</div>'; };
  // v2.5 Schmiede: Verstärken (Chance, Bruch, Trank), Verwerten, Leuchteffekt wählen
  // v2.25 Schmiede 2.0: Kleidung – Gewöhnlich/Selten 2 Teile, Episch/Legendär 3 Teile (= shop_combine_wear)
  const MYTH_WEAR = { kopf: 'kopf:kosmoskrone', brust: 'brust:sternenmantel', beine: 'beine:kometenstiefel' };
  const wearNeed = (id) => ({ gewoehnlich: 2, selten: 2, episch: 3, legendaer: 3 }[rarOf(id)] || 0);
  const enhChance = (p) => Math.min(100, ENH.chance[p] + (useLuck ? ENH.luck : 0) + (useBig ? ENH.luckBig : 0));
  const bigWeapon = (id, lvl) => { const off = dingOff(id); /* v2.23 (Alp: „bei Schwert und Schild sieht man nur das Schwert“): Zweihand zeigt beide Teile */ const art = off ? '<g transform="translate(-14 0)"><g transform="translate(192 0) scale(-1 1)">' + off + '</g></g><g transform="translate(6 0)">' + dingArt(id) + '</g>' : dingArt(id); const w = lvl ? weaponAura(lvl, art, id) : null;
    return '<span class="bigw"><svg viewBox="62 16 68 146" aria-hidden="true"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient>' + (w ? w.defs : '') + '</defs><g class="sa-ding' + (lvl ? ' plus-glow pl-' + lvl : '') + '">' + (w ? w.back : '') + art + (w ? w.front : '') + '</g></svg></span>'; };
  const riskHtml = (p) => {
    if (useBig) return '<div class="tv-risk ok">⚗️ <b>Großer Trank:</b> +' + ENH.luckBig + ' %' + (useLuck ? ' (mit kleinem +' + (ENH.luck + ENH.luckBig) + ' %)' : '') + ' – bei Fehlschlag bleibt die Stufe sicher. Nichts bricht, nichts fällt.</div>';
    if (useLuck) return p >= ENH.luckDropFrom ? '<div class="tv-risk mid">🧪 <b>Mit Trank:</b> +' + ENH.luck + ' %, nichts bricht – aber bei Fehlschlag fällt die Waffe mit ' + ENH.luckDrop + ' % eine Stufe (+' + p + ' → +' + (p - 1) + ').</div>' : '<div class="tv-risk ok">🧪 <b>Mit Trank:</b> +' + ENH.luck + ' % und bei Fehlschlag bleibt die Stufe. Nichts geht kaputt.</div>';
    if (!ENH.brk[p]) return '<div class="tv-risk calm">Bei Fehlschlag bleibt die Stufe. Kein Bruch.</div>';
    return '<div class="tv-risk bad">💥 <b>Ohne Trank: ' + ENH.brk[p] + ' % Bruchgefahr</b> bei Fehlschlag – ' + (cntOf(fsel) > 1 ? 'ein Exemplar ist dann weg.' : 'die Waffe ist dann weg!') + '</div>';
  };
  // Töne (im Browser erzeugt) + Vibration (Android; iPhone kann das im Browser nicht – dort wackelt der Bildschirm)
  // v2.35.3 echte Sounds (Amboss, Truhe) – sounds.js erst im Browser laden (Tests laufen ohne document)
  const playFile = (k) => { import('./sounds.js').then((m) => m.playSound(k)).catch(() => {}); };
  const sfx = (kind) => { if (kind === 'hit') { playFile('amboss'); return; } try { const ac = typeof ctx.audio === 'function' ? ctx.audio() : null; if (!ac) return; const t = ac.currentTime; const g = ac.createGain(); g.connect(ac.destination);
    const tone = (f, f2, d, type = 'square', v = 0.12, at = 0) => { const o = ac.createOscillator(); const gg = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + at + d); gg.gain.setValueAtTime(v, t + at); gg.gain.exponentialRampToValueAtTime(0.001, t + at + d); o.connect(gg); gg.connect(g); o.start(t + at); o.stop(t + at + d + 0.02); };
    const noise = (d, v = 0.25, at = 0, hp = 800) => { const b = ac.createBuffer(1, Math.floor(ac.sampleRate * d), ac.sampleRate); const ch = b.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length) ** 2; const src = ac.createBufferSource(); src.buffer = b; const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const gg = ac.createGain(); gg.gain.value = v; src.connect(f); f.connect(gg); gg.connect(g); src.start(t + at); };
    if (kind === 'hit') { noise(0.12, 0.35, 0, 1800); tone(1900, 1500, 0.25, 'triangle', 0.08); tone(120, 60, 0.12, 'sine', 0.3); }
    else if (kind === 'ok') [523, 659, 784, 1047].forEach((f, k) => tone(f, 0, 0.35, 'triangle', 0.13, k * 0.09));
    else if (kind === 'fail') { tone(392, 330, 0.25, 'triangle', 0.1); tone(330, 262, 0.35, 'triangle', 0.1, 0.18); }
    else if (kind === 'down') { tone(440, 220, 0.5, 'sawtooth', 0.08); }
    else if (kind === 'break') { noise(0.6, 0.5, 0, 400); tone(200, 50, 0.6, 'sawtooth', 0.15); }
    else if (kind === 'salv') { noise(0.25, 0.15, 0, 2500); tone(880, 1320, 0.3, 'sine', 0.08, 0.1); }
  } catch { /* ohne Ton */ } };
  const buzz = (pat) => { try { if (navigator.vibrate) navigator.vibrate(pat); } catch { /* egal */ } };
  const ENH_TXT = { ok: '✨ Geuppt!', fail: '😬 Daneben – Stufe bleibt', safe: '🧪 Daneben – der Trank hat dich gerettet', down: '⬇ Daneben – die Waffe fällt eine Stufe', break: '💥 ZERBROCHEN!' };
  const enhFxHtml = () => {
    if (!enhFx) return '';
    const p0 = enhFx.from;
    if (enhFx.st === 'smith') return '<div class="tv-smith" data-enhskip><div class="tvs-stage"><div class="tvs-glow"></div><div class="tvs-w">' + bigWeapon(enhFx.id, 0) + '</div><span class="tvs-anvil"></span><span class="tvs-hammer">🔨</span><span class="tvs-sparks">' + Array.from({ length: 14 }, (_, k) => '<i style="--a:' + (k * 26) + 'deg;--d:' + ((k % 3) * 40) + 'ms"></i>').join('') + '</span>' +
      '<b class="tvs-txt">+' + p0 + ' → +' + (p0 + 1) + ' · ' + enhFx.ch + ' %' + (enhFx.luck ? ' · 🧪' : '') + (enhFx.big ? ' · ⚗️' : '') + '</b></div></div>';
    const r = enhFx.res; const info = itemInfo(enhFx.id); const lvl = r.result === 'break' ? 0 : r.plus;
    return '<div class="tv-smith done r-' + r.result + '"><div class="tvs-stage"><div class="tvs-glow"></div><div class="tvs-w' + (r.result === 'break' ? ' broken' : '') + '">' + bigWeapon(enhFx.id, lvl) + (r.result === 'break' ? '<span class="tvs-shards">' + Array.from({ length: 10 }, (_, k) => '<i style="--a:' + (k * 36) + 'deg"></i>').join('') + '</span>' : '') + '</div>' +
      '<div class="tvs-info"><b class="tvs-title">' + ENH_TXT[r.result] + '</b><span class="tvs-name">' + esc(info ? info.name : enhFx.id) + (r.result === 'break' ? (r.left > 0 ? ' · noch ' + r.left + '× übrig (+0)' : ' ist weg') : ' <b class="plus-badge pl-' + lvl + '">+' + lvl + '</b>') + (r.result === 'down' ? ' (vorher +' + p0 + ')' : '') + '</span>' +
      againHtml(enhFx.id, r) + '<button class="tv-btn ghost small" data-enhok>Weiter</button></div></div></div>'; /* v2.33.2 (Alp): Waffe groß links im Fokus, rechts schmal Ergebnis + Tränke + Nochmal */
  };
  const againHtml = (id, r) => { // v2.27: „Nochmal“ direkt im Ergebnis, Trank gleich mit wählen oder kaufen
    if (r.result === 'break') return '';
    const p = plusMap[id] || r.plus || 0; if (p >= ENH.max) return '';
    const ch = enhChance(p); const dub = ENH.dub[p];
    // v2.33.2 (Alp): beide Tränke direkt hier – klein, damit die Waffe im Mittelpunkt bleibt
    const lk = luck ? '<button class="tvs-pot' + (useLuck ? ' on' : '') + '" data-useluck><b>🧪 ' + (useLuck ? 'an' : 'aus') + '</b><small>+' + ENH.luck + ' % · ' + luck + '×</small></button>'
      : '<button class="tvs-pot buy" data-buyluck ' + (balance < LUCK_PRICE || busy ? 'disabled' : '') + '><b>🧪 kaufen</b><small>' + LUCK_PRICE + ' ' + DUB + '</small></button>';
    const bg = luckBig ? '<button class="tvs-pot big' + (useBig ? ' on' : '') + '" data-usebig><b>⚗️ ' + (useBig ? 'an' : 'aus') + '</b><small>+' + ENH.luckBig + ' % · ' + luckBig + '×</small></button>'
      : '<button class="tvs-pot big buy" data-buybig ' + (balance < LUCK_BIG_PRICE || busy ? 'disabled' : '') + '><b>⚗️ kaufen</b><small>' + LUCK_BIG_PRICE + ' ' + DUB + '</small></button>';
    return '<div class="tvs-again"><div class="tvs-pots">' + lk + bg + '</div><button class="tv-btn big" data-enhagain="' + esc(id) + '" ' + (balance >= dub && !busy && (!useLuck || luck > 0) && (!useBig || luckBig > 0) ? '' : 'disabled') + '>⚒️ Nochmal <small>+' + p + ' → +' + (p + 1 > ENH.shown ? '?' : p + 1) + ' · ' + ch + ' % · ' + dub + ' ' + DUB + '</small></button></div>';
  };
  const shownLevel = (id, p) => { const f = fxMap[id]; return f != null && f < p ? f : p; };
  async function doEnhance(id, sure = false) {
    if (busy || typeof ctx.enhance !== 'function') return;
    if (!sure && !useLuck && !useBig && (plusMap[id] || 0) >= 3) { askNoLuck = id; render(); return; } // v2.14.2 (Alp): ab +3 nachfragen, wenn ohne Trank
    askNoLuck = null;
    const p = plusMap[id] || 0; const ch = enhChance(p); const lk = useLuck; const bg = useBig; ladPrev = null;
    busy = true; notice = ''; enhFx = { st: 'smith', id, ch, from: p, luck: lk, big: bg }; render(); const t0 = Date.now();
    [300, 800, 1300].forEach((ms, k) => setTimeout(() => { if (enhFx?.st !== 'smith') return; sfx('hit'); buzz(k === 2 ? 60 : 30); root.querySelector('.tv-smith')?.classList.remove('hit'); void root.querySelector('.tv-smith')?.offsetWidth; root.querySelector('.tv-smith')?.classList.add('hit'); }, ms));
    try { const res = await ctx.enhance(id, lk, bg); luck = Number(res.luck) || 0; if (res.luck_big != null) luckBig = Number(res.luck_big) || 0; if (res.balance != null) balance = Number(res.balance);
      if (res.result === 'break') { delete plusMap[id]; delete fxMap[id]; const c = ctx.invCount || (ctx.invCount = {}); c[id] = Math.max(0, (c[id] || 1) - 1); if (!c[id]) { inventory.delete(id); if (outfit.ding === id) { outfit = { ...outfit }; delete outfit.ding; draft = { ...draft }; delete draft.ding; } } }
      else { if (res.plus) plusMap[id] = res.plus; else delete plusMap[id]; if (fxMap[id] != null && fxMap[id] > (res.plus || 0)) delete fxMap[id]; }
      if (!luck) useLuck = false; if (!luckBig) useBig = false;
      await new Promise((ok) => setTimeout(ok, Math.max(0, 1750 - (Date.now() - t0)))); enhFx = { st: 'done', id, res, from: p };
      sfx(res.result === 'safe' ? 'fail' : res.result); playFile(res.result === 'ok' ? 'schmiede_ok' : 'schmiede_fail'); /* v2.37 echte Sounds dazu */ buzz(res.result === 'ok' ? [40, 60, 120] : res.result === 'break' ? [200, 80, 300] : 80); }
    catch (e) { enhFx = null; notice = e?.message || 'Uppen hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); if (enhFx?.st === 'done') root.querySelector('.tv-smith')?.classList.add('shake'); }
  }
  async function doSalvage(id) {
    if (busy || typeof ctx.salvage !== 'function') return;
    busy = true; notice = ''; render();
    try { const r = await ctx.salvage(id); if (r.balance != null) balance = Number(r.balance); luck = Number(r.luck) || luck; const c = ctx.invCount || (ctx.invCount = {}); c[id] = Math.max(0, Number(r.left) || 0); if (!c[id]) { inventory.delete(id); delete plusMap[id]; salvSel = null; }
      sfx('salv'); buzz(40); notice = '♻️ +' + r.dublonen + ' Dublonen' + (r.potion ? ' und 🧪 ein Glückstrank!' : ''); noticeKind = 'success'; }
    catch (e) { notice = e?.message || 'Verwerten hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }
  async function doSetFx(id, lvl) {
    if (busy) return; fxMap[id] = lvl; if (lvl === (plusMap[id] || 0)) delete fxMap[id]; fxPick = false; render();
    try { if (typeof ctx.setFx === 'function') await ctx.setFx(id, lvl); } catch (e) { notice = e?.message || 'Effekt konnte nicht gespeichert werden.'; noticeKind = 'error'; render(); }
  }
  // v1.7 Doppeltes verschenken: ab 2 Stück an einen Mitspieler
  let giftPick = null; let giftTo = null; // v2.18.3 (Alp): erst Empfänger wählen, dann ausdrücklich bestätigen
  const giftHtml = (id, n) => { if (n < 2 || typeof ctx.giftItem !== 'function' || !BOX_ITEMS[id]) return '';
    if (giftPick !== id) return '<button class="wd-gift tv-giftbtn" data-gift="' + esc(id) + '" title="Doppeltes verschenken" aria-label="Doppeltes verschenken">🎁 Verschenken</button>';
    const ps = (typeof ctx.friends === 'function' ? ctx.friends() : []) || [];
    const to = giftTo && ps.find((f) => f.id === giftTo);
    if (to) return '<div class="wd-giftto ask"><small>🎁 <b>' + esc(BOX_ITEMS[id].name) + '</b> wirklich an <b>' + esc(to.name) + '</b> schenken?</small><button class="yes" data-giftok="' + esc(to.id) + '">Ja, schenken</button><button class="x" data-gift="">Abbrechen</button></div>';
    return '<div class="wd-giftto"><small>🎁 Doppeltes verschenken – an wen?</small>' + (ps.length ? ps.map((f) => '<button data-giftto="' + esc(f.id) + '">' + esc(f.name) + '</button>').join('') : '<small>Noch keine Mitspieler gefunden.</small>') + '<button class="x" data-gift="">✕</button></div>'; };
  const savePresets = () => { try { localStorage.setItem(PKEY, JSON.stringify(presets)); } catch { /* privat/gesperrt: nur für diese Sitzung */ } if (typeof ctx.savePresets === 'function') ctx.savePresets([0, 1, 2, 3, 4].map((k) => presets[k] || null)); }; // v2.9.1: 5 Plätze
  // v0.91 Kuh-Kiste + Garderobe
  let inventory = new Set(ctx.inventory || []);
  let outfit = { ...(ctx.outfit || {}) };
  let draft = { ...outfit };
  let slot = ctx.slot && ctx.slot !== 'figur' ? ctx.slot : 'ding'; // v2.5: Ausrüstung startet bei der Waffe (v2.9: kein Platz „Figur“ mehr)
  let kView = 'box'; // v2.1.2: Kiste-Reiter zeigt die Kiste oder das Sammelbuch
  if (slot === 'book') { slot = 'ding'; tab = 'garderobe'; bookOn = true; }
  let avFilter = 'alle'; // v2.1.2 Avatare: alle | offen | meine
  let dubInfo = false; // v2.1.2: Dublonen-Zähler antippen → wie verdiene ich Dublonen?
  let lastView = '';
  let onlyMine = true;
  let forge = null; // v1.0 Schmiede: null = aus, sonst [ausgewählte Gegenstände]
  let recOut = null; // v2.21: gewähltes Rezept (Ergebnis) für das angetippte Teil
  let forged = null;
  let forgeFx = null; // v1.0.1 Schmiede-Show: { st: 'smith' | 'reveal', picks, res }
  let noticeT = 0; // zuletzt geschmiedetes Teil (Aufblitzen)
  const NEXT_RAR = { gewoehnlich: 'selten', selten: 'episch', episch: 'legendaer', legendaer: 'mythisch' }; // v1.4: 2× DASSELBE Legendäre → Mythisch
  const cntOf = (id) => (ctx.invCount || {})[id] || (inventory.has(id) ? 1 : 0); // v0.98 Einzelteile: nur meine / alle
  let tryOn = null; // v0.92 Anprobieren: Avatar-Vorschau links, gekauft wird erst mit dem Knopf
  let boxSkip = null, boxSkipReq = false; // v2.1: Kiste antippen = Animation überspringen
  let box = { st: 'idle', res: null }; // idle | shake | open
  let boxState = ctx.boxState || { since_legend: 0, since_epic: 0 };
  const avName = (id) => (AVATARS.find((a) => a.id === id) || {}).name || id;
  const partsOwned = () => ownedParts(AVATARS.filter((a) => owned.has(a.id)).map((a) => a.id), [...inventory]);
  const rarOf = (id) => { const it = itemInfo(id); if (it) return it.rarity; const av = String(id).split(':')[1]; const t = (AVATARS.find((a) => a.id === av) || {}).tier; return t === 'kult' ? 'episch' : t || 'gewoehnlich'; };
  const rarTag = (r) => '<span class="rar r-' + r + '">' + RARITIES[r].name + '</span>';
  const previewFor = (o, av) => { const m = shownPlus(); return shopAvatarFull(av || activeAvatar || (String(o.kopf || '').split(':')[1]) || 'noergler', 'wardrobe-fig', Object.keys(m).length ? { ...o, plus: m } : o); };
  const THUMB_MODELS = ['noergler', 'opa-ratte', 'spar-schwein', 'boersen-gauner', 'disco-kuh', 'raketen-esel', 'piraten-papagei', 'mr-passt-schon', 'mama-sports', 'nacht-gohan', 'turn-linda', 'quengel-nila', 'klimmzug-mina', 'mogli-schielt'];
  const itemThumb = (id, full) => {
    const it = itemInfo(id);
    if (it && it.slot === 'design') return '<span class="it-design" data-design="' + esc(id) + '">🎨</span>';
    if (it && it.slot === 'ding' && !full) return '<span class="shop-avatar-full thumb-fig slot-ding"><svg class="shop-avatar-art" viewBox="62 16 68 146" aria-hidden="true"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient></defs><g class="sa-ding">' + (dingOff(id) ? '<g transform="translate(-14 0)"><g transform="translate(192 0) scale(-1 1)">' + dingOff(id) + '</g></g><g transform="translate(6 0)">' + dingArt(id) + '</g>' : dingArt(id)) + '</g></svg></span>'; // v0.93: Gegenstand allein; v2.21: Zweihand zeigt beide Teile
    const sl = it ? it.slot : String(id).split(':')[0];
    const o = { kopf: null, brust: null, beine: null, ding: null };
    o[sl] = id;
    // v2.0.3 (Alp): Vorschaubilder nicht alle mit der eigenen Figur (zu viele Hühner) – jedes Teil auf einem festen, wechselnden Tier
    const model = full ? (activeAvatar || 'noergler') : THUMB_MODELS[[...String(id)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % THUMB_MODELS.length];
    return shopAvatarFull(model, full ? 'reveal-fig' : 'thumb-fig slot-' + sl, o);
  };
  // v0.93: zu welchem Sammel-Set gehört ein Teil? „🛡️ Ritter-Set · Teil 2 von 3“ / „Set komplett!“
  const setLine = (id) => { const st = boxSetOf(id); if (!st) return ''; const pr = boxSetProgress(st, inventory); const full = pr.have.length === 3;
    return '<span class="br-set">' + BOX_SETS[st].icon + ' ' + esc(BOX_SETS[st].name) + '-Set · ' + (full ? 'komplett! ✨ ' + esc(SET_FX[st].name) : pr.have.length + ' von 3') + '</span>'; };
  // v1.1 tägliche Gratis-Kiste / geschenkte Kisten
  const boxFree = () => { const b = typeof ctx.boxStatus === 'function' ? ctx.boxStatus() : { daily: false, free: 0 }; return b.daily ? 'daily' : b.free > 0 ? b.free : 0; };
  const boxBtn = (cls, again) => { const f = boxFree(); const lbl = f === 'daily' ? '🎁 Tägliche Gratis-Truhe' : f ? '🎁 Gratis-Truhe öffnen (' + f + ')' : (again ? 'Nochmal · ' : '🔮 Truhe öffnen · ') + BOX_PRICE + ' ' + DUB;
    return '<button class="shop-action shop-buy ' + cls + (f ? ' free' : '') + '" data-openbox ' + ((!f && balance < BOX_PRICE) || busy ? 'disabled' : '') + '>' + lbl + '</button>' + (freeCount() >= 5 ? '<button class="shop-action shop-buy free five" data-openbox5 ' + (busy ? 'disabled' : '') + '>🎁 5× öffnen</button>' : ''); };
  // v2.2.1 (Alp): 5 Gratis-Kisten auf einmal
  const freeCount = () => { const b = typeof ctx.boxStatus === 'function' ? ctx.boxStatus() : { daily: false, free: 0 }; return (b.daily ? 1 : 0) + (b.free || 0); };
  const RANK = { gewoehnlich: 0, selten: 1, episch: 2, legendaer: 3, mythisch: 4 };
  const multiHtml = (list) => { const best = Math.max(...list.map((r) => RANK[r.rarity] || 0));
    return '<div class="box-multi"><h3>🎁 ' + list.length + ' Truhen geöffnet!</h3><div class="bm-grid">' + list.map((r, k) => { const info = itemInfo(r.item); if (r.bonus) return '<div class="bm-card r-episch" style="--rc:' + RARITIES.episch.color + ';--rg:' + RARITIES.episch.glow + ';--d:' + (k * 260) + 'ms"><b>' + (r.bonus === 'trank' ? '🧪 ' + r.amount + ' Glückstr' + (r.amount === 1 ? 'ank' : 'änke') : '🪙 +' + r.amount + ' ' + DUB) + '</b><small>Bonus</small></div>';
      return '<div class="bm-card r-' + r.rarity + ((RANK[r.rarity] || 0) === best && best > 0 ? ' best' : '') + '" style="--rc:' + RARITIES[r.rarity].color + ';--rg:' + RARITIES[r.rarity].glow + ';--d:' + (k * 260) + 'ms">' + rarTag(r.set ? 'legendaer' : r.rarity) +
        '<b>' + (r.set ? BOX_SETS[r.set].icon + ' ' + esc(BOX_SETS[r.set].name) + '-Set' : esc(info ? info.name : r.item)) + '</b><small>' + (r.set ? '🎰 Jackpot!' : r.dupe ? 'Doppelt · +' + r.refund + ' ' + DUB : '✨ Neu') + '</small></div>'; }).join('') +
      '</div><div class="br-actions">' + boxBtn('', true) + '</div></div>'; };
  // v2.1.2 (Alp): Sammelbuch lebt jetzt im Kiste-Reiter (vorher unter Anziehen + extra Raster)
  const bookStat = () => { const all = Object.keys(BOX_ITEMS).filter((id) => !BOX_ITEMS[id].forge); const have = all.filter((id) => inventory.has(id)).length; return { have, all: all.length, pct: Math.floor(have * 100 / all.length) }; };
  const bookBtn = () => { const b = bookStat(); const got = new Set(typeof ctx.bookClaimed === 'function' ? ctx.bookClaimed() : []); const ready = BOOK.some(([l]) => b.pct >= l && !got.has(l));
    return '<button class="kiste-book' + (ready ? ' ready' : '') + '" data-kview="book"><span>📖 Sammelbuch</span><b>' + b.have + ' / ' + b.all + '</b><i class="kb-bar"><i style="width:' + b.pct + '%"></i></i>' + (ready ? '<em>🎁 Belohnung bereit!</em>' : '<small>Alle Teile ansehen · Belohnungen</small>') + '</button>'; };
  // v2.1.4 (Alp): Spielfeld-Designs im Shop – Bild-Designs kaufen, eigene direkt benutzen
  const hasDesign = (d) => owned.has(d.id) || inventory.has(d.id);
  const designCard = (d) => { const mine = hasDesign(d); const on = typeof ctx.activeDesign === 'function' && ctx.activeDesign() === d.design;
    return '<div class="dz-card' + (on ? ' on' : '') + (d.rarity ? ' r-' + d.rarity : '') + '">' +
      '<div class="dz-prev" style="background:' + (d.pat === 'none' ? '' : esc(d.pat) + ',') + ' ' + d.color + '"><i class="dz-back" style="background:' + d.back + '"></i><i class="dz-back b2" style="background:' + d.back + '"></i><b class="dz-card-face">' + itemThumbAnimal() + '</b>' + (d.price ? '' : '<em class="dz-tag">' + esc(RARITIES[d.rarity]?.name || 'Kiste') + '</em>') + '</div>' +
      '<div class="dz-txt"><b>' + esc(d.name) + '</b>' + (d.desc ? '<small>' + esc(d.desc) + '</small>' : '') + '</div>' +
      (on ? '<span class="shop-action shop-active">✓ Dein Spielfeld</span>'
        : mine ? '<button class="shop-action shop-select" data-usedesign="' + esc(d.design) + '">Benutzen</button>'
        : d.price ? '<button class="shop-action shop-buy" data-buy="' + esc(d.id) + '" ' + (balance < d.price || busy ? 'disabled' : '') + '>Kaufen · ' + d.price + ' ' + DUB + '</button>'
        : '<span class="shop-action dz-kiste">🔮 Nur aus der Truhe</span>') + '</div>'; };
  const itemThumbAnimal = () => '<svg viewBox="0 0 20 28"><rect width="20" height="28" rx="3" fill="#FBF6EA"/><text x="10" y="19" text-anchor="middle" font-size="13">🐄</text></svg>';
  const designsTab = () => { const buy = SHOP_DESIGNS.filter((d) => d.price), box = SHOP_DESIGNS.filter((d) => !d.price);
    return '<div class="dz-wrap"><h3 class="shop-row-h">🎨 Neue Spielfelder <small>' + buy.filter(hasDesign).length + '/' + buy.length + '</small></h3><div class="dz-grid">' + buy.map(designCard).join('') + '</div>' +
      '<h3 class="shop-row-h">🔮 Aus der Truhe <small>' + box.filter(hasDesign).length + '/' + box.length + '</small></h3><div class="dz-grid">' + box.map(designCard).join('') + '</div>' +
      '<p class="shop-hint">Designs gelten nur auf deinem Gerät – jeder sieht sein eigenes Spielfeld. Wechseln jederzeit unter ☰ → Aussehen.</p></div>'; };
  // v2.18.5 (Alp wählt C): Mystische Truhe statt Kuh-Kiste – dunkles Holz, Eisenbeschläge, leuchtende Runen
  const CHEST = '<svg class="tv-chest-svg myst" viewBox="0 0 250 200" aria-hidden="true"><defs><linearGradient id="kcw" x2="0" y2="1"><stop stop-color="#2B3550"/><stop offset="1" stop-color="#121826"/></linearGradient>' +
    '<linearGradient id="kcr" x2="1"><stop stop-color="#2BD2FF"/><stop offset=".5" stop-color="#9B4DFF"/><stop offset="1" stop-color="#FF3CAC"/></linearGradient>' +
    '<radialGradient id="kcl" cx=".5" cy=".9" r=".6"><stop stop-color="#E9D6FF"/><stop offset="1" stop-color="#9B4DFF" stop-opacity="0"/></radialGradient><radialGradient id="kcg2"><stop offset="0" stop-color="#9B4DFF" stop-opacity=".75"/><stop offset="1" stop-color="#9B4DFF" stop-opacity="0"/></radialGradient></defs>' +
    '<ellipse class="kc-aura" cx="125" cy="110" rx="118" ry="70" fill="url(#kcg2)"/><ellipse class="kc-light" cx="125" cy="70" rx="95" ry="40" fill="url(#kcl)"/>' +
    '<g class="kc-lid"><path d="M30 76 Q30 22 125 22 Q220 22 220 76 Z" fill="url(#kcw)" stroke="#0A0A14" stroke-width="5"/><path d="M56 30v46M194 30v46" stroke="#4A5670" stroke-width="9"/>' +
    '<g class="kc-rune" fill="none" stroke="url(#kcr)" stroke-width="3.5" stroke-linecap="round"><circle cx="125" cy="48" r="11"/><path d="M125 32v-6M125 64v6M109 48h-6M141 48h6"/></g><rect x="24" y="70" width="202" height="12" rx="4" fill="#4A5670" stroke="#0A0A14" stroke-width="4"/></g>' +
    '<rect x="30" y="80" width="190" height="102" rx="8" fill="url(#kcw)" stroke="#0A0A14" stroke-width="5"/><path d="M30 104 H220 M30 154 H220" stroke="#ffffff14" stroke-width="3"/>' +
    '<rect x="50" y="80" width="14" height="104" rx="3" fill="#4A5670" stroke="#0A0A14" stroke-width="3"/><rect x="186" y="80" width="14" height="104" rx="3" fill="#4A5670" stroke="#0A0A14" stroke-width="3"/>' +
    '<rect class="kc-seam" x="30" y="80" width="190" height="5" fill="url(#kcr)"/>' +
    '<g class="kc-rune" fill="none" stroke="url(#kcr)" stroke-width="4" stroke-linecap="round"><path d="M88 150l9-18 9 18M120 130v26M111 142h18M144 130l14 26M158 130l-14 26"/></g>' +
    '<path d="M112 88h26v22q0 10-13 14q-13-4-13-14z" fill="#4A5670" stroke="#0A0A14" stroke-width="4"/><circle class="kc-lock" cx="125" cy="101" r="5" fill="#E9D6FF"/></svg>';
  // v2.6.4 (Alp): Kisten-Serie – jeden Tag die Gratis-Kiste öffnen, alle 7 Tage 5 Bonus-Kisten
  const streakHtml = () => { const b = typeof ctx.boxStatus === 'function' ? ctx.boxStatus() : {}; const st = Number(b.streak) || 0; const nx = 7 - (st % 7);
    return '<div class="tv-streak"><div class="tv-row"><span>🔥 Serie</span><b>' + st + ' Tag' + (st === 1 ? '' : 'e') + '</b></div><div class="tv-bar st"><i style="width:' + Math.round(100 * (st % 7) / 7) + '%"></i></div><small class="tv-hint">' + (nx === 7 && st ? 'Heute gibt’s 5 Bonus-Truhen!' : 'Noch ' + nx + ' Tag' + (nx === 1 ? '' : 'e') + ' bis 5 Bonus-Truhen') + '</small></div>'; };
  const kisteSide = () => { const left = Math.max(1, PITY_LEGEND - (boxState.since_legend || 0)); const leftE = Math.max(1, PITY_EPIC - (boxState.since_epic || 0));
    const odds = Object.entries(RARITIES).sort((a, b) => (RAR_ORDER[b[0]] || 0) - (RAR_ORDER[a[0]] || 0)).map(([k, v]) => '<div class="tv-row"><span class="tvr r-' + k + '">● ' + v.name + '</span><small>' + (v.chance ? v.chance + ' %' : 'nur Schmiede') + '</small></div>').join('');
    return ['<div class="tv-side pnl"><h3>Was steckt drin?</h3>' + odds + '<div class="tv-row"><span>🧪 Glückstrank</span><small>' + BOX_BONUS.trank1 + ' %</small></div><div class="tv-row"><span>⚗️ Großer Trank</span><small>' + BOX_BONUS.trankGross + ' %</small></div><div class="tv-row"><span>🪙 30–80 Dublonen</span><small>' + BOX_BONUS.dub + ' %</small></div><small class="tv-hint">Sonst ein Gegenstand (Seltenheit wie oben), fast jeder zweite eine Waffe. Doppelte geben ' + DUB + ' zurück.</small>' + streakHtml() + '</div>',
      '<div class="tv-side pnl"><h3>Garantiert</h3><div class="tv-row"><span class="tvr r-episch">Episch</span><small>spätestens in ' + leftE + '</small></div><div class="tv-bar e"><i style="width:' + Math.round(100 * (boxState.since_epic || 0) / PITY_EPIC) + '%"></i></div>' +
      '<div class="tv-row"><span class="tvr r-legendaer">Legendär</span><small>spätestens in ' + left + '</small></div><div class="tv-bar l"><i style="width:' + Math.round(100 * (boxState.since_legend || 0) / PITY_LEGEND) + '%"></i></div>' +
      (recent.length ? '<h3>Zuletzt gezogen</h3><div class="tv-recent">' + recent.slice(0, 6).map((id) => '<span class="tv-cell mini r-' + rarOf(id) + '">' + itemThumb(id) + '</span>').join('') + '</div>' : '') + '</div>']; };
  const kisteTab = () => {
    const r = box.res; const info = r ? itemInfo(r.item) : null;
    const left = Math.max(1, PITY_LEGEND - (boxState.since_legend || 0));
    const bonusTxt = (x) => x.bonus === 'trankgross' ? '⚗️ Großer Glückstrank' : x.bonus === 'trank' ? '🧪 ' + x.amount + ' Glückstr' + (x.amount === 1 ? 'ank' : 'änke') : x.bonus === 'dub' ? '+' + x.amount + ' ' + DUB : '';
    const stage = box.st === 'open' && r && r.bonus ? '<div class="box-reveal bonus r-' + (r.bonus === 'trank' ? 'episch' : 'selten') + (box.skip ? ' skip' : '') + '" style="--rc:' + RARITIES[r.bonus === 'trank' ? 'episch' : 'selten'].color + ';--rg:' + RARITIES[r.bonus === 'trank' ? 'episch' : 'selten'].glow + '"><div class="br-rays" aria-hidden="true"></div><i class="br-flash" aria-hidden="true"></i>' +
        '<div class="br-item br-bonus">' + (r.bonus === 'trankgross' ? '⚗️' : r.bonus === 'trank' ? '🧪'.repeat(r.amount) : '🪙') + '</div><div class="br-text"><span class="br-jackpot">' + (r.bonus === 'trankgross' ? 'GROSSER TRANK!' : r.bonus === 'trank' ? (r.amount > 1 ? 'DOPPEL-TRANK!' : 'GLÜCKSTRANK!') : 'DUBLONEN!') + '</span><b>' + bonusTxt(r) + '</b><small>' + (r.bonus === 'trankgross' ? '+40 % und kein Rückfall beim Uppen' : r.bonus === 'trank' ? 'Für sicheres Uppen in der Schmiede' : 'Direkt in deinen Beutel') + '</small></div><div class="br-actions">' + boxBtn('', true) + '</div></div>'
      : box.st === 'multi' ? multiHtml(box.list) : box.st === 'open' && r
      ? '<div class="box-reveal r-' + r.rarity + (box.skip ? ' skip' : '') + '" style="--rc:' + RARITIES[r.rarity].color + ';--rg:' + RARITIES[r.rarity].glow + '">' +
          '<div class="br-rays" aria-hidden="true"></div><i class="br-flash" aria-hidden="true"></i>' + (r.rarity === 'episch' || r.rarity === 'legendaer' ? '<span class="br-confetti" aria-hidden="true">' + Array.from({ length: r.rarity === 'legendaer' ? 26 : 14 }, (_, k) => '<i style="--x:' + ((k * 37) % 100) + '%;--d:' + ((k * 53) % 700) + 'ms;--h:' + ((k * 67) % 360) + '"></i>').join('') + '</span>' : '') + '<div class="br-item">' + (r.set ? shopAvatarFull(activeAvatar || 'noergler', 'reveal-fig', { ...outfit, kopf: r.parts[0], brust: r.parts[1], beine: r.parts[2] }) : itemThumb(r.item, true)) + '</div>' +
          (r.set ? '<div class="br-text">' + rarTag('legendaer') + '<span class="br-jackpot">🎰 SET-JACKPOT!</span><b>' + BOX_SETS[r.set].icon + ' Ganzes ' + esc(BOX_SETS[r.set].name) + '-Set</b><small>Alle 3 Teile auf einmal · ✨ ' + esc(SET_FX[r.set].name) + '</small>' :
          '<div class="br-text">' + rarTag(r.rarity) + '<b>' + esc(info ? info.name : r.item) + '</b>' + setLine(r.item)) +
          (r.set ? '' : r.dupe ? '<small>Doppelt – +' + r.refund + ' ' + DUB + ' zurück</small>' : '<small>✨ Neu in deiner Sammlung!</small>') + '</div>' +
          '<div class="br-actions">' + (r.set ? '<button class="shop-action shop-select" data-wearset="' + esc(r.set) + '">Ganzes Set anziehen</button>' : !r.dupe && info && info.slot !== 'design' ? '<button class="shop-action shop-select" data-wear="' + esc(r.item) + '">Gleich anziehen</button>' : '') +
          (info && info.slot === 'design' ? '<button class="shop-action shop-select" data-usedesign="' + esc(r.item) + '">Spielfeld benutzen</button>' : '') +
          boxBtn('', true) + '</div></div>'
      : '<div class="box-stage tv-chest ' + (box.st === 'shake' ? 'shake' : '') + '"><div class="tv-rays"></div><div class="tv-chestbox">' + CHEST + '</div>' +
          '<div class="tv-boxbtns">' + boxBtn('big', false) + '</div>' + (boxFree() === 'daily' ? '<p class="kk-daily">Jeden Tag eine Truhe umsonst!</p>' : '') + '</div>';
    const [l, r2] = kisteSide();
    return '<div class="tv-kiste">' + l + '<div class="tv-kmain pnl">' + stage + '</div>' + r2 + '</div>';
  };
  const MONTHS = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];
  // v0.93 Set-Fortschritt: welche Kisten-Sets hast du angefangen, was fehlt noch?
  const setsHtml = () => { const rows = Object.keys(BOX_SETS).map((st) => ({ st, ...boxSetProgress(st, inventory) })).filter((x) => x.have.length > 0);
    if (!rows.length) return '';
    return '<ul class="wd-sets">' + rows.map((x) => { const full = x.have.length === 3; const miss = x.parts.filter((p) => !x.have.includes(p)).map((p) => SLOTS.find((k) => k.id === p.split(':')[0]).name);
      return '<li class="' + (full ? 'full' : '') + '" title="' + esc(full ? 'Alle 3 Teile anziehen → ' + SET_FX[x.st].name : 'Fehlt: ' + miss.join(' + ')) + '">' + BOX_SETS[x.st].icon + ' ' + esc(BOX_SETS[x.st].name) + '<span class="pips">' + x.parts.map((p) => '<i class="' + (x.have.includes(p) ? 'on' : '') + '"></i>').join('') + '</span><b>' + (full ? '✨ komplett' : 'fehlt: ' + miss.join(', ')) + '</b></li>'; }).join('') + '</ul>'; };
  // v0.98 Set-Liste: jedes Set eine Zeile (Figur im Set, 3 Teile mit ✓/🔒, Effekt, ein Knopf)
  const allSets = () => [...AVATARS.filter((a) => SET_FX[a.id]).map((a) => ({ id: a.id, name: a.name, kind: 'avatar', price: a.price })),
    ...Object.entries(BOX_SETS).map(([id, b]) => ({ id, name: b.icon + ' ' + b.name, kind: 'kiste' }))];
  const setsListHtml = (mine) => {
    const rows = allSets().map((x) => { const parts = x.kind === 'kiste' ? boxSetParts(x.id) : ['kopf', 'brust', 'beine'].map((k) => k + ':' + x.id); const have = parts.filter((p) => mine.has(p) || inventory.has(p)); return { ...x, parts, have }; })
      .filter((x) => x.kind === 'avatar' || x.parts.every((p) => BOX_ITEMS[p]))
      .sort((a, b) => (b.have.length === 3) - (a.have.length === 3) || (b.have.length > 0) - (a.have.length > 0) || b.have.length - a.have.length || !!BOX_SETS[b.id]?.neu - !!BOX_SETS[a.id]?.neu || (a.kind === 'kiste') - (b.kind === 'kiste'));
    const wearing = (x) => x.parts.every((p, i) => draft[['kopf', 'brust', 'beine'][i]] === p);
    // v2.1.2 (Alp): drei Gruppen statt einer gemischten Liste
    const grpOf = (x) => x.have.length === 3 ? 0 : x.have.length ? 1 : 2; const GRP = ['✨ Komplett', '🧩 Angefangen', '🛒 Noch offen'];
    let lastG = -1;
    return '<div class="wd-setlist">' + rows.map((x) => { const g = grpOf(x); const head = g !== lastG ? '<h4 class="sr-group">' + GRP[g] + ' <small>' + rows.filter((y) => grpOf(y) === g).length + '</small></h4>' : ''; lastG = g; return head + (() => { const full = x.have.length === 3; const o = { kopf: x.parts[0], brust: x.parts[1], beine: x.parts[2] };
      const base = x.kind === 'avatar' ? x.id : (activeAvatar || 'noergler');
      return '<div class="wd-setrow' + (full ? ' full' : '') + (wearing(x) ? ' on' : '') + '"><span class="sr-fig">' + shopAvatarFull(base, 'still', o) + '</span>' +
        '<span class="sr-txt"><b>' + esc(x.name) + (x.kind === 'kiste' && BOX_SETS[x.id]?.neu ? ' <em class="sr-new">NEU</em>' : '') + '</b><small><span class="sr-dots">' + x.parts.map((p) => '<i class="' + (x.have.includes(p) ? 'ok' : '') + '"></i>').join('') + '</span>' + (full ? 'Komplett · ✨ ' + esc(SET_FX[x.id].name) : x.have.length + ' von 3 · ' + (x.kind === 'avatar' ? '🛒 Shop' : '🔮 Truhe')) + '</small></span>' +
        '<span class="sr-acts">' +
        (!full && x.kind === 'kiste' && setPrice(x.id, inventory) ? '<button class="sr-btn buy" data-ladengo="sets">🛒 Laden</button>' : '') +
        '<button class="sr-btn' + (full ? ' go' : '') + '" data-wearset="' + esc(x.id) + '">' + (wearing(x) ? '✓ Trägst du' : full ? 'Anziehen' : 'Anprobieren') + '</button></span></div>'; })(); }).join('') + '</div>';
  };
  // v1.0 Schmiede-Leiste: 2 Gegenstände gleicher Seltenheit → 1 Gegenstand der nächsten Seltenheit
  const forgeBar = () => {
    if (!forge) return '<div class="forge"><span>⚒️ <b>Schmiede</b> · 2 gleiche Farbe → 1 höhere</span><button class="sr-btn go" data-forge="on">Schmieden</button></div>';
    const r0 = forge[0] ? rarOf(forge[0]) : null; const ok = forge.length === 2 && r0 && rarOf(forge[1]) === r0 && NEXT_RAR[r0] && (r0 !== 'legendaer' || forge[0] === forge[1]);
    const pick = (k) => forge[k] ? '<span class="fp r-' + rarOf(forge[k]) + '">' + itemThumb(forge[k]) + '</span>' : '<span class="fp empty">?</span>';
    return '<div class="forge on">' + pick(0) + '<b>+</b>' + pick(1) + '<b>→</b><span class="fp res' + (ok ? ' r-' + NEXT_RAR[r0] : '') + '">' + (ok ? '✨ ' + RARITIES[NEXT_RAR[r0]].name : '?') + '</span>' +
      '<button class="sr-btn go" data-forge="go" ' + (ok && !busy ? '' : 'disabled') + '>⚒️ Schmieden!</button><button class="sr-btn" data-forge="off">Abbrechen</button></div>' +
      '<p class="forge-hint">' + (forge.length < 2 ? 'Tippe 2 Gegenstände gleicher Farbe an (dasselbe Teil zweimal geht, wenn du es doppelt hast).' : ok ? 'Beide werden verbraucht – du bekommst zufällig einen ' + RARITIES[NEXT_RAR[r0]].name + '-Gegenstand.' : r0 === 'legendaer' && rarOf(forge[1]) === r0 ? 'Für Mythisch brauchst du zweimal DENSELBEN legendären Gegenstand.' : r0 === 'mythisch' ? 'Mythisch ist die höchste Stufe.' : 'Die beiden haben nicht dieselbe Farbe.') + '</p>';
  };
  async function doForge() {
    const f0 = forge && forge[0];
    if (f0 && !busy && (BOX_ITEMS[f0]?.slot !== 'ding' || rarOf(f0) === 'mythisch')) { // v2.25 Kleidung / Mythisch doppelt
      const isM = BOX_ITEMS[f0]?.slot === 'ding'; if (!isM && forge.length !== wearNeed(f0)) return;
      busy = true; notice = ''; const picks = isM ? [f0, f0] : forge.slice(); forgeFx = { st: 'smith', picks, res: null }; render(); const t0 = Date.now();
      try { const res = isM ? await ctx.mythMerge(f0) : await ctx.combineWear(forge.slice()); await new Promise((ok) => setTimeout(ok, Math.max(0, 1700 - (Date.now() - t0))));
        if (isM) { plusMap[f0] = res.plus; notice = '🌌 ' + (itemInfo(f0)?.name || '') + ' ist jetzt +' + (res.plus > ENH.shown ? '?' : res.plus) + '!'; noticeKind = 'ok'; forgeFx = null; forge = [f0]; }
        else { forgeFx = { st: 'reveal', picks, res }; if (res.plus) plusMap[res.item] = res.plus; /* v2.30: Stufe übernommen */ inventory.add(res.item); for (const x of forge) if (!(ctx.invCount || {})[x]) inventory.delete(x); forge.forEach((x) => { if (!inventory.has(x)) { const sl = x.split(':')[0]; if (outfit[sl] === x) { outfit = { ...outfit }; delete outfit[sl]; } } }); draft = { ...draft, [res.item.split(':')[0]]: res.item }; infoId = res.item; forged = res.item; forge = null; }
      } catch (e) { forgeFx = null; notice = e?.message || 'Schmieden hat nicht geklappt.'; noticeKind = 'error'; }
      finally { busy = false; render(); }
      return;
    }
    if (busy || !forge || forge.length !== 2 || typeof ctx.combine !== 'function') return;
    busy = true; notice = ''; render();
    const picks = forge.slice(); forgeFx = { st: 'smith', picks, res: null }; render(); const t0 = Date.now();
    const R = forge[0] === forge[1] && (RECIPE_NEED[rarOf(forge[0])] || recipesFor(forge[0]).length) ? (recipesFor(forge[0]).find((q) => q.out === recOut) || recipesFor(forge[0])[0]) : null; // v2.21: gewähltes Rezept
    if (R) { picks[0] = R.a; picks[1] = R.b; }
    try { const res = R && typeof ctx.combine2 === 'function' ? await ctx.combine2(R.a, R.b, R.out) : await ctx.combine(forge[0], forge[1]); await new Promise((ok) => setTimeout(ok, Math.max(0, 1700 - (Date.now() - t0)))); forgeFx = { st: 'reveal', picks, res }; inventory.add(res.item); for (const x of (R ? [R.a, R.b] : forge)) if (!(ctx.invCount || {})[x]) inventory.delete(x); recOut = null;
      if (outfit.ding && !inventory.has(outfit.ding)) { outfit = { ...outfit }; delete outfit.ding; }
      draft = { ...draft, ding: res.item }; infoId = res.item; forged = res.item; forge = null;
    } catch (e) { forgeFx = null; notice = e?.message || 'Schmieden hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }
  // v1.0.1 Schmiede-Show: zwei Teile fliegen auf den Amboss, Hammer schlägt 3×, Funken – dann das Ergebnis groß
  const forgeFxHtml = () => {
    if (!forgeFx) return '';
    if (forgeFx.st === 'smith') return '<div class="forge-fx"><div class="ff-stage">' +
      '<span class="ff-in a">' + itemThumb(forgeFx.picks[0]) + '</span><span class="ff-in b">' + itemThumb(forgeFx.picks[1]) + '</span>' + (forgeFx.picks[2] ? '<span class="ff-in c">' + itemThumb(forgeFx.picks[2]) + '</span>' : '') +
      '<span class="ff-anvil"></span><span class="ff-hammer">🔨</span><span class="ff-sparks">' + Array.from({ length: 12 }, (_, k) => '<i style="--a:' + (k * 30) + 'deg;--d:' + (k % 3) * 90 + 'ms"></i>').join('') + '</span>' +
      '<b class="ff-txt">Wird geschmiedet …</b></div></div>';
    const r0 = forgeFx.res; const info = itemInfo(r0.item);
    return '<div class="forge-fx"><div class="box-reveal r-' + r0.rarity + '" style="--rc:' + RARITIES[r0.rarity].color + ';--rg:' + RARITIES[r0.rarity].glow + '">' +
      '<div class="br-rays" aria-hidden="true"></div><i class="br-flash" aria-hidden="true"></i>' + (r0.rarity === 'episch' || r0.rarity === 'legendaer' ? '<span class="br-confetti" aria-hidden="true">' + Array.from({ length: 20 }, (_, k) => '<i style="--x:' + ((k * 37) % 100) + '%;--d:' + ((k * 53) % 700) + 'ms;--h:' + ((k * 67) % 360) + '"></i>').join('') + '</span>' : '') +
      '<div class="br-item">' + itemThumb(r0.item, true) + '</div>' +
      '<div class="br-text">' + rarTag(r0.rarity) + '<b>' + esc(info ? info.name : r0.item) + (r0.plus ? ' <span class="pl-t">+' + (r0.plus > ENH.shown ? '?' : r0.plus) + '</span>' : '') + '</b>' + (r0.carry ? '<span class="br-new">⬆️ +' + (r0.carry > ENH.shown ? '?' : r0.carry) + ' übernommen (höchste Stufe −1)</span>' : '') + '<span class="br-new">⚒️ Frisch geschmiedet' + (r0.dupe ? ' · hattest du schon' : ' · neu in deiner Sammlung!') + '</span></div>' +
      '<div class="br-actions"><button class="shop-action shop-select" data-ffwear>Gleich anziehen</button><button class="shop-action" data-ffok>Weiter</button></div></div></div>';
  };
  const tryLocked = () => Object.values(draft).some((id) => id && BOX_ITEMS[id] && !inventory.has(id));
  const presetsHtml = () => '<div class="wd-presets" role="group" aria-label="Gespeicherte Outfits"><span>Outfits</span>' +
    [0, 1, 2, 3, 4].map((k) => '<button class="' + (presetSel === k ? 'sel ' : '') + (presets[k] ? 'has' : '') + '" data-preset="' + k + '" title="' + (presets[k] ? 'Outfit ' + (k + 1) + ' anprobieren' : 'Aktuelles Outfit hier speichern') + '">' + (k + 1) + '</button></span>').join('') +
    '<button class="sv" data-savepreset title="Aktuelles Outfit auf Platz ' + (presetSel + 1) + ' speichern">💾</button></div>';
  // v2.5 Ausrüstung: Figur in ganzer Pracht links, Plätze, rechts die Liste des Platzes (nach Seltenheit), unten Info
  const fxOff = () => typeof document !== 'undefined' && document.documentElement.dataset.fx === 'aus'; // v2.9 Effekte-Schalter
  // v2.9 (Alp): Platz „Figur“ gestrichen – Grundtier/Profilbild wählt man im Profil
  const SLOTS5 = [...SLOTS.map((x) => x.id === 'ding' ? { ...x, name: 'Waffe' } : x), { id: 'sets', name: 'Sets', icon: '🛡️' }];
  const sortItems = (ids) => ids.sort((a, b) => (RAR_ORDER[rarOf(b)] || 0) - (RAR_ORDER[rarOf(a)] || 0) || (plusMap[b] || 0) - (plusMap[a] || 0) || isNew(b) - isNew(a));
  const tvCell = (id, opts = {}) => { const p = String(id).startsWith('ding:') ? plusMap[id] || 0 : 0; const n = cntOf(id); // v2.7 Kleidung nie mit +
    return '<button class="tv-cell r-' + rarOf(id) + (opts.on ? ' on' : '') + (opts.lock ? ' locked' : '') + '" ' + (opts.attr || 'data-part="' + esc(id) + '"') + ' title="' + esc(itemInfo(id) ? itemInfo(id).name : partName(id, avName)) + '">' + itemThumb(id) +
      (!opts.lock && isNew(id) ? '<i class="tb neu">NEU</i>' : '') + (!opts.lock && p ? '<i class="tb pl pl-' + p + '">+' + p + '</i>' : '') + (!opts.lock && n > 1 ? '<i class="tb cnt">×' + n + '</i>' : '') + (opts.wear ? '<i class="tb wear">trägt</i>' : '') + (opts.lock ? '<i class="tb lk">🔒</i>' : '') + (opts.pick ? '<i class="tb pick">' + opts.pick + '</i>' : '') + '</button>'; };
  const fxRow = (id) => { const p = plusMap[id] || 0; if (!p || !inventory.has(id)) return ''; const cur = fxMap[id] != null ? fxMap[id] : p;
    // v2.9.2 (Alp): Stufen immer sichtbar zum Durchtippen – kein Aufklappen, nach der Wahl bleibt die Leiste offen
    return '<span class="tv-fxsel open"><small>⚡ Effekt</small>' + Array.from({ length: p + 1 }, (_, k) => '<button class="' + (k === cur ? 'on ' : '') + 'pl-' + k + '" data-fxset="' + k + '">' + (k ? '+' + k : 'Aus') + '</button>').join('') + '</span>'; };
  const ausInfo = () => { const id = infoId; if (!id) return '<div class="tv-info idle"><span>Tippe ein Teil an – du siehst es sofort an deiner Figur.</span></div>';
    const it = itemInfo(id); const has = inventory.has(id) || partsOwned().has(id); const n = cntOf(id); const st = boxSetOf(id); const r = rarOf(id);
    const recOk = (q) => (q.a === q.b ? cntOf(q.a) >= q.n : cntOf(q.a) >= 1 && cntOf(q.b) >= 1); // v2.21: mehrere Rezepte je Teil
    const merge = it && it.slot === 'ding' && (RECIPE_NEED[r] || recipesFor(id).length ? recipesFor(id).some(recOk) : NEXT_RAR[r] && n > 1);
    return '<div class="tv-info"><div class="ti-t"><b>' + esc(it ? it.name : partName(id, avName)) + (plusMap[id] ? ' <i class="tb pl pl-' + plusMap[id] + '">+' + plusMap[id] + '</i>' : '') + '</b><span><em class="rar r-' + r + '">' + (RNAME[r] || 'Avatar-Teil') + '</em>' + (st ? ' · ' + BOX_SETS[st].icon + ' ' + esc(BOX_SETS[st].name) : '') + (has ? (n > 1 ? ' · ' + n + '×' : '') : ' · 🔒 ' + (chanceOf(id) === -1 ? 'nur Schmiede' : 'aus der Truhe')) + '</span></div>' +
      fxRow(id) +
      '<div class="tv-actrow">' + (has && it && it.slot === 'ding' ? '<button class="tv-btn" data-toforge="' + esc(id) + '" data-fm="plus">⚒️ ' + ((plusMap[id] || 0) >= ENH.max ? 'In der Schmiede ansehen' : 'Uppen +' + ((plusMap[id] || 0) + 1 > ENH.shown ? '?' : (plusMap[id] || 0) + 1)) + '</button>' + (merge ? '<button class="tv-btn ghost small" data-toforge="' + esc(id) + '" data-fm="merge">🔀 Verschmelzen</button>' : '') : '') + giftHtml(id, n) + '</div></div>'; }; /* v2.18.3 (Alp): Uppen ist der Hauptweg, Verschmelzen klein daneben */ // v2.18.3: Verschenken rechts außen, weit weg von der Effekt-Leiste
  const figurList = () => { const mine = AVATARS.filter((a) => owned.has(a.id)).sort((a, b) => (RAR_ORDER[b.tier] || 6) - (RAR_ORDER[a.tier] || 6));
    return '<div class="tv-grid figs">' + mine.map((a) => '<button class="tv-cell fig r-' + (a.tier === 'kult' ? 'mythisch' : a.tier) + (a.id === activeAvatar ? ' on' : '') + '" data-select="' + esc(a.id) + '">' + shopAvatarFull(a.id, 'still thumb-fig slot-kopf') + (a.id === activeAvatar ? '<i class="tb wear">aktiv</i>' : '') + '<small>' + esc(a.name) + '</small></button>').join('') +
      '<button class="tv-cell more" data-ladengo="avatare">🛒<small>Neue Figuren im Laden</small></button></div>'; };
  const garderobeTab = () => {
    const mine = partsOwned(); const fo = fullOutfit(activeAvatar, draft); const set = setOf(fo);
    const cur = fo[slot];
    let list = '';
    if (bookOn) list = bookHtml();
    else if (slot === 'figur') list = figurList();
    else if (slot === 'sets') list = setsListHtml(mine);
    else { const ids = sortItems([...mine].filter((id) => String(id).startsWith(slot + ':')));
      list = '<div class="tv-grid">' + (slot === 'ding' || draft[slot] ? '<button class="tv-cell none' + (!draft[slot] ? ' on' : '') + '" data-part="">' + (slot === 'ding' ? '✋<small>Nichts</small>' : '↺<small>Vom Avatar</small>') + '</button>' : '') +
        ids.map((id) => tvCell(id, { on: cur === id, wear: outfit[slot] === id })).join('') + '</div>'; }
    const nNew = (sl) => [...inventory].filter((id) => String(id).startsWith(sl + ':') && isNew(id)).length;
    const slotBtn = (x) => { const id = x.id === 'figur' || x.id === 'sets' ? null : fo[x.id];
      return '<button class="tv-slot' + (slot === x.id && !bookOn ? ' on' : '') + '" data-slot="' + x.id + '">' + (id && BOX_ITEMS[id] || (id && x.id !== 'ding') ? itemThumb(id) : '<span class="ts-i">' + x.icon + '</span>') + '<small>' + x.name + '</small>' + (nNew(x.id) ? '<i class="dot"></i>' : '') + '</button>'; };
    const b = bookStat(); const got = new Set(typeof ctx.bookClaimed === 'function' ? ctx.bookClaimed() : []); const ready = BOOK.some(([l]) => b.pct >= l && !got.has(l));
    const title = bookOn ? '📖 Sammelbuch' : (SLOTS5.find((x) => x.id === slot) || {}).name;
    const changed = JSON.stringify(draft) !== JSON.stringify(outfit);
    return '<div class="tv-aus"><div class="tv-stage pnl"><div class="tv-fig">' + previewFor(draft) + '</div><div class="tv-figname"><b>' + esc(avName(activeAvatar || 'noergler')) + '</b>' +
      (set ? '<small>✨ ' + esc(SET_FX[set].name) + '</small>' : fo.ding && plusMap[fo.ding] ? '<small>⚔️ +' + plusMap[fo.ding] + '</small>' : '') + '</div>' +
      (tryLocked() ? '<span class="tv-btn dim">🔒 Nur Anprobe</span>' : changed ? '<button class="tv-btn" data-saveoutfit ' + (busy ? 'disabled' : '') + '>Anziehen</button>' : '') + presetsHtml() + '</div>' +
      '<nav class="tv-slots pnl">' + SLOTS5.map(slotBtn).join('') + '</nav>' +
      '<div class="tv-list pnl"><div class="tv-lhead"><h2>' + title + '</h2>' + (bookOn ? '' : '<small>' + (slot === 'figur' || slot === 'sets' ? '' : 'nach Seltenheit') + '</small>') +
      '<button class="tv-chip book' + (bookOn ? ' on' : '') + (ready ? ' ready' : '') + '" data-book-toggle>📖 ' + b.have + '/' + b.all + (ready ? ' 🎁' : '') + '</button></div>' +
      '<div class="tv-scroll">' + list + '</div>' + (bookOn || slot === 'figur' || slot === 'sets' ? '' : ausInfo()) + '</div></div>';
  };
  // v1.7 Sammelbuch: alle Kisten-Gegenstände, fehlende als Schatten, Belohnungen bei 25/50/75/100 %
  const BOOK = [[25, '3 🔮 Gratis-Truhen'], [50, '250 ' + DUB + ' + 3 🧪'], [75, '10 🔮 Gratis-Truhen'], [100, '1000 ' + DUB]];
  const bookHtml = () => { const all = Object.keys(BOX_ITEMS).filter((id) => !BOX_ITEMS[id].forge); /* v1.7.1 wie der Server: Mythisches (nur Schmiede) zählt nicht, ist Bonus */ const have = all.filter((id) => inventory.has(id)).length; const pct = Math.floor(have * 100 / all.length);
    const got = new Set(typeof ctx.bookClaimed === 'function' ? ctx.bookClaimed() : []);
    const lv = BOOK.map(([l, t]) => '<div class="bk-lv' + (got.has(l) ? ' done' : pct >= l ? ' ready' : '') + '"><b>' + l + ' %</b><span>' + t + '</span>' + (got.has(l) ? '<i>✓</i>' : pct >= l ? '<button data-book="' + l + '" ' + (busy ? 'disabled' : '') + '>Abholen</button>' : '<i>🔒</i>') + '</div>').join('');
    const grp = ['mythisch', 'legendaer', 'episch', 'selten', 'gewoehnlich'].map((r) => { const ids = Object.keys(BOX_ITEMS).filter((id) => BOX_ITEMS[id].rarity === r); const h = ids.filter((id) => inventory.has(id)).length;
      return '<h4 class="bk-h tvr r-' + r + '">' + esc(RNAME[r] || r) + ' <small>' + h + '/' + ids.length + (r === 'mythisch' ? ' · Bonus, nur aus der Schmiede' : '') + '</small></h4><div class="tv-grid bk-grid">' + ids.map((id) => tvCell(id, { lock: !inventory.has(id), attr: 'data-part="' + esc(id) + '" data-bookitem="1"' })).join('') + '</div>'; }).join('');
    return '<div class="bk"><div class="bk-top"><b>📖 ' + have + ' / ' + all.length + '</b><div class="bk-bar"><i style="width:' + pct + '%"></i></div><b>' + pct + ' %</b></div><div class="bk-lvs">' + lv + '</div>' + grp + '</div>'; };
  const tierLabel = { selten: 'Selten', episch: 'Episch', legendaer: 'Legendär', kult: 'Kult' };
  // v0.92 Bühne links: deine Figur (oder die Anprobe) groß im Spot
  const stageHtml = () => {
    const id = tryOn || activeAvatar || 'noergler';
    const it = AVATARS.find((a) => a.id === id);
    const has = owned.has(id);
    const fig = shopAvatarFull(id, 'stage-fig', tryOn ? {} : outfit);
    const fx = SET_FX[id];
    return '<div class="stage-spot"></div><div class="stage-figwrap">' + fig + '</div>' +
      '<div class="stage-info"><b>' + esc(it ? it.name : '') + '</b>' + (tryOn ? '<small>' + (has ? 'gehört dir' : 'Anprobe') + (fx ? ' · Set-Effekt: ' + esc(fx.name) : '') + '</small>' : '<small>So sehen dich die anderen</small>') + '</div>' +
      (tryOn && !has ? '<button class="shop-action shop-buy" data-buy="' + esc(id) + '" ' + (balance < (it ? it.price : 0) || busy ? 'disabled' : '') + '>Kaufen · ' + (it ? it.price : '') + ' ' + DUB + '</button>'
        : tryOn && has && activeAvatar !== id ? '<button class="shop-action shop-select" data-select="' + esc(id) + '" ' + (busy ? 'disabled' : '') + '>Auswählen</button>'
        : tryOn ? '<button class="shop-action shop-plain" data-try="">Zurück zu mir</button>' : '');
  };

  // v0.99 Sprüche & Emotes teilen sich einen Reiter
  const subTabs = () => '<div class="wd-filter shop-sub"><button class="' + (tab === 'sprueche' ? 'on' : '') + '" data-tab="sprueche">💬<span class="tl"> Sprüche</span></button><button class="' + (tab === 'emotes' ? 'on' : '') + '" data-tab="emotes">😀 Emotes</button></div>';
  const avatarCard = (item) => {
    const has = owned.has(item.id);
    const active = activeAvatar === item.id;
    const action = active
      ? '<span class="shop-active">✓ Aktiv</span>'
      : has
        ? '<button class="shop-action shop-select" data-select="' + esc(item.id) + '" ' + (busy?'disabled':'') + '>Auswählen</button>'
        : '<button class="shop-action shop-buy" data-buy="' + esc(item.id) + '" ' + (balance<item.price||busy?'disabled':'') + '>Kaufen · ' + item.price + ' ' + DUB + '</button>';
    // v0.92: Kachel antippen = links anprobieren; kein Dauer-Schimmer, Seltenheit nur über Rahmen
    return '<article class="shop-item shop-avatar-item v2 shop-tier-' + esc(item.tier) + (active ? ' is-active' : '') + (has ? ' is-owned' : '') + (tryOn === item.id ? ' is-trying' : '') + '">' +
      '<button class="shop-try" data-try="' + esc(item.id) + '" aria-label="' + esc(item.name) + ' anprobieren">' +
      '<span class="shop-tier-tag">' + tierLabel[item.tier] + '</span>' +
      '<span class="shop-art full" data-tier="' + esc(item.tier) + '">' + shopAvatarFull(item.id, 'card-fig') + '</span>' +
      '<strong class="shop-item-name">' + esc(item.name) + '</strong>' + (SET_FX[item.id] ? '<small class="shop-fxname">✨ ' + esc(SET_FX[item.id].name) + '</small>' : '') + (has ? '<i class="shop-check" aria-label="hast du">✓</i>' : '') + '</button>' +
      action + '</article>';
  };

  const sayingCard = (item) => {
    const has = owned.has(item.id);
    return '<article class="shop-item shop-saying-item' + (has ? ' is-owned' : '') + '"><div class="shop-bubble">' + esc(item.text) + '</div>' +
      (has ? '<span class="shop-owned">✓ hast du</span>'
        : freeLeft > 0 && typeof ctx.claimFree === 'function' ? '<button class="shop-action shop-free" data-free="' + esc(item.id) + '" ' + (busy?'disabled':'') + '>🎁 Gratis nehmen</button>'
        : '<button class="shop-action shop-buy" data-buy="' + esc(item.id) + '" ' + (balance<item.price||busy?'disabled':'') + '>Kaufen · ' + item.price + ' ' + DUB + '</button>') +
      '</article>';
  };

  const customCard = () => {
    const has = owned.has(SHOP_CUSTOM.id);
    return '<article class="shop-item shop-custom-item' + (has ? ' is-owned' : '') + '"><div class="shop-custom-head">✍️ <strong>Eigener Spruch</strong></div>' +
      (has
        ? '<div class="shop-bubble">' + (customText ? esc(customText) : '<i>noch leer – schreib was!</i>') + '</div>' +
          '<form class="shop-custom-form" data-customform><input type="text" maxlength="' + SHOP_CUSTOM.max + '" placeholder="Dein Spruch (max. ' + SHOP_CUSTOM.max + ' Zeichen)" value="' + esc(customText) + '" aria-label="Eigener Spruch" ' + (busy?'disabled':'') + '>' +
          '<button class="shop-action shop-select" type="submit" ' + (busy?'disabled':'') + '>Speichern</button></form>'
        : '<p class="shop-emote-text">Nur du hast ihn, jederzeit änderbar.</p>' +
          '<button class="shop-action shop-buy" data-buy="' + SHOP_CUSTOM.id + '" ' + (balance<SHOP_CUSTOM.price||busy?'disabled':'') + '>Kaufen · ' + SHOP_CUSTOM.price + ' ' + DUB + '</button>') +
      '</article>';
  };

  const emoteCard = (item) => {
    const has = owned.has(item.id);
    return '<article class="shop-item shop-emote-item' + (has ? ' is-owned' : '') + '"><div class="shop-emote-icon">' + item.icon + '</div>' +
      '<strong class="shop-item-name">' + esc(item.name) + '</strong><p class="shop-emote-text">' + esc(item.text) + '</p>' +
      (has ? '<span class="shop-owned">✓ hast du</span>'
        : '<button class="shop-action shop-buy" data-buy="' + esc(item.id) + '" ' + (balance<item.price||busy?'disabled':'') + '>Kaufen · ' + item.price + ' ' + DUB + '</button>') +
      '</article>';
  };

  // v2.5 Laden: alles, was man mit Dublonen kauft – links Anprobe an der eigenen Figur
  const offPct = (id) => offer && offer.set === id ? Number(offer.pct) || 0 : 0;
  const setCost = (id) => { const pr = setPrice(id, inventory); if (!pr) return pr; const d = offPct(id); return d ? Math.round(pr * (100 - d) / 100) : pr; };
  const ladenSets = () => Object.keys(BOX_SETS).filter((id) => setPrice(id, inventory) !== null || boxSetParts(id).every((p) => inventory.has(p)))
    .sort((a, b) => offPct(b) - offPct(a) || (setCost(a) || 0) - (setCost(b) || 0));
  const ladenStage = () => {
    if (lsub === 'sets') { const id = ladenSel && BOX_SETS[ladenSel] ? ladenSel : null; const ps = id ? boxSetParts(id) : null;
      const o = ps ? { ...outfit, kopf: ps[0], brust: ps[1], beine: ps[2] } : outfit; const pr = id ? setCost(id) : null; const full = id && ps.every((p) => inventory.has(p));
      return '<div class="tv-stage pnl">' + (id ? '<span class="tv-try">👁 Anprobe</span>' : '') + '<div class="tv-fig">' + previewFor(o) + '</div><div class="tv-figname"><b>' + (id ? BOX_SETS[id].icon + ' ' + esc(BOX_SETS[id].name) + '-Set' : 'Tippe ein Set an') + '</b>' + (id && SET_FX[id] ? '<small>✨ ' + esc(SET_FX[id].name) + '</small>' : '') + '</div>' +
        (id ? full ? '<button class="tv-btn" data-wearset="' + esc(id) + '">Anziehen</button>' : '<button class="tv-btn" data-buyset="' + esc(id) + '" ' + (busy || balance < pr ? 'disabled' : '') + '>' + pr + ' ' + DUB + ' · kaufen</button>' + (offPct(id) ? '<small class="tv-dealnote">Angebot des Tages −' + offPct(id) + ' %</small>' : '') : '') + '</div>'; }
    return '<aside class="tv-stage pnl shop-stage">' + stageHtml() + '</aside>'; };
  const ladenTab = () => {
    const chips = '<div class="tv-modes">' + [['sets', '🛡️ Sets'], ['avatare', '🐮 Figuren'], ['designs', '🎨 Designs'], ['sprueche', '💬 Sprüche'], ['emotes', '😀 Emotes']].map(([k, l]) => '<button class="tv-chip' + (lsub === k ? ' on' : '') + '" data-lsub="' + k + '">' + l + '</button>').join('') + '</div>';
    let body = '';
    if (lsub === 'sets') body = '<div class="tv-offers">' + ladenSets().map((id) => { const ps = boxSetParts(id); const full = ps.every((p) => inventory.has(p)); const d = offPct(id); const pr = setCost(id); const base = setPrice(id, inventory); const r = rarOf(ps[1]);
      return '<button class="tv-offer r-' + r + (ladenSel === id ? ' on' : '') + (d && !full ? ' deal' : '') + '" data-ladensel="' + esc(id) + '">' + (d && !full ? '<i class="tv-sale">−' + d + ' %<small>Angebot</small></i>' : '') + (full ? '<i class="tb wear">✓ hast du</i>' : '') +
        shopAvatarFull(activeAvatar || 'noergler', 'still', { kopf: ps[0], brust: ps[1], beine: ps[2] }) + '<b>' + BOX_SETS[id].icon + ' ' + esc(BOX_SETS[id].name) + '</b><span class="tv-price">' + (full ? 'anziehen' : (d ? '<s>' + base + '</s> ' : '') + pr + ' ' + DUB) + '</span></button>'; }).join('') + '</div>';
    else if (lsub === 'avatare') body = TIERS.map((t) => '<h3 class="tv-h">' + esc(t.label) + ' <small>' + t.items.filter((x) => owned.has(x.id)).length + '/' + t.items.length + '</small></h3><div class="shop-grid shop-avatar-grid">' + t.items.map(avatarCard).join('') + '</div>').join('');
    else if (lsub === 'designs') body = designsTab();
    else if (lsub === 'emotes') body = '<div class="shop-grid shop-emote-grid">' + SHOP_EMOTES.filter((x) => !x.draft).map(emoteCard).join('') + '</div><p class="shop-hint">Im Spiel: auf deine Figur tippen → 💬 → Emote auswählen.</p>';
    else body = (freeLeft > 0 && typeof ctx.claimFree === 'function' ? '<p class="shop-gift">🎁 Such dir <b>' + freeLeft + (freeLeft > 1 ? ' Sprüche' : ' Spruch') + '</b> gratis aus!</p>' : '') + '<div class="shop-saying-list">' + customCard() + SHOP_SAYINGS.map(sayingCard).join('') + '</div>';
    const wide = lsub === 'designs' || lsub === 'sprueche' || lsub === 'emotes';
    return '<div class="tv-laden' + (wide ? ' wide' : '') + '">' + (wide ? '' : ladenStage()) + '<div class="tv-list pnl">' + chips + '<div class="tv-scroll">' + body + '</div></div></div>';
  };
  // v2.7 „Alle Doppelten verwerten“: von jedem Teil bleibt 1 (Legendäre auf Wunsch 2), Waffen mit +Stufe bleiben ganz
  const dupePlan = () => { const out = { count: 0, dub: 0, items: [], pot: 0 };
    for (const id of sortItems([...inventory].filter((x) => BOX_ITEMS[x] && BOX_ITEMS[x].slot !== 'design'))) { const n = cntOf(id); if (n < 2 || plusMap[id]) continue;
      const r = rarOf(id); const k = n - (keepLeg && r === 'legendaer' ? 2 : 1); if (k <= 0) continue;
      out.count += k; out.dub += k * SALVAGE.dub[r]; out.pot += k * SALVAGE.trank[r] / 100; out.items.push([id, k]); }
    return out; };
  const dupeHtml = (dp) => '<h3>🧹 Alle Doppelten</h3>' + (dp.count ? '<div class="tv-dupes">' + dp.items.map(([id, k]) => '<span class="tvd r-' + rarOf(id) + '">' + itemThumb(id) + '<b>' + k + '×</b></span>').join('') + '</div>' +
      '<div class="tv-row big"><span>Du bekommst</span><b>+' + dp.dub + ' ' + DUB + '</b></div><div class="tv-row"><span>Glückstrank-Chance</span><b>🧪 ~' + dp.pot.toLocaleString('de-DE', { maximumFractionDigits: 1 }) + '</b></div><small class="tv-hint">' + dp.count + ' Teile · von jedem bleibt eins · Waffen mit +Stufe bleiben unberührt</small>'
      : '<p class="tv-none">Keine Doppelten – alles einzigartig 👌</p>') +
    '<button class="tv-toggle' + (keepLeg ? ' on' : '') + '" data-keepleg><span class="sw"></span><span><b>Legendäre doppelt behalten</b><small>' + (keepLeg ? 'An: von Legendären bleiben 2 (für Mythisch)' : 'Aus: auch Legendäre bis auf 1 verwerten') + '</small></span></button>' +
    (dp.count ? '<button class="tv-btn big" data-dupesgo ' + (busy ? 'disabled' : '') + '>♻️ ' + dp.count + ' Teile verwerten</button>' : '') + '<button class="tv-btn ghost" data-dupesno>Zurück</button>';
  async function doDupes() {
    if (busy || typeof ctx.salvageDupes !== 'function') return; busy = true; notice = ''; render();
    try { const r = await ctx.salvageDupes(keepLeg); balance = Number(r.balance) || balance; luck = Number(r.luck) || luck; dupePrev = false; salvSel = null;
      sfx('salv'); buzz([40, 40, 40]); notice = r.count ? '♻️ ' + r.count + ' Teile verwertet: +' + r.dublonen + ' Dublonen' + (r.potions ? ' und 🧪 ' + r.potions + (r.potions > 1 ? ' Glückstränke!' : ' Glückstrank!') : '') : 'Keine Doppelten – alles einzigartig 👌'; noticeKind = 'success'; }
    catch (e) { notice = e?.message || 'Verwerten hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }
  // v2.5 Schmiede: links deine Gegenstände (nach Seltenheit), Mitte groß die Waffe, rechts Chance/Trank/Risiko/Kosten
  const schmiedeTab = () => {
    const modes = '<div class="tv-modes">' + [['plus', '⬆️ Uppen'], ['merge', '🔀 Verschmelzen'], ['wreck', '🔧 Zerbrochen']] /* v2.25 (Alp): Verwerten entfällt */.map(([k, l]) => '<button class="tv-chip' + (fmode === k ? ' on' : '') + '" data-fmode="' + k + '">' + l + '</button>').join('') + '</div>';
    const dings = sortItems([...inventory].filter((id) => BOX_ITEMS[id] && BOX_ITEMS[id].slot === 'ding'));
    if (fmode === 'wreck') { // v2.16.1 (Alp): Zerbrochenes als eigener Reiter neben „Verwerten“
      const wr = typeof ctx.wrecks === 'function' ? ctx.wrecks() : {}; const ids = Object.keys(wr).filter((x) => wr[x] > 0);
      const list = ids.length ? ids.map((x) => { const c = REPAIR[rarOf(x)] || 20; return '<div class="tv-wreck"><span class="tv-cell mini wreck r-' + rarOf(x) + '">' + itemThumb(x) + '</span><span class="tvw-t"><b>' + esc(itemInfo(x)?.name || x) + (wr[x] > 1 ? ' ×' + wr[x] : '') + '</b><small>' + esc(RARITIES[rarOf(x)]?.name || '') + ' · reparieren macht sie wieder +0</small></span><button class="tv-btn" data-repair="' + esc(x) + '" ' + (balance < c || busy ? 'disabled' : '') + '>🔧 ' + c + ' ' + DUB + '</button></div>'; }).join('')
        : '<p class="tv-hint">Nichts kaputt – gut so! Zerbricht beim Uppen eine Waffe, landet sie hier und du kannst sie reparieren.</p>';
      return '<div class="tv-sch"><div class="tv-list pnl narrow">' + modes + '</div><div class="tv-anvil pnl"><h3>🔧 Zerbrochene Waffen</h3><div class="tv-wrecks big">' + list + '</div></div><div class="tv-side pnl"><h3>Reparieren</h3>' + Object.entries(REPAIR).map(([r, c]) => '<div class="tv-row"><span class="tvr r-' + r + '">● ' + RARITIES[r].name + '</span><small>' + c + ' ' + DUB + '</small></div>').join('') + '<small class="tv-hint">Reparierte Waffen starten wieder bei +0.</small></div></div>';
    }
    if (fmode === 'salv') fmode = 'merge';
    if (fmode === 'salv') {
      const all = sortItems([...inventory].filter((id) => BOX_ITEMS[id] && BOX_ITEMS[id].slot !== 'design'));
      if (salvSel && !inventory.has(salvSel)) salvSel = null;
      const id = salvSel; const r = id ? rarOf(id) : null; const n = id ? cntOf(id) : 0; const worn = id && Object.values(outfit).includes(id) && n <= 1;
      const right = id ? '<h3>' + esc(BOX_ITEMS[id].name) + '</h3><div class="tv-row"><span>Du bekommst</span><b>+' + SALVAGE.dub[r] + ' ' + DUB + '</b></div><div class="tv-row"><span>Mit Glück dazu</span><b>🧪 ' + SALVAGE.trank[r] + ' %</b></div>' +
        (worn ? '<div class="tv-risk calm">Das trägst du gerade – erst ausziehen.</div>' : n <= 1 ? '<div class="tv-risk bad">Letztes Exemplar – danach ist es weg' + (plusMap[id] ? ' (auch die +' + plusMap[id] + ')' : '') + '.</div>' : '<div class="tv-risk calm">Du hast es ' + n + '× – eins wird verwertet.</div>') +
        '<button class="tv-btn big" data-salvage="' + esc(id) + '" ' + (worn || busy ? 'disabled' : '') + '>♻️ Verwerten</button>' : '<p class="tv-hint">Tippe links ein Teil an. Doppelte werden zu ' + DUB + ' – manchmal springt ein 🧪 Glückstrank raus.</p>';
      const dp = dupePlan(); const sideR = dupePrev ? dupeHtml(dp) : right + '<button class="tv-btn ghost dupes" data-dupes ' + (busy ? 'disabled' : '') + '>🧹 Alle Doppelten verwerten' + (dp.count ? ' · ' + dp.count : '') + '</button>';
      return '<div class="tv-sch"><div class="tv-list pnl narrow">' + modes + '<div class="tv-scroll"><div class="tv-grid">' + all.map((x) => tvCell(x, { on: x === salvSel, attr: 'data-salvsel="' + esc(x) + '"' })).join('') + '</div></div></div>' +
        '<div class="tv-anvil pnl">' + (id ? '<div class="tva-item">' + (BOX_ITEMS[id].slot === 'ding' ? bigWeapon(id, 0) : itemThumb(id, true)) + '</div>' : '<span class="tva-empty">♻️</span>') + '</div><div class="tv-side pnl">' + sideR + '</div></div>';
    }
    if (fmode === 'merge') {
      const mits = sortItems([...inventory].filter((x) => BOX_ITEMS[x] && ['ding', 'kopf', 'brust', 'beine'].includes(BOX_ITEMS[x].slot))); // v2.25: auch Kleidung
      const grid = (on) => '<div class="tv-list pnl narrow">' + modes + '<div class="tv-scroll"><div class="tv-grid">' + mits.map((x) => tvCell(x, { attr: 'data-mpick="' + esc(x) + '"', pick: (forge || []).filter((y) => y === x).length || 0, on: on(x) })).join('') + '</div></div></div>';
      const f0 = forge && forge[0];
      if (f0 && BOX_ITEMS[f0] && BOX_ITEMS[f0].slot !== 'ding') { // v2.25 Kleidung: 2 (Gewöhnlich/Selten) bzw. 3 (Episch/Legendär) Teile gleicher Platz + Seltenheit
        const r = rarOf(f0); const nw = wearNeed(f0); const nx = NEXT_RAR[r]; const sl = SLOTS.find((q) => q.id === BOX_ITEMS[f0].slot); const okW = nw && forge.length === nw;
        const cells = Array.from({ length: nw || 1 }, (_, k) => forge[k] ? '<span class="tvm-pick r-' + rarOf(forge[k]) + '">' + itemThumb(forge[k]) + '</span>' : '<span class="tvm-pick empty">?</span>').join('<b>+</b>');
        return '<div class="tv-sch">' + grid((x) => forge.includes(x)) +
          '<div class="tv-anvil pnl"><div class="tvm' + (nw > 2 ? ' w3' : '') + '">' + cells + '<b>→</b><span class="tvm-pick res' + (nx ? ' r-' + nx : ' empty') + '">' + (okW ? '✨' : '?') + '</span></div>' + (nx ? '<b class="tvm-out tvr r-' + nx + '">' + (nx === 'mythisch' ? '🌌 Mythisch: ' + esc(itemInfo(MYTH_WEAR[BOX_ITEMS[f0].slot])?.name || '') : 'Zufällig: ' + esc(RARITIES[nx].name) + ' · ' + esc(sl ? sl.name : '')) + '</b>' : '') + '</div>' +
          '<div class="tv-side pnl"><h3>Kleidung verschmelzen</h3><p class="tv-hint">' + (nw ? nw + ' Teile vom gleichen Platz (' + esc(sl ? sl.name : '') + ') mit derselben Seltenheit → ' + (nx === 'mythisch' ? '„' + esc(itemInfo(MYTH_WEAR[BOX_ITEMS[f0].slot])?.name || '') + '“ (mythisch)' : 'ein zufälliges Teil eine Stufe höher') + '. Dasselbe Teil darf mehrfach rein.' : 'Mythische Kleidung ist schon ganz oben.') + '</p>' +
          '<button class="tv-btn big" data-forge="go" ' + (okW && !busy ? '' : 'disabled') + '>🔀 Verschmelzen</button><button class="tv-btn ghost" data-forge="clear">Auswahl leeren</button></div></div>';
      }
      if (f0 && rarOf(f0) === 'mythisch' && BOX_ITEMS[f0]?.slot === 'ding') { // v2.25: doppelte Mythische → +1 Stufe
        const n2 = cntOf(f0); const p0 = plusMap[f0] || 0; const okM = n2 >= 2 && p0 < 10;
        return '<div class="tv-sch">' + grid((x) => x === f0) +
          '<div class="tv-anvil pnl"><div class="tva-item">' + bigWeapon(f0, 0) + '</div><b class="tvm-out tvr r-mythisch">' + esc(itemInfo(f0)?.name || '') + ' <span class="pl-t">+' + (p0 > ENH.shown ? '?' : p0) + ' → +' + (p0 + 1 > ENH.shown ? '?' : p0 + 1) + '</span></b></div>' +
          '<div class="tv-side pnl"><h3>Mythisch doppelt</h3><p class="tv-hint">Das zweite Exemplar wird eingeschmolzen: Deine Waffe steigt sicher um <b>+1</b> – ohne Bruch-Risiko (höchstens +10). Du hast sie <b>' + n2 + '×</b>.</p>' +
          '<button class="tv-btn big" data-forge="go" ' + (okM && !busy ? '' : 'disabled') + '>🌌 Einschmelzen (+1)</button><button class="tv-btn ghost" data-forge="clear">Auswahl leeren</button></div></div>';
      }
      const r0 = forge && forge[0] ? rarOf(forge[0]) : null; const need = r0 && (RECIPE_NEED[r0] || recipesFor(forge[0]).length) ? 1 : 0; // v2.21: alle Teile mit Rezepten
      const ok = need ? true : forge && forge.length === 2 && r0 && rarOf(forge[1]) === r0 && NEXT_RAR[r0];
      if (!forge) forge = [];
      if (need) { const id = forge[0]; const recs = recipesFor(id); const R = recs.find((q) => q.out === recOut) || recs[0];
        if (!R) return '<div class="tv-sch">' + grid((x) => x === id) + // v2.23 (Alp-Screenshot): Liste bleibt, man kann ein anderes Teil wählen
          '<div class="tv-anvil pnl"><div class="tva-item">' + (BOX_ITEMS[id]?.slot === 'ding' ? bigWeapon(id, 0) : itemThumb(id, true)) + '</div></div><div class="tv-side pnl"><h3>Verschmelzen</h3><p class="tv-hint">Für <b>' + esc(itemInfo(id)?.name || '') + '</b> gibt es kein Rezept. Tippe links ein anderes Teil an.</p><button class="tv-btn ghost" data-forge="clear">Auswahl leeren</button></div></div>';
        recOut = R.out; const okR = R.a === R.b ? cntOf(R.a) >= R.n : cntOf(R.a) >= 1 && cntOf(R.b) >= 1; const nm = (x) => esc(itemInfo(x)?.name || '');
        const inp = R.a === R.b ? '<span class="tvm-pick r-' + rarOf(R.a) + '">' + itemThumb(R.a) + '<i class="tvm-n">' + cntOf(R.a) + '/' + R.n + '</i></span>'
          : '<span class="tvm-pick r-' + rarOf(R.a) + '">' + itemThumb(R.a) + '<i class="tvm-n">' + Math.min(1, cntOf(R.a)) + '/1</i></span><b>+</b><span class="tvm-pick r-' + rarOf(R.b) + '">' + itemThumb(R.b) + '<i class="tvm-n">' + Math.min(1, cntOf(R.b)) + '/1</i></span>';
        const rows = recs.map((q) => { const okq = q.a === q.b ? cntOf(q.a) >= q.n : cntOf(q.a) >= 1 && cntOf(q.b) >= 1;
          return '<button class="tv-rec ' + (q.out === R.out ? 'on ' : '') + (okq ? 'ok' : '') + '" data-recout="' + esc(q.out) + '"><span class="tvr-in">' + (q.a === q.b ? q.n + '× ' + nm(q.a) : nm(q.a) + ' + ' + nm(q.b)) + '</span><span class="tvr-out r-' + rarOf(q.out) + '">→ ' + nm(q.out) + '</span><i>' + (okq ? '✓' : '') + '</i></button>'; }).join('');
        return '<div class="tv-sch">' + grid((x) => x === id) +
          '<div class="tv-anvil pnl"><div class="tvm rec">' + inp + '<b>→</b><span class="tvm-pick res r-' + rarOf(R.out) + '">' + itemThumb(R.out) + '</span></div><b class="tvm-out tvr r-' + rarOf(R.out) + '">' + nm(R.out) + '</b></div>' +
          '<div class="tv-side pnl"><h3>📜 Rezepte (' + recs.length + ')</h3><div class="tv-recs">' + rows + '</div>' +
          '<button class="tv-btn big" data-forge="go" ' + (okR && !busy ? '' : 'disabled') + '>🔀 Schmieden</button><button class="tv-btn ghost" data-forge="clear">Auswahl leeren</button></div></div>'; }
      const pick = (k) => forge[k] ? '<span class="tvm-pick r-' + rarOf(forge[k]) + '">' + itemThumb(forge[k]) + '</span>' : '<span class="tvm-pick empty">?</span>';
      return '<div class="tv-sch">' + grid((x) => forge.includes(x)) +
        '<div class="tv-anvil pnl"><div class="tvm">' + pick(0) + '<b>+</b>' + pick(1) + '<b>→</b><span class="tvm-pick res' + (ok ? ' r-' + NEXT_RAR[r0] : ' empty') + '">' + (ok ? '✨' : '?') + '</span></div>' + (ok ? '<b class="tvm-out tvr r-' + NEXT_RAR[r0] + '">' + RNAME[NEXT_RAR[r0]] + '</b>' : '') + '</div>' +
        '<div class="tv-side pnl"><h3>Verschmelzen</h3><p class="tv-hint">' + (forge.length < 2 ? 'Gewöhnlich/Selten: 2 gleicher Seltenheit → zufällig eine Stufe höher. Ab Episch gibt es feste 📜 Rezepte: 4× dieselbe epische Waffe → eine bestimmte legendäre, 2× dieselbe legendäre → eine bestimmte mythische. Tippe eine an!' : ok ? 'Beide werden verbraucht – du bekommst zufällig einen ' + RARITIES[NEXT_RAR[r0]].name + '-Gegenstand.' : r0 === 'legendaer' ? 'Für Mythisch brauchst du zweimal DENSELBEN legendären Gegenstand.' : r0 === 'mythisch' ? 'Mythisch ist die höchste Seltenheit.' : 'Die beiden haben nicht dieselbe Seltenheit.') + '</p>' +
        '<button class="tv-btn big" data-forge="go" ' + (ok && !busy ? '' : 'disabled') + '>🔀 Verschmelzen</button>' + (forge.length ? '<button class="tv-btn ghost" data-forge="clear">Auswahl leeren</button>' : '') + '</div></div>';
    }
    if (!dings.length) return '<div class="tv-sch">' + modes + '<p class="tv-hint">Du hast noch keine Gegenstände. Hol dir welche aus der 🔮 Truhe!</p></div>';
    if (!fsel || !dings.includes(fsel)) fsel = outfit.ding && dings.includes(outfit.ding) ? outfit.ding : dings[0];
    const p = plusMap[fsel] || 0; const it = itemInfo(fsel); const max = p >= ENH.max; const secretNext = p >= ENH.shown; // v2.14: über +6 nur „+?“
    const ch = max ? 0 : enhChance(p); const dub = max ? 0 : ENH.dub[p];
    const can = !max && balance >= dub && !busy && (!useLuck || luck > 0) && (!useBig || luckBig > 0);
    const right = max ? '<h3>🌌 +10 – Legende!</h3><p class="tv-hint">Du hast alles entdeckt. Den Effekt kannst du in der Ausrüstung wählen.</p>'
      : '<div class="tv-gauge"><div class="tv-ring" style="--p:' + ch + '"><b>' + ch + '<small>%</small></b></div><div class="tv-gtx"><span>Erfolgschance</span><b class="tv-cost">' + dub + ' ' + DUB + '</b><small>Kosten pro Versuch</small></div></div>' + /* v2.27 (Alp): klarere Anzeige */
        (luck ? '<button class="tv-toggle' + (useLuck ? ' on' : '') + '" data-useluck><span class="sw"></span><span><b>🧪 Glückstrank ' + (useLuck ? 'ist an' : 'einsetzen') + '</b><small>' + luck + ' übrig · +' + ENH.luck + ' % · ' + (p >= ENH.luckDropFrom ? 'kein Bruch' : 'Stufe bleibt sicher') + '</small></span></button>'
          : '<button class="tv-toggle off" data-buyluck ' + (balance < LUCK_PRICE || busy ? 'disabled' : '') + '><span class="sw"></span><span><b>🧪 Kein Trank</b><small>Kaufen · ' + LUCK_PRICE + ' ' + DUB + '</small></span></button>') +
        (luckBig ? '<button class="tv-toggle big' + (useBig ? ' on' : '') + '" data-usebig><span class="sw"></span><span><b>⚗️ Großer Trank ' + (useBig ? 'ist an' : 'einsetzen') + '</b><small>' + luckBig + ' übrig · +' + ENH.luckBig + ' % · nie Rückfall</small></span></button>' : '<button class="tv-toggle off big" data-buybig ' + (balance < LUCK_BIG_PRICE || busy ? 'disabled' : '') + '><span class="sw"></span><span><b>⚗️ Großer Trank</b><small>Kaufen · ' + LUCK_BIG_PRICE + ' ' + DUB + ' · +' + ENH.luckBig + ' %</small></span></button>') +
        riskHtml(p) +
        '<button class="tv-btn big" data-enhance="' + esc(fsel) + '" ' + (can ? '' : 'disabled') + '>⚒️ Uppen</button>' + (balance < dub ? '<small class="tv-need">Dir fehlen ' + (dub - balance) + ' Dublonen</small>' : '');
    // v2.16: doppelte Waffe → sicher +1 (bis +3) · Wracks reparieren
    const dupeUp = cntOf(fsel) >= 2 && p < DUPE_MAX ? '<button class="tv-btn ghost dupeup" data-dupeup="' + esc(fsel) + '" ' + (busy ? 'disabled' : '') + '>♻️ Doppelte einschmelzen <small>sicher +1 · bis +' + DUPE_MAX + '</small></button>' : '';
    const wr = typeof ctx.wrecks === 'function' ? ctx.wrecks() : {}; const wrIds = Object.keys(wr).filter((x) => wr[x] > 0);
    const wrecksHtml = wrIds.length ? '<div class="tv-wrecks"><h4>🔧 Zerbrochen</h4>' + wrIds.map((x) => { const c = REPAIR[rarOf(x)] || 20; return '<div class="tv-wreck"><span class="tv-cell mini wreck r-' + rarOf(x) + '">' + itemThumb(x) + '</span><span class="tvw-t"><b>' + esc(itemInfo(x)?.name || x) + (wr[x] > 1 ? ' ×' + wr[x] : '') + '</b><small>Wrack – reparieren macht sie wieder +0</small></span><button class="tv-btn" data-repair="' + esc(x) + '" ' + (balance < c || busy ? 'disabled' : '') + '>🔧 ' + c + ' ' + DUB + '</button></div>'; }).join('') + '</div>' : '';
    const ask = askNoLuck === fsel && !max ? '<div class="tv-ask" role="alertdialog"><h3>🧪 Sicher ohne Trank uppen?</h3><p class="tv-hint">Ohne Glückstrank: <b>' + ch + ' %</b> Chance und <b>' + ENH.brk[p] + ' % Bruchgefahr</b> bei Fehlschlag.</p>' +
      '<button class="tv-btn big" data-noluckgo="' + esc(fsel) + '">⚒️ Ja, ohne Trank</button>' + (luck ? '<button class="tv-btn ghost" data-noluckuse>🧪 Lieber mit Trank (' + luck + ' übrig)</button>' : '<button class="tv-btn ghost" data-buyluck ' + (balance < LUCK_PRICE || busy ? 'disabled' : '') + '>🧪 Trank kaufen · ' + LUCK_PRICE + ' ' + DUB + '</button>') + '<button class="tv-btn ghost" data-noluckno>Abbrechen</button></div>' : '';
    return '<div class="tv-sch"><div class="tv-list pnl narrow">' + modes + '<div class="tv-scroll"><div class="tv-grid">' + dings.map((x) => tvCell(x, { on: x === fsel, attr: 'data-fsel="' + esc(x) + '"' })).join('') + '</div></div></div>' +
      '<div class="tv-anvil pnl r-' + rarOf(fsel) + '"><h3>' + esc(it ? it.name : fsel) + ' <span class="pl-t pl-' + p + '">+' + p + '</span>' + (max ? '' : secretNext ? ' → <span class="pl-t pl-q">+?</span>' : ' → <span class="pl-t pl-' + (p + 1) + '">+' + (p + 1) + '</span>') + '</h3><div class="tva-item"><span class="tva-floor"></span>' + (enhFx ? '' : bigWeapon(fsel, ladPrev != null ? ladPrev : shownLevel(fsel, p))) + '</div>' + (!max && !enhFx && ladPrev == null ? '<div class="tva-next" title="So sieht die nächste Stufe aus"><small>Danach</small>' + (secretNext ? '<span class="tva-q">?</span>' : bigWeapon(fsel, p + 1)) + '<b class="pl-t pl-' + (secretNext ? 'q' : p + 1) + '">+' + (secretNext ? '?' : p + 1) + '</b></div>' : '') + /* v2.27 Vorschau */
      '<div class="tva-ladder">' + Array.from({ length: Math.max(ENH.shown, Math.min(ENH.max, p)) }, (_, i) => i + 1).map((k) => '<button class="' + (k <= p ? 'done ' : k === p + 1 ? 'next ' : '') + (ladPrev === k ? 'look ' : '') + 'pl-' + k + '" data-ladder="' + k + '" title="So sieht +' + k + ' aus">+' + k + '</button>').join('') + (secretNext && !max ? '<button class="secret" disabled title="Was kommt wohl danach?">?</button>' : '') + '</div>' + (ladPrev != null && ladPrev !== p ? '<small class="tva-prev">👁 Vorschau +' + ladPrev + (ladPrev > p ? ' – noch nicht erreicht' : '') + ' · nochmal tippen = zurück</small>' : '') + '</div>' +
      '<div class="tv-side pnl">' + (ask || right + dupeUp) + '</div></div>';
  };

  function render() {
    const nAv = AVATARS.filter((x) => owned.has(x.id)).length, nSp = SHOP_SAYINGS.filter((x) => owned.has(x.id)).length + (owned.has(SHOP_CUSTOM.id) ? 1 : 0);
    const viewKey = tab + '|' + slot + '|' + only; const snap = viewKey === lastView ? snapScroll(root) : null; lastView = viewKey; // gleicher Reiter → Stelle halten
    const unseen = [...inventory].some((id) => BOX_ITEMS[id] && BOX_ITEMS[id].slot !== 'design' && isNew(id));
    const bk = bookStat(); const bkGot = new Set(typeof ctx.bookClaimed === 'function' ? ctx.bookClaimed() : []); const bkReady = BOOK.some(([l]) => bk.pct >= l && !bkGot.has(l));
    const TABS = [['garderobe', '🧍', 'Ausrüstung', unseen || bkReady], ['kiste', '🔮', 'Truhe', !!boxFree()], ['schmiede', '⚒️', 'Schmiede', false], ['laden', '🛒', 'Laden', !!(offer && setPrice(offer.set, inventory))]];
    root.innerHTML =
      '<section class="shop-shell tav" aria-label="Shop">' +
        '<header class="tv-top"><nav class="tv-tabs" role="tablist">' + TABS.map(([k, i, l, dot]) => '<button role="tab" data-tab="' + k + '" class="tv-tab' + (tab === k ? ' on' : '') + '"><i>' + i + '</i><span class="tl">' + l + '</span>' + (dot ? '<b class="dot"></b>' : '') + '</button>').join('') + '</nav>' +
        '<div class="tv-cur">' + '<button class="tv-c" data-dubinfo title="Wie verdiene ich Dublonen?">' + DUB + '<b>' + new Intl.NumberFormat('de-DE').format(balance) + '</b></button><span class="tv-c" title="Glückstränke">🧪<b>' + luck + '</b></span>' + (luckBig ? '<span class="tv-c big" title="Große Glückstränke">⚗️<b>' + luckBig + '</b></span>' : '') + '</div>' +
        '<button class="tv-x" data-close aria-label="Shop schließen">✕</button></header>' +
        (dubInfo ? '<div class="dub-pop" role="dialog" aria-label="Dublonen verdienen"><b>So verdienst du ' + DUB + '</b><ul><li>🎲 Jede Partie <b>+' + EARN.partie + '</b></li><li>🐄 Jedes Quartett <b>+' + EARN.quartett + '</b> (bis +' + EARN.quartett * EARN.quartettMax + ')</li><li>🥈 Platz 2 <b>+' + EARN.platz2 + '</b> (ab 3 Spielern)</li><li>🏆 Sieg <b>+' + EARN.sieg + '</b> und 🧪 1 Glückstrank</li><li>☀️ Erste Partie des Tages <b>+' + EARN.tag + '</b></li><li>🔮 Doppelte aus der Truhe & ♻️ Verwerten</li></ul><b>🧪 Glückstränke</b><ul><li>🏆 Jeder Sieg · 🔥 7 Tage Kisten-Serie · ♻️ mit Glück beim Verwerten</li><li>🛒 Kaufen für ' + LUCK_PRICE + ' ' + DUB + '</li><li>⚒️ Beim Uppen: +' + ENH.luck + ' %, nichts bricht (ab +' + ENH.luckDropFrom + ' kann sie mit ' + ENH.luckDrop + ' % eine Stufe fallen)</li></ul></div>' : '') +
        (notice ? '<div class="shop-notice shop-notice-' + noticeKind + '" role="status">' + esc(notice) + '</div>' : '') +
        '<div class="shop-content tv-content">' +
          (tab === 'schmiede' ? schmiedeTab() : tab === 'kiste' ? kisteTab() : tab === 'laden' ? ladenTab() : garderobeTab()) +
        '</div>' + forgeFxHtml() + enhFxHtml() + '</section>';
    restoreScroll(root, snap); // v0.99 Scroll-Stand bleiben

    root.querySelector('[data-close]')?.addEventListener('click', () => ctx.close());
    // v0.93: Gegenstands-Kacheln auf das Teil zuschneiden (jeder Gegenstand ist anders groß)
    root.querySelectorAll('.thumb-fig.slot-ding svg').forEach((svg) => { try { const g = svg.querySelector('.sa-ding'); const b = g && g.getBBox(); if (!b || !b.width) return; const m = Math.max(b.width, b.height) * 0.12 + 3; const w = Math.max(b.width, b.height * 0.75) + 2 * m; const h = Math.max(b.height, b.width / 1.1) + 2 * m; svg.setAttribute('viewBox', [b.x + b.width / 2 - w / 2, b.y + b.height / 2 - h / 2, w, h].map((x) => x.toFixed(1)).join(' ')); } catch { /* ohne Layout (Test) egal */ } });
    root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { const t = b.dataset.tab; if (LADEN.includes(t)) { lsub = t; tab = 'laden'; } else tab = t; notice = ''; fxPick = false; render(); }));
    root.querySelectorAll('[data-lsub]').forEach((b) => b.addEventListener('click', () => { lsub = b.dataset.lsub; tryOn = null; render(); }));
    root.querySelector('[data-fxsw]')?.addEventListener('click', () => { if (typeof ctx.toggleFx === 'function') ctx.toggleFx(); render(); });
    root.querySelectorAll('[data-ladengo]').forEach((b) => b.addEventListener('click', () => { tab = 'laden'; lsub = b.dataset.ladengo; render(); }));
    root.querySelectorAll('[data-ladensel]').forEach((b) => b.addEventListener('click', () => { ladenSel = ladenSel === b.dataset.ladensel ? null : b.dataset.ladensel; render(); }));
    root.querySelectorAll('[data-fmode]').forEach((b) => b.addEventListener('click', () => { fmode = b.dataset.fmode; forge = fmode === 'merge' ? [] : null; render(); }));
    root.querySelectorAll('[data-salvsel]').forEach((b) => b.addEventListener('click', () => { dupePrev = false; salvSel = b.dataset.salvsel; markSeen(salvSel); render(); }));
    root.querySelectorAll('[data-ladder]').forEach((b) => b.addEventListener('click', () => { const k = Number(b.dataset.ladder); ladPrev = ladPrev === k ? null : k; render(); }));
    root.querySelectorAll('[data-salvage]').forEach((b) => b.addEventListener('click', () => doSalvage(b.dataset.salvage)));
    root.querySelector('[data-dupes]')?.addEventListener('click', () => { dupePrev = true; salvSel = null; render(); });
    root.querySelector('[data-dupesno]')?.addEventListener('click', () => { dupePrev = false; render(); });
    root.querySelector('[data-keepleg]')?.addEventListener('click', () => { keepLeg = !keepLeg; render(); });
    root.querySelector('[data-dupesgo]')?.addEventListener('click', doDupes);
    root.querySelectorAll('[data-recout]').forEach((b) => b.addEventListener('click', () => { recOut = b.dataset.recout; render(); })); // v2.21 Rezept wählen
    root.querySelectorAll('[data-mpick]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.mpick; forge = forge || []; recOut = null;
      if (BOX_ITEMS[id]?.slot !== 'ding' || (rarOf(id) === 'mythisch')) { /* v2.25: Kleidung sammeln (gleicher Platz + Seltenheit) bzw. Mythisch allein */ const f0 = forge[0]; const same = f0 && BOX_ITEMS[f0]?.slot === BOX_ITEMS[id]?.slot && rarOf(f0) === rarOf(id) && BOX_ITEMS[id]?.slot !== 'ding'; if (!same) forge = []; const nw = BOX_ITEMS[id]?.slot === 'ding' ? 1 : Math.max(1, wearNeed(id)); const picked = forge.filter((x) => x === id).length; if (forge.length < nw && picked < cntOf(id)) forge.push(id); else if (picked) forge.splice(forge.lastIndexOf(id), 1); markSeen(id); render(); return; }
      if (forge[0] && (BOX_ITEMS[forge[0]]?.slot !== 'ding' || rarOf(forge[0]) === 'mythisch')) forge = [];
      if (RECIPE_NEED[rarOf(id)] || recipesFor(id).length) { forge = forge[0] === id ? [] : [id, id]; markSeen(id); render(); return; } if (forge[0] && (RECIPE_NEED[rarOf(forge[0])] || recipesFor(forge[0]).length)) forge = []; const picked = forge.filter((x) => x === id).length; if (forge.length < 2 && picked < Math.min(2, cntOf(id))) forge.push(id); else if (picked) forge.splice(forge.lastIndexOf(id), 1); markSeen(id); render(); }));
    root.querySelectorAll('[data-toforge]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.toforge; tab = 'schmiede'; fsel = id; const r = rarOf(id); fmode = b.dataset.fm === 'merge' && cntOf(id) > 1 && NEXT_RAR[r] ? 'merge' : 'plus'; forge = fmode === 'merge' ? [id, id].slice(0, r === 'legendaer' ? 2 : 1) : null; render(); }));
    root.querySelector('[data-fxpick]')?.addEventListener('click', () => { fxPick = true; render(); });
    root.querySelectorAll('[data-fxset]').forEach((b) => b.addEventListener('click', () => doSetFx(infoId, Number(b.dataset.fxset))));
    root.querySelector('[data-book-toggle]')?.addEventListener('click', () => { bookOn = !bookOn; render(); });
    root.querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => buy(b.dataset.buy)));
    root.querySelectorAll('[data-usedesign]').forEach((b) => b.addEventListener('click', () => { if (typeof ctx.useDesign === 'function') ctx.useDesign(b.dataset.usedesign.replace(/^design-/, '')); notice = 'Spielfeld gewechselt ✓'; noticeKind = 'success'; render(); }));
    root.querySelectorAll('[data-free]').forEach(b => b.addEventListener('click', () => claim(b.dataset.free)));
    root.querySelectorAll('[data-select]').forEach(b => b.addEventListener('click', () => select(b.dataset.select)));
    root.querySelectorAll('[data-openbox]').forEach((b) => b.addEventListener('click', () => openBox('kuh')));
    root.querySelectorAll('[data-openwbox]').forEach((b) => b.addEventListener('click', () => openBox('waffe')));
    root.querySelectorAll('[data-openbox5]').forEach((b) => b.addEventListener('click', openBox5));
    // v2.3 Schmiede
    root.querySelectorAll('[data-fsel]').forEach((b) => b.addEventListener('click', () => { fsel = b.dataset.fsel; ladPrev = null; askNoLuck = null; markSeen(fsel); render(); }));
    root.querySelectorAll('[data-enhance]').forEach((b) => b.addEventListener('click', () => doEnhance(b.dataset.enhance)));
    root.querySelectorAll('[data-dupeup]').forEach((b) => b.addEventListener('click', async () => { if (busy || typeof ctx.upgradeDupe !== 'function') return; const id = b.dataset.dupeup; busy = true; render();
      try { const d = await ctx.upgradeDupe(id); plusMap[id] = Number(d.plus); const c = ctx.invCount || (ctx.invCount = {}); c[id] = Number(d.n); notice = '♻️ Eingeschmolzen – jetzt +' + d.plus + '!'; noticeKind = 'success'; sfx('ok'); }
      catch (e) { notice = e?.message || 'Hat nicht geklappt.'; noticeKind = 'error'; } finally { busy = false; render(); } }));
    root.querySelectorAll('[data-repair]').forEach((b) => b.addEventListener('click', async () => { if (busy || typeof ctx.repair !== 'function') return; const id = b.dataset.repair; busy = true; render();
      try { const d = await ctx.repair(id); balance = Number(d.balance); inventory.add(id); const c = ctx.invCount || (ctx.invCount = {}); c[id] = (c[id] || 0) + 1; fsel = id; notice = '🔧 ' + (itemInfo(id)?.name || 'Waffe') + ' ist repariert!'; noticeKind = 'success'; sfx('ok'); }
      catch (e) { notice = e?.message || 'Reparieren hat nicht geklappt.'; noticeKind = 'error'; } finally { busy = false; render(); } }));
    root.querySelectorAll('[data-noluckgo]').forEach((b) => b.addEventListener('click', () => doEnhance(b.dataset.noluckgo, true)));
    root.querySelectorAll('[data-noluckuse]').forEach((b) => b.addEventListener('click', () => { askNoLuck = null; useLuck = true; render(); }));
    root.querySelectorAll('[data-noluckno]').forEach((b) => b.addEventListener('click', () => { askNoLuck = null; render(); }));
    root.querySelectorAll('[data-useluck]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); useLuck = !useLuck; render(); }));
    root.querySelectorAll('[data-usebig]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); useBig = !useBig; render(); }));
    root.querySelectorAll('[data-buybig]').forEach((b) => b.addEventListener('click', async (e) => { e.stopPropagation(); if (busy || typeof ctx.buyLuckBig !== 'function') return; busy = true; render();
      try { const r = await ctx.buyLuckBig(); balance = Number(r.balance); luckBig = Number(r.luck_big); useBig = true; askNoLuck = null; notice = '⚗️ Großer Glückstrank gekauft!'; noticeKind = 'success'; }
      catch (e2) { notice = e2?.message || 'Kaufen hat nicht geklappt.'; noticeKind = 'error'; } finally { busy = false; render(); } }));
    root.querySelectorAll('[data-buyluck]').forEach((b) => b.addEventListener('click', async (e) => { e.stopPropagation(); if (busy) return; busy = true; render();
      try { const r = await ctx.buyLuck(); balance = Number(r.balance); luck = Number(r.luck); useLuck = true; askNoLuck = null; notice = '🧪 Glückstrank gekauft!'; noticeKind = 'success'; }
      catch (e2) { notice = e2?.message || 'Kaufen hat nicht geklappt.'; noticeKind = 'error'; } finally { busy = false; render(); } }));
    // v2.27 (Alp): nach dem Uppen direkt nochmal – mit schnellem Trank-Kauf, damit man nicht aus Versehen ohne Trank uppt
    root.querySelectorAll('[data-enhagain]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const id = b.dataset.enhagain; enhFx = null; fsel = id; doEnhance(id); }));
    root.querySelectorAll('[data-enhok]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); if (enhFx?.st === 'done') { enhFx = null; render(); } }));
    root.querySelectorAll('[data-kview]').forEach((b) => b.addEventListener('click', () => { kView = b.dataset.kview; render(); }));
    root.querySelectorAll('[data-avf]').forEach((b) => b.addEventListener('click', () => { avFilter = b.dataset.avf; render(); }));
    root.querySelector('[data-dubinfo]')?.addEventListener('click', (e) => { e.stopPropagation(); dubInfo = !dubInfo; render(); });
    if (dubInfo) root.querySelector('.shop-shell')?.addEventListener('click', (e) => { if (!e.target.closest('.dub-pop, [data-dubinfo]')) { dubInfo = false; render(); } }, { once: true });
    root.querySelector('.box-stage.shake')?.addEventListener('click', () => { boxSkipReq = true; if (boxSkip) boxSkip(); });
    root.querySelectorAll('.box-reveal').forEach((el) => el.addEventListener('click', (e) => { if (e.target.closest('button')) return; el.classList.add('skip'); box.skip = true; }));
    root.querySelectorAll('[data-try]').forEach((b) => b.addEventListener('click', () => { tryOn = b.dataset.try || null; render(); }));
    root.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => { slot = b.dataset.slot; bookOn = false; infoId = null; fxPick = false; giftPick = null; render(); }));
    root.querySelectorAll('[data-gift]').forEach((b) => b.addEventListener('click', () => { giftPick = b.dataset.gift || null; giftTo = null; render(); }));
    root.querySelectorAll('[data-giftto]').forEach((b) => b.addEventListener('click', () => { giftTo = b.dataset.giftto; render(); }));
    root.querySelectorAll('[data-giftok]').forEach((b) => b.addEventListener('click', async () => { if (busy || !giftPick) return; const id = giftPick; const toName = ((typeof ctx.friends === 'function' ? ctx.friends() : []) || []).find((f) => f.id === b.dataset.giftok)?.name || ''; busy = true; render();
      try { await ctx.giftItem(b.dataset.giftok, id); const c = ctx.invCount || (ctx.invCount = {}); c[id] = Math.max(1, (c[id] || 2) - 1); notice = '🎁 ' + (BOX_ITEMS[id]?.name || '') + ' verschenkt an ' + toName + '!'; noticeKind = 'success'; giftPick = null; giftTo = null; }
      catch (e) { notice = (e && e.message) || 'Verschenken hat nicht geklappt.'; noticeKind = 'error'; }
      busy = false; render(); }));
    root.querySelectorAll('[data-buyset]').forEach((b) => b.addEventListener('click', async () => { if (busy) return; const id = b.dataset.buyset; const set = BOX_SETS[id]; const pr = setPrice(id, inventory) || 0;
      if (balance < pr) { notice = 'Dafür brauchst du ' + pr + ' ' + DUB + '.'; noticeKind = 'error'; return render(); }
      busy = true; render();
      try { const r = await ctx.buySet(id); balance = r && r.balance != null ? r.balance : balance - pr; boxSetParts(id).forEach((p) => inventory.add(p)); notice = set.icon + ' ' + set.name + ' komplett gekauft!'; noticeKind = 'success'; }
      catch (e) { notice = (e && e.message) || 'Kaufen hat nicht geklappt.'; noticeKind = 'error'; }
      busy = false; render(); }));
    root.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', async () => { if (busy) return; busy = true; render();
      try { const r = await ctx.claimBook(Number(b.dataset.book)); if (r && r.dublonen) balance += r.dublonen; notice = '📖 Belohnung abgeholt: ' + (r && r.boxes ? r.boxes + ' Gratis-Truhen' : (r && r.dublonen) + ' ' + DUB) + '!'; noticeKind = 'success'; }
      catch (e) { notice = (e && e.message) || 'Abholen hat nicht geklappt.'; noticeKind = 'error'; }
      busy = false; render(); }));
    root.querySelectorAll('[data-part]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.bookitem) { const id = b.dataset.part; const it = BOX_ITEMS[id]; if (it && it.slot !== 'design') { infoId = id; draft = { ...draft, [it.slot]: id }; markSeen(id); } return render(); } /* v2.23 (Alp): Sammelbuch → Teil links an der Figur ansehen, man bleibt im Buch an derselben Stelle */ infoId = b.dataset.part || null; fxPick = false; markSeen(infoId); draft = { ...draft, [slot]: b.dataset.part || null }; if (!draft[slot]) delete draft[slot]; render(); }));
    root.querySelector('[data-saveoutfit]')?.addEventListener('click', saveOutfit);
    root.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => { const k = Number(b.dataset.preset); presetSel = k;
      if (!presets[k]) { presets[k] = { ...draft }; savePresets(); notice = 'Outfit ' + (k + 1) + ' gespeichert.'; noticeKind = 'success'; return render(); }
      const mine = partsOwned(); draft = Object.fromEntries(Object.entries(presets[k]).filter(([sl, id]) => id && (sl === 'ding' ? inventory.has(id) : mine.has(id)))); notice = ''; render(); }));
    root.querySelector('[data-savepreset]')?.addEventListener('click', () => { presets[presetSel] = { ...draft }; savePresets(); notice = 'Outfit ' + (presetSel + 1) + ' gespeichert.'; noticeKind = 'success'; render(); });
    root.querySelector('[data-ffok]')?.addEventListener('click', () => { forgeFx = null; render(); });
    root.querySelector('[data-ffwear]')?.addEventListener('click', () => { forgeFx = null; saveOutfit(); });
    if (notice) { clearTimeout(noticeT); noticeT = setTimeout(() => { notice = ''; root.querySelector('.shop-notice')?.remove(); }, 2800); } // Hinweis verschwindet von selbst
    root.querySelectorAll('[data-forge]').forEach((b) => b.addEventListener('click', () => { const v = b.dataset.forge; if (v === 'clear') forge = []; else if (v === 'go') return doForge(); render(); }));
    if (forged) { const f = root.querySelector('.wd-fig'); if (f) { f.classList.add('forged'); } forged = null; }
    root.querySelectorAll('[data-onlymine]').forEach((b) => b.addEventListener('click', () => { onlyMine = b.dataset.onlymine === '1'; render(); }));
    root.querySelectorAll('[data-wearset]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.wearset; const ps = BOX_SETS[id] ? boxSetParts(id) : ['kopf', 'brust', 'beine'].map((k) => k + ':' + id); draft = { ...draft, kopf: ps[0], brust: ps[1], beine: ps[2] }; infoId = null;
      const mine = partsOwned(); if (ps.every((p) => mine.has(p) || inventory.has(p)) && JSON.stringify(draft) !== JSON.stringify(outfit)) return saveOutfit(); notice = ps.every((p) => mine.has(p) || inventory.has(p)) ? '' : '👀 Anprobe – fehlende Teile gibt es ' + (BOX_SETS[id] ? 'in der Truhe' : 'mit dem Avatar im Shop'); noticeKind = 'info'; render(); }));
    root.querySelectorAll('[data-tryitem]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.tryitem; const it = BOX_ITEMS[id]; if (!it) return;
      if (it.slot === 'design') { tab = 'garderobe'; return render(); } tab = 'garderobe'; slot = it.slot; draft = { ...draft, [it.slot]: id }; infoId = id; render(); }));
    root.querySelector('[data-fullshop]')?.addEventListener('click', () => { only = null; tab = 'kiste'; render(); });
    root.querySelectorAll('[data-wear]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.wear; const sl = itemInfo(id).slot; draft = { ...outfit, [sl]: id }; slot = sl; box = { st: 'idle', res: null }; saveOutfit().then(() => { if (noticeKind !== 'success') return; notice = '✅ ' + (itemInfo(id)?.name || 'Teil') + ' angezogen – weiter geht’s!'; noticeKind = 'success'; render(); }); })); // v1.9.2 (Alp): im Hintergrund anziehen, im Shop bleiben
    root.querySelector('[data-customform]')?.addEventListener('submit', (e) => { e.preventDefault(); saveCustom(e.target.querySelector('input').value); });
  }

  async function buy(id) {
    if (busy || owned.has(id)) return;
    const item = [...AVATARS,...SHOP_SAYINGS,...SHOP_EMOTES,SHOP_CUSTOM,...SHOP_DESIGNS.filter((d) => d.price)].find(x => x.id === id);
    if (!item) return;
    if (balance < item.price) { notice='Dafür reichen deine Dublonen noch nicht.'; noticeKind='error'; render(); return; }
    busy=true; notice=''; render();
    try {
      const result = await ctx.buy(id);
      owned.add(id);
      balance = Number.isFinite(Number(result?.balance)) ? Number(result.balance) : balance-item.price;
      notice = 'Gekauft! 🎉'; noticeKind='success';
      const dz = SHOP_DESIGNS.find((d) => d.id === id); if (dz && typeof ctx.useDesign === 'function') { ctx.useDesign(dz.design); notice = 'Gekauft – „' + dz.name + '“ ist jetzt dein Spielfeld! 🎉'; } // v2.1.4
    } catch (e) { notice=e?.message || 'Der Kauf konnte nicht abgeschlossen werden.'; noticeKind='error'; }
    finally { busy=false; render(); }
  }

  async function openBox(kind = 'kuh') {
    if (busy || typeof ctx.openBox !== 'function') return;
    if (kind === 'waffe' && balance < WAFFE_BOX_PRICE) { notice = 'Dafür reichen deine Dublonen noch nicht.'; noticeKind = 'error'; render(); return; }
    if (kind !== 'waffe' && !boxFree() && balance < BOX_PRICE) { notice = 'Dafür reichen deine Dublonen noch nicht.'; noticeKind = 'error'; render(); return; }
    busy = true; notice = ''; boxSkipReq = false; box = { st: 'shake', res: null }; playFile('kiste'); render(); // v2.35.3 Truhe knarzt auf
    const t0 = Date.now();
    try {
      const r = await ctx.openBox(kind); if (r.luck != null) luck = Number(r.luck) || 0; if (r.luck_big != null) luckBig = Number(r.luck_big) || 0;
      await new Promise((ok) => { const t = setTimeout(ok, boxSkipReq ? 0 : Math.max(0, 1400 - (Date.now() - t0))); boxSkip = () => { clearTimeout(t); ok(); }; }); // v2.1: Antippen überspringt
      boxSkip = null;
      for (const p of r.parts || (r.item ? [r.item] : [])) inventory.add(p); balance = Number(r.balance); 
      if (kind !== 'waffe') boxState = { since_legend: r.rarity === 'legendaer' ? 0 : (boxState.since_legend || 0) + 1, since_epic: ['episch', 'legendaer'].includes(r.rarity) ? 0 : (boxState.since_epic || 0) + 1 };
      recent.unshift(...(r.parts || (r.item ? [r.item] : []))); box = { st: 'open', res: r, skip: boxSkipReq }; if (['legendaer', 'mythisch'].includes(r.rarity)) setTimeout(() => playFile('selten'), 900); // v2.37 seltener Fund
      if (typeof ctx.onBox === 'function') ctx.onBox(r);
    } catch (e) { box = { st: 'idle', res: null }; notice = e?.message || 'Die Truhe klemmt – nochmal versuchen.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }

  async function openBox5() {
    if (busy || typeof ctx.openBox !== 'function' || freeCount() < 5) return;
    busy = true; notice = ''; box = { st: 'shake', res: null }; render();
    const t0 = Date.now(); const list = [];
    try {
      for (let k = 0; k < 5; k++) { const r = await ctx.openBox(); list.push(r); if (r.luck != null) luck = Number(r.luck) || 0; if (r.luck_big != null) luckBig = Number(r.luck_big) || 0; for (const p of r.parts || (r.item ? [r.item] : [])) inventory.add(p); balance = Number(r.balance); 
        boxState = { since_legend: r.rarity === 'legendaer' ? 0 : (boxState.since_legend || 0) + 1, since_epic: ['episch', 'legendaer'].includes(r.rarity) ? 0 : (boxState.since_epic || 0) + 1 };
        recent.unshift(...(r.parts || (r.item ? [r.item] : []))); if (typeof ctx.onBox === 'function') ctx.onBox(r); }
      await new Promise((ok) => setTimeout(ok, Math.max(0, 1200 - (Date.now() - t0))));
    } catch (e) { notice = e?.message || 'Die Truhe klemmt – nochmal versuchen.'; noticeKind = 'error'; }
    finally { box = list.length ? { st: 'multi', list } : { st: 'idle', res: null }; busy = false; render(); }
  }

  async function saveOutfit() {
    if (busy || typeof ctx.setOutfit !== 'function') return;
    busy = true; notice = ''; render();
    try { outfit = { ...(await ctx.setOutfit(draft)) }; draft = { ...outfit }; notice = 'Angezogen! Alle sehen es am Tisch.'; noticeKind = 'success'; }
    catch (e) { notice = e?.message || 'Das hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }

  async function claim(id) {
    if (busy || owned.has(id) || freeLeft <= 0) return;
    busy=true; notice=''; render();
    try {
      const r = await ctx.claimFree(id);
      owned.add(id); freeLeft = Number.isFinite(Number(r?.freeLeft)) ? Number(r.freeLeft) : freeLeft-1;
      notice = 'Geschenkt! 🎁'; noticeKind='success';
    } catch (e) { notice=e?.message || 'Das hat nicht geklappt.'; noticeKind='error'; }
    finally { busy=false; render(); }
  }

  async function saveCustom(text) {
    if (busy || typeof ctx.saveCustom !== 'function') return;
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    if (!t) { notice = 'Bitte einen Spruch eingeben.'; noticeKind = 'error'; render(); return; }
    if (t.length > SHOP_CUSTOM.max) { notice = 'Höchstens ' + SHOP_CUSTOM.max + ' Zeichen.'; noticeKind = 'error'; render(); return; }
    busy = true; notice = ''; render();
    try { customText = (await ctx.saveCustom(t)) || t; notice = 'Gespeichert – im Spiel unter 💬.'; noticeKind = 'success'; }
    catch (e) { notice = e?.message || 'Das hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }

  async function select(id) {
    if (busy || !owned.has(id)) return;
    busy=true; notice=''; render();
    try {
      await ctx.setAvatar(id); activeAvatar=id;
      notice='Avatar ist jetzt aktiv.'; noticeKind='success';
    } catch (e) { notice=e?.message || 'Der Avatar konnte nicht ausgewählt werden.'; noticeKind='error'; }
    finally { busy=false; render(); }
  }

  render();
  return {
    refresh(next={}) {
      if (Number.isFinite(Number(next.balance))) balance=Number(next.balance);
      if (next.owned) { owned.clear(); next.owned.forEach(id=>owned.add(id)); }
      if ('activeAvatar' in next) activeAvatar=next.activeAvatar;
      render();
    },
    destroy() { root.replaceChildren(); }
  };
}
