import { SLOTS, RARITIES, BOX_ITEMS, BOX_PRICE, PITY_LEGEND, PITY_EPIC, itemInfo, ownedParts, fullOutfit, setOf, SET_FX, partName, BOX_SETS, setPrice, boxSetOf, boxSetProgress, boxSetParts, dingArt } from './outfits.js';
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
  // v2.3 Schmiede: Schmiedestaub, Glückstränke, Plus und Glut je Gegenstand
  let staub = Number(ctx.staub) || 0; let luck = Number(ctx.luck) || 0; let useLuck = false;
  const plusMap = { ...(ctx.plusMap || {}) }; const glutMap = { ...(ctx.glutMap || {}) };
  const PLUS_COST = [2, 3, 5, 8, 12, 20]; const PLUS_CH = [100, 90, 75, 55, 40, 25];
  let enhFx = null; // { st: 'smith' | 'done', id, res }
  const owned = new Set(ctx.owned || []);
  let activeAvatar = ctx.activeAvatar || null;
  let freeLeft = Math.max(0, Number(ctx.freeLeft) || 0); // v0.58: zwei Sprüche gratis
  let customText = ctx.customText || ''; // v0.63
  let busy = false;
  let notice = '';
  let noticeKind = 'info';

  let tab = ctx.tab || (ctx.only ? 'kiste' : 'start'); let fsel = null; // v2.3.4: Start-Seite mit Kacheln, eigene Schmiede
  let only = ctx.only || null; // v0.94: 'garderobe' = nur Anziehen (Figur antippen auf Startseite/Profil)
  // v0.94 Outfit-Speicher (3 Plätze, auf diesem Gerät)
  const PKEY = 'kh_outfits_' + ((ctx.me && ctx.me.id) || 'gast');
  let presets = Array.isArray(ctx.presets) && ctx.presets.some(Boolean) ? ctx.presets.slice(0, 3) : (() => { try { const v = JSON.parse(localStorage.getItem(PKEY) || '[]'); return Array.isArray(v) ? v.slice(0, 3) : []; } catch { return []; } })();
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
  // v2.3 Verstärken: Kosten, Chance (+Glut, +Trank), Risiko – direkt im Info-Kasten des Teils
  const enhHtml = (id, has) => {
    if (!has || !BOX_ITEMS[id] || typeof ctx.enhance !== 'function') return '';
    const p = plusMap[id] || 0; if (p >= 6) return '<div class="enh max"><b class="plus-badge pl-6">+6</b> 🌈 Maximum erreicht – Schmiedemeister!</div>';
    const g = glutMap[id] || 0; const cost = PLUS_COST[p]; const ch = Math.min(100, PLUS_CH[p] + g * 5 + (useLuck ? 20 : 0));
    const risk = useLuck ? '🧪 Geschützt – beim Fehlschlag passiert nichts' : p >= 5 ? '💥 Fehlschlag: zerbricht auf +0' : p >= 3 ? '⬇ Fehlschlag: eine Stufe zurück' : p >= 1 ? 'Fehlschlag: bleibt auf +' + p : 'Kein Risiko';
    return '<div class="enh"><div class="enh-top">' + (p ? '<b class="plus-badge pl-' + p + '">+' + p + '</b>' : '<b class="plus-badge">+0</b>') + '<span>→</span><b class="plus-badge pl-' + (p + 1) + '">+' + (p + 1) + '</b><strong class="enh-ch">' + ch + ' %</strong>' + (g ? '<small class="enh-glut">🔥 Glut +' + g * 5 + ' %</small>' : '') + '</div>' +
      '<small class="enh-risk' + (p >= 5 && !useLuck ? ' bad' : '') + '">' + risk + '</small>' +
      '<div class="enh-row"><button class="enh-luck' + (useLuck ? ' on' : '') + '" data-useluck ' + (!luck && !useLuck ? 'disabled' : '') + ' title="Glückstrank: +20 % und kein Risiko">🧪 ' + (useLuck ? 'Trank an' : 'Trank (' + luck + ')') + '</button>' +
      '<button class="enh-buy" data-buyluck ' + (balance < 50 || busy ? 'disabled' : '') + '>+🧪 50 ' + DUB + '</button>' +
      '<button class="enh-go" data-enhance="' + esc(id) + '" ' + (staub < cost || busy || (useLuck && !luck) ? 'disabled' : '') + '>⚒️ Verstärken · ' + cost + ' ✨</button></div></div>';
  };
  const ENH_TXT = { ok: ['✨ Geschafft!', 'ok'], safe: ['🧪 Daneben – der Glückstrank hat es geschützt', 'safe'], fail: ['😬 Daneben – Stufe bleibt', 'fail'], down: ['⬇ Daneben – eine Stufe zurück', 'down'], break: ['💥 ZERBROCHEN! Zurück auf +0', 'break'] };
  const enhFxHtml = () => {
    if (!enhFx) return '';
    if (enhFx.st === 'smith') return '<div class="forge-fx" data-enhskip><div class="ff-stage"><span class="ff-in a solo">' + itemThumb(enhFx.id) + '</span>' +
      '<span class="ff-anvil"></span><span class="ff-hammer">🔨</span><span class="ff-sparks">' + Array.from({ length: 12 }, (_, k) => '<i style="--a:' + (k * 30) + 'deg;--d:' + (k % 3) * 90 + 'ms"></i>').join('') + '</span>' +
      '<b class="ff-txt">Wird verstärkt … ' + enhFx.ch + ' %</b></div></div>';
    const r = enhFx.res; const [t, cls] = ENH_TXT[r.result] || ENH_TXT.fail; const info = itemInfo(enhFx.id);
    return '<div class="forge-fx" data-enhok><div class="enh-res ' + cls + '"><div class="er-item plus-glow pl-' + (r.plus || 0) + '">' + itemThumb(enhFx.id, true) + (r.result === 'break' ? '<i class="er-crack" aria-hidden="true"></i>' : '') + '</div>' +
      '<b class="er-title">' + t + '</b><span class="er-name">' + esc(info ? info.name : enhFx.id) + ' <b class="plus-badge pl-' + (r.plus || 0) + '">+' + (r.plus || 0) + '</b></span>' +
      (r.result !== 'ok' && r.glut ? '<small>🔥 Schmiedeglut: nächster Versuch +' + r.glut * 5 + ' %</small>' : '') + '<button class="shop-action shop-select" data-enhok>Weiter</button></div></div>';
  };
  async function doEnhance(id) {
    if (busy || typeof ctx.enhance !== 'function') return;
    const p = plusMap[id] || 0; const ch = Math.min(100, PLUS_CH[p] + (glutMap[id] || 0) * 5 + (useLuck ? 20 : 0));
    busy = true; notice = ''; enhFx = { st: 'smith', id, ch }; render(); const t0 = Date.now();
    try { const res = await ctx.enhance(id, useLuck); staub = Number(res.staub) || 0; luck = Number(res.luck) || 0;
      if (res.plus) plusMap[id] = res.plus; else delete plusMap[id]; if (res.glut) glutMap[id] = res.glut; else delete glutMap[id]; if (!luck) useLuck = false;
      await new Promise((ok) => setTimeout(ok, Math.max(0, 1800 - (Date.now() - t0)))); enhFx = { st: 'done', id, res }; }
    catch (e) { enhFx = null; notice = e?.message || 'Verstärken hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }
  // v1.7 Doppeltes verschenken: ab 2 Stück an einen Mitspieler
  let giftPick = null;
  const giftHtml = (id, n) => { if (n < 2 || typeof ctx.giftItem !== 'function' || !BOX_ITEMS[id]) return '';
    if (giftPick !== id) return '<button class="wd-gift" data-gift="' + esc(id) + '" title="Doppeltes verschenken" aria-label="Doppeltes verschenken">🎁</button>';
    const ps = (typeof ctx.friends === 'function' ? ctx.friends() : []) || [];
    return '<div class="wd-giftto"><small>🎁 Doppeltes verschenken – an wen?</small>' + (ps.length ? ps.map((f) => '<button data-giftto="' + esc(f.id) + '">' + esc(f.name) + '</button>').join('') : '<small>Noch keine Mitspieler gefunden.</small>') + '<button class="x" data-gift="">✕</button></div>'; };
  const savePresets = () => { try { localStorage.setItem(PKEY, JSON.stringify(presets)); } catch { /* privat/gesperrt: nur für diese Sitzung */ } if (typeof ctx.savePresets === 'function') ctx.savePresets([0, 1, 2].map((k) => presets[k] || null)); };
  // v0.91 Kuh-Kiste + Garderobe
  let inventory = new Set(ctx.inventory || []);
  let outfit = { ...(ctx.outfit || {}) };
  let draft = { ...outfit };
  let slot = ctx.slot || 'sets'; // v0.98: Garderobe startet bei den Sets
  let kView = 'box'; // v2.1.2: Kiste-Reiter zeigt die Kiste oder das Sammelbuch
  if (slot === 'book') { slot = 'sets'; tab = 'kiste'; kView = 'book'; }
  let avFilter = 'alle'; // v2.1.2 Avatare: alle | offen | meine
  let dubInfo = false; // v2.1.2: Dublonen-Zähler antippen → wie verdiene ich Dublonen?
  let lastView = '';
  let onlyMine = true;
  let forge = null; // v1.0 Schmiede: null = aus, sonst [ausgewählte Gegenstände]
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
  const previewFor = (o) => shopAvatarFull(activeAvatar || (String(o.kopf || '').split(':')[1]) || 'noergler', 'wardrobe-fig', Object.keys(plusMap).length ? { ...o, plus: plusMap } : o);
  const THUMB_MODELS = ['noergler', 'opa-ratte', 'spar-schwein', 'boersen-gauner', 'disco-kuh', 'raketen-esel', 'piraten-papagei', 'mr-passt-schon', 'mama-sports', 'nacht-gohan', 'turn-linda', 'quengel-nila', 'klimmzug-mina', 'mogli-schielt'];
  const itemThumb = (id, full) => {
    const it = itemInfo(id);
    if (it && it.slot === 'design') return '<span class="it-design" data-design="' + esc(id) + '">🎨</span>';
    if (it && it.slot === 'ding' && !full) return '<span class="shop-avatar-full thumb-fig slot-ding"><svg class="shop-avatar-art" viewBox="62 16 68 146" aria-hidden="true"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient></defs><g class="sa-ding">' + dingArt(id) + '</g></svg></span>'; // v0.93: Gegenstand allein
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
  const boxBtn = (cls, again) => { const f = boxFree(); const lbl = f === 'daily' ? '🎁 Tägliche Gratis-Kiste' : f ? '🎁 Gratis-Kiste öffnen (' + f + ')' : (again ? 'Nochmal · ' : '📦 Kuh-Kiste öffnen · ') + BOX_PRICE + ' ' + DUB;
    return '<button class="shop-action shop-buy ' + cls + (f ? ' free' : '') + '" data-openbox ' + ((!f && balance < BOX_PRICE) || busy ? 'disabled' : '') + '>' + lbl + '</button>' + (freeCount() >= 5 ? '<button class="shop-action shop-buy free five" data-openbox5 ' + (busy ? 'disabled' : '') + '>🎁 5× öffnen</button>' : ''); };
  // v2.2.1 (Alp): 5 Gratis-Kisten auf einmal
  const freeCount = () => { const b = typeof ctx.boxStatus === 'function' ? ctx.boxStatus() : { daily: false, free: 0 }; return (b.daily ? 1 : 0) + (b.free || 0); };
  const RANK = { gewoehnlich: 0, selten: 1, episch: 2, legendaer: 3, mythisch: 4 };
  const multiHtml = (list) => { const best = Math.max(...list.map((r) => RANK[r.rarity] || 0));
    return '<div class="box-multi"><h3>🎁 ' + list.length + ' Kisten geöffnet!</h3><div class="bm-grid">' + list.map((r, k) => { const info = itemInfo(r.item);
      return '<div class="bm-card r-' + r.rarity + ((RANK[r.rarity] || 0) === best && best > 0 ? ' best' : '') + '" style="--rc:' + RARITIES[r.rarity].color + ';--rg:' + RARITIES[r.rarity].glow + ';--d:' + (k * 260) + 'ms">' + rarTag(r.set ? 'legendaer' : r.rarity) +
        '<b>' + (r.set ? BOX_SETS[r.set].icon + ' ' + esc(BOX_SETS[r.set].name) + '-Set' : esc(info ? info.name : r.item)) + '</b><small>' + (r.set ? '🎰 Jackpot!' : r.dupe ? 'Doppelt · ' + (r.staub ? '+' + r.staub + ' ✨' : '+' + r.refund + ' ' + DUB) : '✨ Neu') + '</small></div>'; }).join('') +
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
        : '<span class="shop-action dz-kiste">📦 Nur aus der Kuh-Kiste</span>') + '</div>'; };
  const itemThumbAnimal = () => '<svg viewBox="0 0 20 28"><rect width="20" height="28" rx="3" fill="#FBF6EA"/><text x="10" y="19" text-anchor="middle" font-size="13">🐄</text></svg>';
  const designsTab = () => { const buy = SHOP_DESIGNS.filter((d) => d.price), box = SHOP_DESIGNS.filter((d) => !d.price);
    return '<div class="dz-wrap"><h3 class="shop-row-h">🎨 Neue Spielfelder <small>' + buy.filter(hasDesign).length + '/' + buy.length + '</small></h3><div class="dz-grid">' + buy.map(designCard).join('') + '</div>' +
      '<h3 class="shop-row-h">📦 Aus der Kuh-Kiste <small>' + box.filter(hasDesign).length + '/' + box.length + '</small></h3><div class="dz-grid">' + box.map(designCard).join('') + '</div>' +
      '<p class="shop-hint">Designs gelten nur auf deinem Gerät – jeder sieht sein eigenes Spielfeld. Wechseln jederzeit unter ☰ → Aussehen.</p></div>'; };
  const kisteTab = () => {
    if (kView === 'book') return '<div class="kiste-bookview"><button class="kb-back" data-kview="box">← Zur Kiste</button>' + bookHtml() + '</div>';
    const r = box.res; const info = r ? itemInfo(r.item) : null;
    const left = Math.max(1, PITY_LEGEND - (boxState.since_legend || 0));
    const stage = box.st === 'multi' ? multiHtml(box.list) : box.st === 'open' && r
      ? '<div class="box-reveal r-' + r.rarity + (box.skip ? ' skip' : '') + '" style="--rc:' + RARITIES[r.rarity].color + ';--rg:' + RARITIES[r.rarity].glow + '">' +
          '<div class="br-rays" aria-hidden="true"></div><i class="br-flash" aria-hidden="true"></i>' + (r.rarity === 'episch' || r.rarity === 'legendaer' ? '<span class="br-confetti" aria-hidden="true">' + Array.from({ length: r.rarity === 'legendaer' ? 26 : 14 }, (_, k) => '<i style="--x:' + ((k * 37) % 100) + '%;--d:' + ((k * 53) % 700) + 'ms;--h:' + ((k * 67) % 360) + '"></i>').join('') + '</span>' : '') + '<div class="br-item">' + (r.set ? shopAvatarFull(activeAvatar || 'noergler', 'reveal-fig', { ...outfit, kopf: r.parts[0], brust: r.parts[1], beine: r.parts[2] }) : itemThumb(r.item, true)) + '</div>' +
          (r.set ? '<div class="br-text">' + rarTag('legendaer') + '<span class="br-jackpot">🎰 SET-JACKPOT!</span><b>' + BOX_SETS[r.set].icon + ' Ganzes ' + esc(BOX_SETS[r.set].name) + '-Set</b><small>Alle 3 Teile auf einmal · ✨ ' + esc(SET_FX[r.set].name) + '</small>' :
          '<div class="br-text">' + rarTag(r.rarity) + '<b>' + esc(info ? info.name : r.item) + '</b>' + setLine(r.item)) +
          (r.set ? '' : r.dupe ? '<small>Doppelt – ' + (r.staub ? '+' + r.staub + ' ✨ Schmiedestaub' : '+' + r.refund + ' ' + DUB + ' zurück') + '</small>' : '<small>✨ Neu in deiner Sammlung!</small>') + '</div>' +
          '<div class="br-actions">' + (r.set ? '<button class="shop-action shop-select" data-wearset="' + esc(r.set) + '">Ganzes Set anziehen</button>' : !r.dupe && info && info.slot !== 'design' ? '<button class="shop-action shop-select" data-wear="' + esc(r.item) + '">Gleich anziehen</button>' : '') +
          (info && info.slot === 'design' ? '<button class="shop-action shop-select" data-usedesign="' + esc(r.item) + '">Spielfeld benutzen</button>' : '') +
          boxBtn('', true) + '</div></div>'
      : '<div class="box-stage ' + (box.st === 'shake' ? 'shake' : '') + '"><div class="kuhkiste" aria-hidden="true"><i class="kk-lid"></i><i class="kk-body"></i><i class="kk-spots"></i><i class="kk-lock">?</i></div>' +
          boxBtn('big', false) + (boxFree() === 'daily' ? '<p class="kk-daily">Jeden Tag eine Kiste umsonst!</p>' : '') + '</div>';
    const odds = Object.entries(RARITIES).filter(([, v]) => v.chance > 0).map(([k, v]) => '<li class="r-' + k + '"><i style="background:' + v.color + '"></i>' + v.name + '<b>' + v.chance + ' %</b></li>').join('');
    const pool = Object.entries(BOX_ITEMS).filter(([, it]) => it.slot !== 'design' || true);
    const got = pool.filter(([id]) => inventory.has(id)).length;
    return '<div class="kiste-wrap"><div class="kiste-main">' + stage + '</div>' +
      '<aside class="kiste-side"><h3>Was drin sein kann</h3><ul class="odds">' + odds + '</ul>' +
      '<p class="pity">🧪 Spätestens in <b>' + left + '</b> Kiste' + (left === 1 ? '' : 'n') + ' garantiert <span class="r-legendaer">Legendär</span>, jede ' + PITY_EPIC + '. mindestens <span class="r-episch">Episch</span>.</p>' +
      '<p class="pity">Doppelte geben Dublonen zurück.</p>' + bookBtn() +
      '</aside></div>';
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
        '<span class="sr-txt"><b>' + esc(x.name) + (x.kind === 'kiste' && BOX_SETS[x.id]?.neu ? ' <em class="sr-new">NEU</em>' : '') + '</b><small><span class="sr-dots">' + x.parts.map((p) => '<i class="' + (x.have.includes(p) ? 'ok' : '') + '"></i>').join('') + '</span>' + (full ? 'Komplett · ✨ ' + esc(SET_FX[x.id].name) : x.have.length + ' von 3 · ' + (x.kind === 'avatar' ? '🛒 Shop' : '📦 Kiste')) + '</small></span>' +
        '<span class="sr-acts">' + (full ? '<button class="sr-btn fxb' + (draft.fx === x.id ? ' on' : '') + '" data-setfx="' + esc(x.id) + '" title="Nur den Hintergrund-Effekt – zu jedem Outfit tragen">' + (draft.fx === x.id ? '✨ Effekt an' : '✨ Nur Effekt') + '</button>' : '') +
        (!full && x.kind === 'kiste' && setPrice(x.id, inventory) ? '<button class="sr-btn buy" data-buyset="' + esc(x.id) + '" ' + (busy ? 'disabled' : '') + ' title="Nur die fehlenden Teile sofort kaufen">🛒 ' + setPrice(x.id, inventory) + ' ' + DUB + '</button>' : '') + // v2.1.1: jedes Set kaufbar, man zahlt nur, was fehlt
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
    if (busy || !forge || forge.length !== 2 || typeof ctx.combine !== 'function') return;
    busy = true; notice = ''; render();
    const picks = forge.slice(); forgeFx = { st: 'smith', picks, res: null }; render(); const t0 = Date.now();
    try { const res = await ctx.combine(forge[0], forge[1]); await new Promise((ok) => setTimeout(ok, Math.max(0, 1700 - (Date.now() - t0)))); forgeFx = { st: 'reveal', picks, res }; inventory.add(res.item); for (const x of forge) if (!(ctx.invCount || {})[x]) inventory.delete(x);
      if (outfit.ding && !inventory.has(outfit.ding)) { outfit = { ...outfit }; delete outfit.ding; }
      draft = { ...draft, ding: res.item }; infoId = res.item; forged = res.item; forge = null;
    } catch (e) { forgeFx = null; notice = e?.message || 'Schmieden hat nicht geklappt.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }
  // v1.0.1 Schmiede-Show: zwei Teile fliegen auf den Amboss, Hammer schlägt 3×, Funken – dann das Ergebnis groß
  const forgeFxHtml = () => {
    if (!forgeFx) return '';
    if (forgeFx.st === 'smith') return '<div class="forge-fx"><div class="ff-stage">' +
      '<span class="ff-in a">' + itemThumb(forgeFx.picks[0]) + '</span><span class="ff-in b">' + itemThumb(forgeFx.picks[1]) + '</span>' +
      '<span class="ff-anvil"></span><span class="ff-hammer">🔨</span><span class="ff-sparks">' + Array.from({ length: 12 }, (_, k) => '<i style="--a:' + (k * 30) + 'deg;--d:' + (k % 3) * 90 + 'ms"></i>').join('') + '</span>' +
      '<b class="ff-txt">Wird geschmiedet …</b></div></div>';
    const r0 = forgeFx.res; const info = itemInfo(r0.item);
    return '<div class="forge-fx"><div class="box-reveal r-' + r0.rarity + '" style="--rc:' + RARITIES[r0.rarity].color + ';--rg:' + RARITIES[r0.rarity].glow + '">' +
      '<div class="br-rays" aria-hidden="true"></div><i class="br-flash" aria-hidden="true"></i>' + (r0.rarity === 'episch' || r0.rarity === 'legendaer' ? '<span class="br-confetti" aria-hidden="true">' + Array.from({ length: 20 }, (_, k) => '<i style="--x:' + ((k * 37) % 100) + '%;--d:' + ((k * 53) % 700) + 'ms;--h:' + ((k * 67) % 360) + '"></i>').join('') + '</span>' : '') +
      '<div class="br-item">' + itemThumb(r0.item, true) + '</div>' +
      '<div class="br-text">' + rarTag(r0.rarity) + '<b>' + esc(info ? info.name : r0.item) + '</b><span class="br-new">⚒️ Frisch geschmiedet' + (r0.dupe ? ' · hattest du schon' : ' · neu in deiner Sammlung!') + '</span></div>' +
      '<div class="br-actions"><button class="shop-action shop-select" data-ffwear>Gleich anziehen</button><button class="shop-action" data-ffok>Weiter</button></div></div></div>';
  };
  const tryLocked = () => Object.values(draft).some((id) => id && BOX_ITEMS[id] && !inventory.has(id));
  const presetsHtml = () => '<div class="wd-presets" role="group" aria-label="Gespeicherte Outfits"><span>Outfits</span>' +
    [0, 1, 2].map((k) => '<button class="' + (presetSel === k ? 'sel ' : '') + (presets[k] ? 'has' : '') + '" data-preset="' + k + '" title="' + (presets[k] ? 'Outfit ' + (k + 1) + ' anprobieren' : 'Aktuelles Outfit hier speichern') + '">' + (k + 1) + '</button></span>').join('') +
    '<button class="sv" data-savepreset title="Aktuelles Outfit auf Platz ' + (presetSel + 1) + ' speichern">💾</button></div>';
  const garderobeTab = () => {
    const mine = partsOwned();
    const set = setOf(fullOutfit(activeAvatar, draft));
    const fo = fullOutfit(activeAvatar, draft);
    const missing = (() => { const a = String(fo.kopf || '').split(':')[1]; if (!SET_FX[a] || BOX_SETS[a] || infoId) return ''; const need = ['brust', 'beine'].filter((k) => fo[k] !== k + ':' + a); return need.length ? 'Für den Set-Effekt „' + SET_FX[a].name + '“ fehlt noch: ' + need.map((k) => SLOTS.find((x) => x.id === k).name).join(' + ') + ' von ' + esc(avName(a)) : ''; })();
    const list = [...mine].filter((id) => String(id).startsWith(slot + ':'));
    const locked = onlyMine ? [] : Object.entries(BOX_ITEMS).filter(([id, it]) => it.slot === slot && !inventory.has(id)).map(([id]) => id);
    const nLocked = Object.entries(BOX_ITEMS).filter(([id, it]) => it.slot === slot && !inventory.has(id)).length;
    const cur = fo[slot];
    const cell = (id, lock) => '<button class="wd-cell r-' + rarOf(id) + (cur === id ? ' on' : '') + (lock ? ' locked' : '') + '" ' + 'data-part="' + esc(id) + '"' + (lock ? ' data-lock="1"' : '') + ' title="' + esc(partName(id, avName)) + '">' + itemThumb(id) + (!lock && plusMap[id] ? '<b class="plus-badge pl-' + plusMap[id] + '">+' + plusMap[id] + '</b>' : '') + '<small>' + esc(itemInfo(id) ? itemInfo(id).name : avName(String(id).split(':')[1])) + '</small>' + (!lock && slot === 'ding' && cntOf(id) > 1 ? '<i class="cntbadge">×' + cntOf(id) + '</i>' : '') + (forge && forge.includes(id) ? '<i class="forgepick">' + forge.filter((x) => x === id).length + '</i>' : '') + (boxSetOf(id) ? '<i class="setbadge" title="' + esc(BOX_SETS[boxSetOf(id)].name) + '-Set">' + BOX_SETS[boxSetOf(id)].icon + '</i>' : '') + (lock ? '<em class="lk">' + (itemInfo(id) && itemInfo(id).month ? '📦 ' + MONTHS[itemInfo(id).month - 1] : '📦') + '</em>' : '') + '</button>';
    return '<div class="wd-wrap"><div class="wd-left"><div class="wd-fig">' + previewFor(draft) + '</div>' +
      (draft.fx && SET_FX[draft.fx] ? '<p class="wd-set">✨ Effekt gewählt: <b>' + esc(SET_FX[draft.fx].name) + '</b></p>' : '') + (set && !draft.fx ? '<p class="wd-set">✨ ' + (tryLocked() ? 'Anprobe' : 'Set komplett') + ': <b>' + esc(SET_FX[set].name) + '</b></p>' : missing ? '<p class="wd-miss">' + missing + '</p>' : '') +
      (tryLocked() ? '<button class="shop-action shop-select" disabled>🔒 Nur Anprobe – erst ziehen</button>' : (JSON.stringify(draft) === JSON.stringify(outfit) ? '<span class="shop-action wd-wearing">✓ Trägst du</span>' : '<button class="shop-action shop-select" data-saveoutfit ' + (busy ? 'disabled' : '') + '>Anziehen</button>')) + infoHtml(infoId) + presetsHtml() + '</div>' +
      '<div class="wd-right"><nav class="wd-slots">' + [{ id: 'sets', name: 'Sets', icon: '✨' }, ...SLOTS].map((x) => '<button class="' + (slot === x.id ? 'on' : '') + '" data-slot="' + x.id + '">' + x.icon + ' ' + x.name + '</button>').join('') + '</nav>' +
      (slot === 'sets' ? setsListHtml(mine) :
      (slot === 'ding' && forge ? forgeBar() : '') +
      (slot === 'ding' && forge ? '' : '<div class="wd-filter"><button class="' + (onlyMine ? 'on' : '') + '" data-onlymine="1">Nur meine</button><button class="' + (!onlyMine ? 'on' : '') + '" data-onlymine="0">Alle' + (nLocked ? ' (+' + nLocked + ' 🔒)' : '') + '</button>' + (slot === 'ding' && !forge ? '<button class="wd-forge" data-forge="on">⚒️ Schmieden</button>' : '') + '</div>') + // v2.0: beim Schmieden ohne Filterzeile – mehr Platz für die Auswahl

      '<div class="wd-grid' + (forge ? ' forging' : '') + '">' + (!forge && (slot === 'ding' || draft[slot]) ? '<button class="wd-cell none' + (!draft[slot] ? ' on' : '') + '" data-part="">' + (slot === 'ding' ? '✋ Nichts' : '↺ Vom Avatar') + '</button>' : '') +
      list.map((id) => cell(id, false)).join('') + locked.map((id) => cell(id, true)).join('') + '</div>' +
      (infoId && !forge ? enhHtml(infoId, inventory.has(infoId)) : '') + // v2.3 Verstärken: rechts unter den Teilen (mehr Platz)
      '') + '</div></div>';
  };
  // v1.7 Sammelbuch: alle Kisten-Gegenstände, fehlende als Schatten, Belohnungen bei 25/50/75/100 %
  const BOOK = [[25, '3 📦 Gratis-Kisten'], [50, '250 ' + DUB], [75, '10 📦 Gratis-Kisten'], [100, '1000 ' + DUB]];
  const bookHtml = () => { const all = Object.keys(BOX_ITEMS).filter((id) => !BOX_ITEMS[id].forge); /* v1.7.1 wie der Server: Mythisches (nur Schmiede) zählt nicht, ist Bonus */ const have = all.filter((id) => inventory.has(id)).length; const pct = Math.floor(have * 100 / all.length);
    const got = new Set(typeof ctx.bookClaimed === 'function' ? ctx.bookClaimed() : []);
    const lv = BOOK.map(([l, t]) => '<div class="bk-lv' + (got.has(l) ? ' done' : pct >= l ? ' ready' : '') + '"><b>' + l + ' %</b><span>' + t + '</span>' + (got.has(l) ? '<i>✓</i>' : pct >= l ? '<button data-book="' + l + '" ' + (busy ? 'disabled' : '') + '>Abholen</button>' : '<i>🔒</i>') + '</div>').join('');
    const grp = ['mythisch', 'legendaer', 'episch', 'selten', 'gewoehnlich'].map((r) => { const ids = Object.keys(BOX_ITEMS).filter((id) => BOX_ITEMS[id].rarity === r); const h = ids.filter((id) => inventory.has(id)).length;
      return '<h4 class="bk-h r-' + r + '">' + esc(RNAME[r] || r) + ' <small>' + h + '/' + ids.length + (r === 'mythisch' ? ' · Bonus, nur aus der Schmiede' : '') + '</small></h4><div class="wd-grid bk-grid">' + ids.map((id) => '<button class="wd-cell r-' + r + (inventory.has(id) ? '' : ' locked') + '" data-part="' + esc(id) + '" data-bookitem="1">' + itemThumb(id) + '<small>' + esc(BOX_ITEMS[id].name) + '</small></button>').join('') + '</div>'; }).join('');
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

  // v2.3.4 (Alp): Start-Seite mit großen Kacheln + eigene Schmiede-Ansicht
  const startTab = () => {
    const nAv = AVATARS.filter((x) => owned.has(x.id)).length;
    const forgeable = [...inventory].filter((id) => BOX_ITEMS[id] && BOX_ITEMS[id].slot !== 'design').length;
    const tile = (t, ico, name, sub, cls) => '<button class="hub-tile ' + cls + '" data-tab="' + t + '"><span class="hub-ico">' + ico + '</span><b>' + name + '</b><small>' + sub + '</small></button>';
    return '<div class="hub"><div class="hub-fig">' + previewFor(outfit) + '<span class="hub-you">Du</span></div><div class="hub-tiles">' +
      tile('kiste', '📦', 'Kuh-Kiste', 'Neue Teile ziehen', 't-kiste') +
      tile('garderobe', '👕', 'Anziehen', 'Kopf, Brust, Beine, Waffe', 't-schrank') +
      tile('schmiede', '⚒️', 'Schmiede', forgeable ? 'Waffen & Teile verstärken · ✨ ' + staub : 'Erst Teile aus Kisten holen', 't-schmiede') +
      tile('avatare', '🐮', 'Avatare', nAv + ' von ' + AVATARS.length, 't-avatare') +
      tile('sprueche', '💬', 'Sprüche & Emotes', 'Sag es mit Stil', 't-sprueche') +
      tile('designs', '🎨', 'Designs', 'Spielfeld & Hintergrund', 't-designs') + '</div></div>';
  };
  const RAR_ORD = { mythisch: 5, legendaer: 4, episch: 3, selten: 2, gewoehnlich: 1 };
  const forgeTab = () => {
    const ids = [...inventory].filter((id) => BOX_ITEMS[id] && BOX_ITEMS[id].slot !== 'design' && typeof ctx.enhance === 'function')
      .sort((a, b) => (plusMap[b] || 0) - (plusMap[a] || 0) || (RAR_ORD[rarOf(b)] || 0) - (RAR_ORD[rarOf(a)] || 0));
    if (!ids.length) return '<p class="shop-hint">Du hast noch keine Teile zum Verstärken. Hol dir welche aus der 📦 Kuh-Kiste!</p>';
    if (!fsel || !ids.includes(fsel)) fsel = ids.find((id) => BOX_ITEMS[id].slot === 'ding') || ids[0];
    const p = plusMap[fsel] || 0; const it = itemInfo(fsel);
    const ladder = [0, 1, 2, 3, 4, 5, 6].map((k) => '<i class="lad ' + (k < p ? 'done' : k === p ? 'cur' : '') + ' pl-' + k + '">+' + k + '</i>').join('<s></s>');
    const cards = ids.map((id) => '<button class="fg-card r-' + rarOf(id) + (id === fsel ? ' on' : '') + '" data-fsel="' + esc(id) + '" title="' + esc(partName(id, avName)) + '">' + itemThumb(id) + (plusMap[id] ? '<b class="plus-badge pl-' + plusMap[id] + '">+' + plusMap[id] + '</b>' : '') + '<small>' + esc(itemInfo(id) ? itemInfo(id).name : id) + '</small></button>').join('');
    return '<div class="forge"><div class="forge-main"><div class="forge-stage r-' + rarOf(fsel) + '"><div class="forge-item' + (p ? ' plus-glow pl-' + p : '') + '">' + itemThumb(fsel) + '</div><h2>' + esc(it ? it.name : fsel) + '</h2><span class="forge-rar">' + (it ? RNAME[it.rarity] || '' : '') + '</span></div>' +
      '<div class="forge-panel"><div class="forge-ladder">' + ladder + '</div>' + enhHtml(fsel, true) + '</div></div>' +
      '<h3 class="forge-h">Dein Besitz – antippen zum Verstärken</h3><div class="forge-grid">' + cards + '</div></div>';
  };

  function render() {
    const nAv = AVATARS.filter((x) => owned.has(x.id)).length, nSp = SHOP_SAYINGS.filter((x) => owned.has(x.id)).length + (owned.has(SHOP_CUSTOM.id) ? 1 : 0);
    const viewKey = tab + '|' + slot + '|' + only; const snap = viewKey === lastView ? snapScroll(root) : null; lastView = viewKey; // gleicher Reiter → Stelle halten
    root.innerHTML =
      '<section class="shop-shell" aria-label="Shop">' +
        '<header class="shop-header"><h1>🛒 Shop</h1>' +
        (only ? '<nav class="shop-tabs only"><b class="only-h">👕 Anziehen</b><button data-fullshop>🛒 Zum Shop</button></nav>' :
        '<nav class="shop-tabs" role="tablist">' +
          '<button role="tab" data-tab="start" class="' + (tab === 'start' ? 'on' : '') + '">🏠<span class="tl"> Start</span></button>' +
          '<button role="tab" data-tab="kiste" class="kiste-tab ' + (tab === 'kiste' ? 'on' : '') + '">📦<span class="tl"> Kuh-Kiste</span></button>' +
          '<button role="tab" data-tab="avatare" class="' + (tab === 'avatare' ? 'on' : '') + '">🐮<span class="tl"> Avatare</span> <small>' + nAv + '/' + AVATARS.length + '</small></button>' +
          '<button role="tab" data-tab="garderobe" class="' + (tab === 'garderobe' ? 'on' : '') + '">👕<span class="tl"> Anziehen</span></button>' +
          '<button role="tab" data-tab="schmiede" class="' + (tab === 'schmiede' ? 'on' : '') + '">⚒️<span class="tl"> Schmiede</span></button>' +
          '<button role="tab" data-tab="sprueche" class="' + (tab === 'sprueche' || tab === 'emotes' ? 'on' : '') + '">💬 Sprüche</button>' +
          '<button role="tab" data-tab="designs" class="' + (tab === 'designs' ? 'on' : '') + '">🎨<span class="tl"> Designs</span></button>' +
        '</nav>') +
        '<button class="shop-balance" data-dubinfo title="Wie verdiene ich Dublonen?">' + DUB + '<strong>' + new Intl.NumberFormat('de-DE').format(balance) + '</strong><i class="dub-i">i</i></button>' +
        (typeof ctx.enhance === 'function' ? '<span class="shop-staub" title="Schmiedestaub: aus doppelten Kisten-Funden und jeder Partie (+1, Sieg +3)">✨<strong>' + staub + '</strong>' + (luck ? '<em>🧪' + luck + '</em>' : '') + '</span>' : '') +
        '<button class="shop-close" data-close aria-label="Shop schließen">×</button></header>' +
        (dubInfo ? '<div class="dub-pop" role="dialog" aria-label="Dublonen verdienen"><b>So verdienst du ' + DUB + '</b><ul><li>🎲 Jede Partie <b>+2</b></li><li>🐄 Jedes Quartett <b>+5</b> (bis +25)</li><li>🏆 Sieg <b>+10</b></li><li>🎁 Jeden Tag 1 Kuh-Kiste gratis</li><li>📖 Sammelbuch: Belohnungen bei 25/50/75/100 %</li></ul><b>✨ Schmiedestaub</b><ul><li>♻️ Doppelte aus der Kiste: 1 / 2 / 5 / 15</li><li>🎲 Jede Partie <b>+1</b>, Sieg <b>+3</b></li><li>⚒️ Damit verstärkst du Gegenstände (+1 … +6): Teil im Kleiderschrank antippen</li></ul></div>' : '') +
        (notice?'<div class="shop-notice shop-notice-' + noticeKind + '" role="status">' + esc(notice) + '</div>':'') +
        '<div class="shop-content">' +
          (only ? garderobeTab() : tab === 'start' ? startTab() : tab === 'schmiede' ? forgeTab() : tab === 'kiste' ? kisteTab() : tab === 'garderobe' ? garderobeTab() : tab === 'designs' ? designsTab() : tab === 'emotes'
            ? subTabs() + '<div class="shop-grid shop-emote-grid">' + SHOP_EMOTES.map(emoteCard).join('') + '</div>' +
              '<p class="shop-hint">Im Spiel: auf deine Figur tippen → 💬 → Emote auswählen.</p>'
            : tab === 'avatare'
            ? '<div class="shop-split"><aside class="shop-stage">' + stageHtml() + '</aside><div class="shop-rows">' +
              '<div class="wd-filter av-filter">' + [['alle', 'Alle'], ['offen', 'Noch nicht gekauft'], ['meine', 'Meine']].map(([k, l]) => '<button class="' + (avFilter === k ? 'on' : '') + '" data-avf="' + k + '">' + l + '</button>').join('') + '</div>' +
              (TIERS.map((t) => { const its = t.items.filter((x) => avFilter === 'alle' || (avFilter === 'meine') === owned.has(x.id)); return its.length ? '<h3 class="shop-row-h t-' + t.id + '">' + esc(t.label) + ' <small>' + t.items.filter((x) => owned.has(x.id)).length + '/' + t.items.length + '</small></h3><div class="shop-grid shop-avatar-grid">' + its.map(avatarCard).join('') + '</div>' : ''; }).join('') || '<p class="shop-hint">' + (avFilter === 'offen' ? '🎉 Du hast alle Avatare!' : 'Noch keine eigenen Avatare.') + '</p>') +
              '<p class="shop-hint">Antippen = anprobieren. Ein Avatar bringt Kopf, Brust und Beine für die Garderobe mit.</p></div></div>'
            : subTabs() + (freeLeft > 0 && typeof ctx.claimFree === 'function' ? '<p class="shop-gift">🎁 Such dir <b>' + freeLeft + (freeLeft > 1 ? ' Sprüche' : ' Spruch') + '</b> gratis aus!</p>' : '') +
              '<div class="shop-saying-list">' + customCard() + SHOP_SAYINGS.map(sayingCard).join('') + '</div>' +
              '<p class="shop-hint">Gekaufte Sprüche findest du im Spiel unter 💬.</p>') +
        '</div>' + forgeFxHtml() + enhFxHtml() + '</section>' // v1.4 (Alp): keine Fußzeile mehr;
    restoreScroll(root, snap); // v0.99 Scroll-Stand bleiben

    root.querySelector('[data-close]')?.addEventListener('click', () => ctx.close());
    // v0.93: Gegenstands-Kacheln auf das Teil zuschneiden (jeder Gegenstand ist anders groß)
    root.querySelectorAll('.thumb-fig.slot-ding svg').forEach((svg) => { try { const g = svg.querySelector('.sa-ding'); const b = g && g.getBBox(); if (!b || !b.width) return; const m = Math.max(b.width, b.height) * 0.12 + 3; const w = Math.max(b.width, b.height * 0.75) + 2 * m; const h = Math.max(b.height, b.width / 1.1) + 2 * m; svg.setAttribute('viewBox', [b.x + b.width / 2 - w / 2, b.y + b.height / 2 - h / 2, w, h].map((x) => x.toFixed(1)).join(' ')); } catch { /* ohne Layout (Test) egal */ } });
    root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; notice = ''; if (tab === 'kiste') kView = 'box'; render(); }));
    root.querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => buy(b.dataset.buy)));
    root.querySelectorAll('[data-usedesign]').forEach((b) => b.addEventListener('click', () => { if (typeof ctx.useDesign === 'function') ctx.useDesign(b.dataset.usedesign.replace(/^design-/, '')); notice = 'Spielfeld gewechselt ✓'; noticeKind = 'success'; render(); }));
    root.querySelectorAll('[data-free]').forEach(b => b.addEventListener('click', () => claim(b.dataset.free)));
    root.querySelectorAll('[data-select]').forEach(b => b.addEventListener('click', () => select(b.dataset.select)));
    root.querySelectorAll('[data-openbox]').forEach((b) => b.addEventListener('click', openBox));
    root.querySelectorAll('[data-openbox5]').forEach((b) => b.addEventListener('click', openBox5));
    // v2.3 Schmiede
    root.querySelectorAll('[data-fsel]').forEach((b) => b.addEventListener('click', () => { fsel = b.dataset.fsel; render(); }));
    root.querySelectorAll('[data-enhance]').forEach((b) => b.addEventListener('click', () => doEnhance(b.dataset.enhance)));
    root.querySelector('[data-useluck]')?.addEventListener('click', () => { useLuck = !useLuck; render(); });
    root.querySelector('[data-buyluck]')?.addEventListener('click', async () => { if (busy) return; busy = true; render();
      try { const r = await ctx.buyLuck(); balance = Number(r.balance); luck = Number(r.luck); useLuck = true; notice = '🧪 Glückstrank gekauft!'; noticeKind = 'success'; }
      catch (e) { notice = e?.message || 'Kaufen hat nicht geklappt.'; noticeKind = 'error'; } finally { busy = false; render(); } });
    root.querySelectorAll('[data-enhok]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); if (enhFx?.st === 'done') { enhFx = null; render(); } }));
    root.querySelectorAll('[data-kview]').forEach((b) => b.addEventListener('click', () => { kView = b.dataset.kview; render(); }));
    root.querySelectorAll('[data-avf]').forEach((b) => b.addEventListener('click', () => { avFilter = b.dataset.avf; render(); }));
    root.querySelector('[data-dubinfo]')?.addEventListener('click', (e) => { e.stopPropagation(); dubInfo = !dubInfo; render(); });
    if (dubInfo) root.querySelector('.shop-shell')?.addEventListener('click', (e) => { if (!e.target.closest('.dub-pop, [data-dubinfo]')) { dubInfo = false; render(); } }, { once: true });
    root.querySelector('.box-stage.shake')?.addEventListener('click', () => { boxSkipReq = true; if (boxSkip) boxSkip(); });
    root.querySelectorAll('.box-reveal').forEach((el) => el.addEventListener('click', (e) => { if (e.target.closest('button')) return; el.classList.add('skip'); box.skip = true; }));
    root.querySelectorAll('[data-try]').forEach((b) => b.addEventListener('click', () => { tryOn = b.dataset.try || null; render(); }));
    root.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => { slot = b.dataset.slot; infoId = null; forge = null; giftPick = null; render(); }));
    root.querySelectorAll('[data-gift]').forEach((b) => b.addEventListener('click', () => { giftPick = b.dataset.gift || null; render(); }));
    root.querySelectorAll('[data-giftto]').forEach((b) => b.addEventListener('click', async () => { if (busy || !giftPick) return; const id = giftPick; busy = true; render();
      try { await ctx.giftItem(b.dataset.giftto, id); const c = ctx.invCount || (ctx.invCount = {}); c[id] = Math.max(1, (c[id] || 2) - 1); notice = '🎁 ' + (BOX_ITEMS[id]?.name || '') + ' verschenkt an ' + b.textContent + '!'; noticeKind = 'success'; giftPick = null; }
      catch (e) { notice = (e && e.message) || 'Verschenken hat nicht geklappt.'; noticeKind = 'error'; }
      busy = false; render(); }));
    root.querySelectorAll('[data-buyset]').forEach((b) => b.addEventListener('click', async () => { if (busy) return; const id = b.dataset.buyset; const set = BOX_SETS[id]; const pr = setPrice(id, inventory) || 0;
      if (balance < pr) { notice = 'Dafür brauchst du ' + pr + ' ' + DUB + '.'; noticeKind = 'error'; return render(); }
      busy = true; render();
      try { const r = await ctx.buySet(id); balance = r && r.balance != null ? r.balance : balance - pr; boxSetParts(id).forEach((p) => inventory.add(p)); notice = set.icon + ' ' + set.name + ' komplett gekauft!'; noticeKind = 'success'; }
      catch (e) { notice = (e && e.message) || 'Kaufen hat nicht geklappt.'; noticeKind = 'error'; }
      busy = false; render(); }));
    root.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', async () => { if (busy) return; busy = true; render();
      try { const r = await ctx.claimBook(Number(b.dataset.book)); if (r && r.dublonen) balance += r.dublonen; notice = '📖 Belohnung abgeholt: ' + (r && r.boxes ? r.boxes + ' Gratis-Kisten' : (r && r.dublonen) + ' ' + DUB) + '!'; noticeKind = 'success'; }
      catch (e) { notice = (e && e.message) || 'Abholen hat nicht geklappt.'; noticeKind = 'error'; }
      busy = false; render(); }));
    root.querySelectorAll('[data-part]').forEach((b) => b.addEventListener('click', () => { if (forge && slot === 'ding') { const id = b.dataset.part; if (!id || b.dataset.lock) return; const picked = forge.filter((x) => x === id).length; if (forge.length < 2 && picked < Math.min(2, cntOf(id))) forge.push(id); else if (picked) forge.splice(forge.lastIndexOf(id), 1); infoId = id; return render(); } if (b.dataset.bookitem) { const id = b.dataset.part; const it = BOX_ITEMS[id]; if (it && it.slot !== 'design') { tab = 'garderobe'; slot = it.slot; infoId = id; onlyMine = false; draft = { ...draft, [it.slot]: id }; } return render(); } /* v2.1.2: Sammelbuch → Teil gleich anprobieren */ infoId = b.dataset.part || null; draft = { ...draft, [slot]: b.dataset.part || null }; if (!draft[slot]) delete draft[slot]; render(); }));
    root.querySelector('[data-saveoutfit]')?.addEventListener('click', saveOutfit);
    root.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => { const k = Number(b.dataset.preset); presetSel = k;
      if (!presets[k]) { presets[k] = { ...draft }; savePresets(); notice = 'Outfit ' + (k + 1) + ' gespeichert.'; noticeKind = 'success'; return render(); }
      const mine = partsOwned(); draft = Object.fromEntries(Object.entries(presets[k]).filter(([sl, id]) => id && (sl === 'ding' ? inventory.has(id) : mine.has(id)))); notice = ''; render(); }));
    root.querySelector('[data-savepreset]')?.addEventListener('click', () => { presets[presetSel] = { ...draft }; savePresets(); notice = 'Outfit ' + (presetSel + 1) + ' gespeichert.'; noticeKind = 'success'; render(); });
    root.querySelector('[data-ffok]')?.addEventListener('click', () => { forgeFx = null; render(); });
    root.querySelector('[data-ffwear]')?.addEventListener('click', () => { forgeFx = null; saveOutfit(); });
    if (notice) { clearTimeout(noticeT); noticeT = setTimeout(() => { notice = ''; root.querySelector('.shop-notice')?.remove(); }, 2800); } // Hinweis verschwindet von selbst
    root.querySelectorAll('[data-forge]').forEach((b) => b.addEventListener('click', () => { const v = b.dataset.forge; if (v === 'on') { forge = []; onlyMine = true; } else if (v === 'off') forge = null; else return doForge(); render(); }));
    if (forged) { const f = root.querySelector('.wd-fig'); if (f) { f.classList.add('forged'); } forged = null; }
    root.querySelectorAll('[data-setfx]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.setfx; const d = { ...draft }; if (d.fx === id) delete d.fx; else d.fx = id; draft = d; saveOutfit(); }));
    root.querySelectorAll('[data-onlymine]').forEach((b) => b.addEventListener('click', () => { onlyMine = b.dataset.onlymine === '1'; render(); }));
    root.querySelectorAll('[data-wearset]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.wearset; const ps = BOX_SETS[id] ? boxSetParts(id) : ['kopf', 'brust', 'beine'].map((k) => k + ':' + id); draft = { ...draft, kopf: ps[0], brust: ps[1], beine: ps[2] }; infoId = null;
      const mine = partsOwned(); if (ps.every((p) => mine.has(p) || inventory.has(p)) && JSON.stringify(draft) !== JSON.stringify(outfit)) return saveOutfit(); notice = ps.every((p) => mine.has(p) || inventory.has(p)) ? '' : '👀 Anprobe – fehlende Teile gibt es ' + (BOX_SETS[id] ? 'in der Kuh-Kiste' : 'mit dem Avatar im Shop'); noticeKind = 'info'; render(); }));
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

  async function openBox() {
    if (busy || typeof ctx.openBox !== 'function') return;
    if (!boxFree() && balance < BOX_PRICE) { notice = 'Dafür reichen deine Dublonen noch nicht.'; noticeKind = 'error'; render(); return; }
    busy = true; notice = ''; boxSkipReq = false; box = { st: 'shake', res: null }; render();
    const t0 = Date.now();
    try {
      const r = await ctx.openBox();
      await new Promise((ok) => { const t = setTimeout(ok, boxSkipReq ? 0 : Math.max(0, 1400 - (Date.now() - t0))); boxSkip = () => { clearTimeout(t); ok(); }; }); // v2.1: Antippen überspringt
      boxSkip = null;
      for (const p of r.parts || [r.item]) inventory.add(p); balance = Number(r.balance); if (r.staub_total != null) staub = Number(r.staub_total);
      boxState = { since_legend: r.rarity === 'legendaer' ? 0 : (boxState.since_legend || 0) + 1, since_epic: ['episch', 'legendaer'].includes(r.rarity) ? 0 : (boxState.since_epic || 0) + 1 };
      box = { st: 'open', res: r, skip: boxSkipReq };
      if (typeof ctx.onBox === 'function') ctx.onBox(r);
    } catch (e) { box = { st: 'idle', res: null }; notice = e?.message || 'Die Kiste klemmt – nochmal versuchen.'; noticeKind = 'error'; }
    finally { busy = false; render(); }
  }

  async function openBox5() {
    if (busy || typeof ctx.openBox !== 'function' || freeCount() < 5) return;
    busy = true; notice = ''; box = { st: 'shake', res: null }; render();
    const t0 = Date.now(); const list = [];
    try {
      for (let k = 0; k < 5; k++) { const r = await ctx.openBox(); list.push(r); for (const p of r.parts || [r.item]) inventory.add(p); balance = Number(r.balance); if (r.staub_total != null) staub = Number(r.staub_total);
        boxState = { since_legend: r.rarity === 'legendaer' ? 0 : (boxState.since_legend || 0) + 1, since_epic: ['episch', 'legendaer'].includes(r.rarity) ? 0 : (boxState.since_epic || 0) + 1 };
        if (typeof ctx.onBox === 'function') ctx.onBox(r); }
      await new Promise((ok) => setTimeout(ok, Math.max(0, 1200 - (Date.now() - t0))));
    } catch (e) { notice = e?.message || 'Die Kiste klemmt – nochmal versuchen.'; noticeKind = 'error'; }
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
