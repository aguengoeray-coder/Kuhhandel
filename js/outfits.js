// v0.91 Outfits & Kuh-Kiste (Alps Go 22.11.): 4 Fächer – Kopf, Brust, Beine, Gegenstand.
// Ein gekaufter Avatar bringt Kopf + Brust + Beine mit. Gegenstände und sehr seltene Teile gibt es nur in der Kuh-Kiste.
// Vollständiges 3er-Set eines Avatars → passender Effekt (Stinkwolke, Flammen, Glitzer …).
// Gezogen wird auf dem Server (shop_open_box) – die Liste hier muss zu supabase/v0.91-kuhkiste.sql passen (Test prüft das).

export const SLOTS = [
  { id: 'kopf', name: 'Kopf', icon: '🧢' },
  { id: 'brust', name: 'Brust', icon: '👕' },
  { id: 'beine', name: 'Beine', icon: '👖' },
  { id: 'ding', name: 'Gegenstand', icon: '⚔️' },
];

export const RARITIES = {
  gewoehnlich: { name: 'Gewöhnlich', color: '#9CA3AF', glow: 'rgba(156,163,175,.6)', chance: 55, refund: 2 },
  selten: { name: 'Selten', color: '#3B82F6', glow: 'rgba(59,130,246,.65)', chance: 30, refund: 5 },
  episch: { name: 'Episch', color: '#A855F7', glow: 'rgba(168,85,247,.7)', chance: 12, refund: 10 },
  legendaer: { name: 'Legendär', color: '#F59E0B', glow: 'rgba(245,158,11,.8)', chance: 3, refund: 25 },
  // v1.4 Stufe „bunt“: nicht in der Kiste – nur aus 2× demselben legendären Gegenstand in der Schmiede
  mythisch: { name: 'Mythisch', color: '#FF4FD8', glow: 'rgba(255,79,216,.85)', chance: 0, refund: 60 },
};
export const BOX_PRICE = 60; // v2.18.5 (Alp Go): eine Truhe für alles, dafür besser gefüllt
export const WAFFE_BOX_PRICE = 120; // v2.17 Waffen-Kiste (nur Waffen ab Episch, 10 % Legendär, Garantie nach 15) – = supabase/v2.17-grosser-trank.sql
export const WAFFE_PITY = 15;
export const DUPE_MAX = 3; // v2.16 doppelte Waffe einschmelzen: sicher +1 bis höchstens hierhin (= shop_upgrade_dupe)
// v2.18.4 (Alp: „Legendäres craften schwieriger – 4× derselbe Gegenstand; man soll wissen, was rauskommt“): feste Rezepte
// Episch → Legendär: 4× dasselbe epische Teil. Legendär → Mythisch: 2× dasselbe legendäre Teil. (= kh_recipe in supabase/v2.18.4-rezepte.sql, Test prüft)
export const RECIPES = {
  'ding:goldhammer': 'ding:donnerhammer', 'ding:geldkoffer': 'ding:koenigszepter', 'ding:gurkensaebel': 'ding:sense', 'ding:dreizack': 'ding:drachenaxt',
  'ding:egitarre': 'ding:kristallglocke', 'ding:kristallschwert': 'ding:kristallglocke', 'ding:lasersaebel': 'ding:flammenschwert', 'ding:katana': 'ding:flammenschwert', 'ding:laser-rot': 'ding:laser-lila', 'ding:laser-gruen': 'ding:laser-gold',
  'ding:bumerang': 'ding:sternenbogen',
  'ding:donnerhammer': 'ding:kosmoshammer', 'ding:koenigszepter': 'ding:kosmoshammer', 'ding:flammenschwert': 'ding:regenbogenklinge', 'ding:sense': 'ding:regenbogenklinge',
  'ding:drachenaxt': 'ding:regenbogenklinge', 'ding:sternenbogen': 'ding:einhornlanze', 'ding:kristallglocke': 'ding:einhornlanze', 'ding:laser-lila': 'ding:regenbogenklinge', 'ding:laser-gold': 'ding:regenbogenklinge',
};
// v2.19.2 (Alp Go #144): Zweihand-Waffen – zwei gleiche legendäre → mythische Zweihand-Waffe
Object.assign(RECIPES, { 'ding:ritterwacht': 'ding:drachenwacht', 'ding:bauernkrieger': 'ding:drachenwacht', 'ding:zwillingsaexte': 'ding:drachenwacht', 'ding:zwillingsklingen': 'ding:sternenklingen', 'ding:schattendolche': 'ding:sternenklingen' });
export const RECIPE_NEED = { episch: 4, legendaer: 2 };
// v2.21 (Alp): mehrere Rezepte je Waffe – Liste { a, b, n, out }: a = b → n× dasselbe; a ≠ b → je 1× (Laser-Paare). = public.kh_recipes()
export const RECIPE_EXTRA = [
  { a: 'ding:katana', b: 'ding:katana', n: 4, out: 'ding:zwillingsklingen' }, { a: 'ding:kristallschwert', b: 'ding:kristallschwert', n: 4, out: 'ding:ritterwacht' },
  { a: 'ding:gurkensaebel', b: 'ding:gurkensaebel', n: 4, out: 'ding:schattendolche' }, { a: 'ding:drachenaxt', b: 'ding:drachenaxt', n: 2, out: 'ding:zwillingsaexte' },
  { a: 'ding:sense', b: 'ding:sense', n: 2, out: 'ding:bauernkrieger' },
];
export function recipeList() {
  const base = Object.entries(RECIPES).map(([a, out]) => ({ a, b: a, n: RECIPE_NEED[BOX_ITEMS[a]?.rarity] || 2, out }));
  const las = Object.entries(LASER2).map(([out, r]) => ({ a: r.a, b: r.b, n: r.a === r.b ? 2 : 1, out }));
  return [...base, ...RECIPE_EXTRA, ...las, ...LASER2_UP];
}
// v2.25 Schmiede 2.0 (Alp Go): doppelte Zwei-Laser haben wieder ein Ziel – 2 gleiche epische → ein legendärer Zwei-Laser,
// 2 gleiche legendäre → mythischer Galaxie-Doppellaser (= kh_recipes in supabase/v2.25-schmiede.sql)
export const LASER2_UP = [
  ['laser2-blau', 'laser2-blau-lila'], ['laser2-blau-rot', 'laser2-rot-lila'], ['laser2-blau-gruen', 'laser2-gruen-lila'],
  ['laser2-rot', 'laser2-rot-gold'], ['laser2-rot-gruen', 'laser2-gruen-gold'], ['laser2-gruen', 'laser2-blau-gold'],
  ...['laser2-blau-lila', 'laser2-blau-gold', 'laser2-rot-lila', 'laser2-rot-gold', 'laser2-gruen-lila', 'laser2-gruen-gold', 'laser2-lila', 'laser2-lila-gold', 'laser2-gold'].map((x) => [x, 'galaxielaser']),
].map(([a, out]) => ({ a: 'ding:' + a, b: 'ding:' + a, n: 2, out: 'ding:' + out }));
export const recipesFor = (id) => recipeList().filter((r) => r.a === id || r.b === id);
export const REPAIR = { gewoehnlich: 20, selten: 40, episch: 80, legendaer: 150, mythisch: 300 }; // v2.16 Wrack reparieren (= shop_repair)
export const BOX_BONUS = { trank1: 6, trankGross: 1, dub: 8 }; // v2.18.5 (Alp: „viel zu oft Tränke“) – = supabase/v2.18.5-truhe.sql
export const BOX_WEAPON = 45; // % der Gegenstände sind Waffen
export const LUCK_BIG_PRICE = 150; // v2.17 großer Glückstrank (+40 %, kein Rückfall, stapelbar) – = supabase/v2.17-grosser-trank.sql // v2.16 Kuh-Kiste: Chancen in % (Rest = Gegenstand)
export const PITY_LEGEND = 25; // spätestens jede 25. Kiste legendär
export const PITY_EPIC = 8; // spätestens jede 8. mindestens episch

const INK = '#2A2420';
const S = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;

// v2.18.4 (Alp: „Laserschwert muss ein gerader, perfekter Laserstrahl sein, nicht wabbelig“): gerade Klinge, weißer Kern, Farbe nur als Leuchten – kein Flackern
const laser = (col, deep) => `<g ${S}><path d="M86 136l8-19" stroke="#2A2420" stroke-width="9"/><path d="M86 136l8-19" stroke="#8B96A0" stroke-width="5.5"/><path d="M88.6 130.5l2-4.6M90.6 125.8l2-4.6" stroke="#2A2420" stroke-width="1.6"/><path d="M92.6 121.5l3.2-7.4" stroke="#C9D2DA" stroke-width="7.5"/>`
  + `<g class="lsr" stroke-linecap="round" fill="none"><path d="M96 114L121 50" stroke="${col}" stroke-opacity=".28" stroke-width="12"/><path d="M96 114L121 50" stroke="${deep}" stroke-width="7.2"/><path d="M96 114L121 50" stroke="${col}" stroke-width="5"/><path d="M96 114L121 50" stroke="#FFFFFF" stroke-width="2.4"/></g></g>`;
const LASERS = new Set(['ding:lasersaebel', 'ding:laser-rot', 'ding:laser-gruen', 'ding:laser-lila', 'ding:laser-gold']); // v2.18.4: Laser-Klingen (Aura ohne Wabern)
// Schwert in der rechten Hand: Griff an der Hand (90/128), Klinge schräg nach oben
const sword = (blade, edge, grip, extra = '') => `<g ${S}><path d="M89 134l5-12" stroke="${grip}" stroke-width="6"/><path d="M86 120l16 6" stroke="#C9A227" stroke-width="5"/><path d="M92 122L115 50l6 3-1 5-19 64z" fill="${blade}"/><path d="M96 122L117 56" stroke="${edge}" stroke-width="1.5" fill="none"/>${extra}</g>`;
// Gegenstände: in der rechten Hand (Figur 120×200, Hand bei 90/128)
const DING_ART = {
  // v1.4 neue Gegenstände (Alp 28.11.)
  fliegenklatsche: `<g ${S}><path d="M90 130L106 84" stroke="#3FA34D" stroke-width="4" fill="none"/><rect x="98" y="58" width="22" height="26" rx="4" fill="#5BC06B" transform="rotate(18 109 71)"/><path d="M104 64l12 4M102 70l12 4M100 76l12 4" stroke="#2E7D3A" stroke-width="1.5"/></g>`,
  kochloeffel: `<g ${S}><path d="M90 130L104 84" stroke="#C99B5A" stroke-width="5" fill="none"/><ellipse cx="107" cy="74" rx="8" ry="12" fill="#D9AE6E" transform="rotate(18 107 74)"/></g>`,
  regenschirm: `<g ${S}><path d="M92 134L104 70" stroke="#2A2420" stroke-width="3" fill="none"/><path d="M92 134q-2 6-7 3" fill="none" stroke-width="3"/><path d="M82 72q22-26 44 4q-6-4-11 0q-5-5-11 0q-6-5-11 0q-6-4-11-4z" fill="#E2643A"/><path d="M104 50v-4" stroke-width="3"/></g>`,
  baguette: `<g ${S}><path d="M86 136L118 70q4-4 6 2L94 140q-6 2-8-4z" fill="#E0A85A"/><path d="M98 120l6-2M104 108l6-2M110 96l6-2M114 84l6-2" stroke="#A8702A" stroke-width="2"/></g>`,
  trompete: `<g ${S}><path d="M88 128l24-40" stroke="#E0B23C" stroke-width="6" fill="none"/><path d="M106 80l14-12 6 8-14 10z" fill="#F5C542"/><ellipse cx="124" cy="70" rx="6" ry="10" fill="#FFE27A" transform="rotate(40 124 70)"/><circle cx="98" cy="108" r="3" fill="#C99B2A"/><circle cx="102" cy="101" r="3" fill="#C99B2A"/></g>`,
  zauberstab: `<g ${S}><path d="M90 130L112 70" stroke="#2A2420" stroke-width="5" fill="none"/><path d="M110 74l4-10" stroke="#FFFDF5" stroke-width="5"/><path class="spark" d="M118 56l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFE98A"/><circle class="spark" cx="104" cy="58" r="2" fill="#BFE6FF"/></g>`,
  steinschleuder: `<g ${S}><path d="M90 132l8-26" stroke="#8A5A2B" stroke-width="5" fill="none"/><path d="M98 106l-6-20M98 106l12-16" stroke="#8A5A2B" stroke-width="4" fill="none"/><path d="M92 86q8 10 18 4" fill="none" stroke="#C8443A" stroke-width="2.5"/><circle cx="101" cy="90" r="4" fill="#9AA3AA"/></g>`,
  fernrohr: `<g ${S}><path d="M88 132l10-6" stroke-width="3"/><path d="M92 128l30-36" stroke="#8A5A2B" stroke-width="9" fill="none"/><path d="M106 112l14-17" stroke="#E0B23C" stroke-width="11" fill="none"/><circle cx="123" cy="90" r="5" fill="#BFE6FF"/></g>`,
  dreizack: `<g ${S}><path d="M90 136L112 56" stroke="#E0B23C" stroke-width="5" fill="none"/><path d="M100 64q10-6 22 4M104 60l-2-16M112 62l4-14M120 68l8-10" fill="none" stroke="#F5C542" stroke-width="4"/></g>`,
  egitarre: `<g ${S}><path d="M98 112L118 56" stroke="#2A2420" stroke-width="5" fill="none"/><rect x="113" y="46" width="10" height="12" rx="2" fill="#2A2420" transform="rotate(20 118 52)"/><path d="M80 126q-6-14 8-18q4-12 14-4q10 0 6 14q8 10-6 14q-8 10-16 2q-8 2-6-8z" fill="#D02A3A"/><circle cx="96" cy="118" r="3" fill="#2A2420"/></g>`,
  lasersaebel: laser('#7CF0FF', '#1FA8FF'),
  bumerang: `<g ${S}><path d="M90 128q4-30 28-44l6 6q-20 14-24 40z" fill="#C99B5A"/><path d="M100 120q4-20 18-30" fill="none" stroke="#E2643A" stroke-width="2" stroke-dasharray="4 3"/></g>`,
  koenigszepter: `<g ${S}><path d="M90 136L110 64" stroke="#E0B23C" stroke-width="6" fill="none"/><circle cx="112" cy="58" r="9" fill="#C8243A"/><path d="M104 52l4-8 4 6 4-6 4 8z" fill="#F5C542"/><circle cx="96" cy="114" r="4" fill="#3B82F6"/></g>`,
  drachenaxt: `<g ${S}><path d="M88 136L108 66" stroke="#3A2A3A" stroke-width="6" fill="none"/><path d="M104 74q24-18 22 12q-8-8-20-2z" fill="#9AA3AA"/><path d="M104 74q-16-16-20 6q6-4 16-2z" fill="#9AA3AA"/><path d="M106 62l6-10 2 10z" fill="#3FA34D"/><path class="flick" d="M120 70q8-4 6-12" fill="none" stroke="#FF6A1C" stroke-width="3"/></g>`,
  sternenbogen: `<g ${S}><path d="M100 140q34-40 4-96" fill="none" stroke="#5B4A7A" stroke-width="5"/><path d="M100 140L104 44" stroke="#FFE98A" stroke-width="1.5"/><path class="spark" d="M112 66l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM116 118l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#FFE98A"/></g>`,
  sense: `<g ${S}><path d="M90 140L112 48" stroke="#5B3A2E" stroke-width="5" fill="none"/><g transform="translate(112 50) scale(-.78 .78) translate(-112 -50)"><path d="M112 50q-30-10-46 14q20-8 44-6z" fill="#E9EEF2"/><path d="M110 52q-24-6-38 8" fill="none" stroke="#F5C542" stroke-width="2"/></g></g>`, // v2.14.4 (Alp): Stiel nach außen, nur die Klinge zeigt nach rechts – nichts hängt mehr übers Gesicht
  // Mythisch (bunt): Regenbogen-Glanz
  karotte: ['🥕', '🐰', '🥕'], auktionshammer: ['🔨', '💰', '🔨'], kuhglocke: ['🔔', '🎵', '🐄'], lasso: ['🤠', '💨', '🤠'], goldhammer: ['🔨', '🪙', '✨'],
  geldkoffer: ['💰', '💸', '💵'], gurkensaebel: ['🥒', '⚔️', '🥒'], kristallglocke: ['🔔', '💎', '✨'], holzschwert: ['🪵', '⚔️', '💨'], eisenschwert: ['⚔️', '✨', '⚔️'],
  lanze: ['🏇', '💨', '✨'], katana: ['🗡️', '🌸', '💨'],
  'laser-rot': ['🔴', '⚡', '🔴'], 'laser-gruen': ['🟢', '⚡', '🟢'], 'laser-lila': ['🟣', '⚡', '🟣'], 'laser-gold': ['🟡', '✨', '🟡'],
  ritterwacht: ['🛡️', '⚔️', '🛡️'], zwillingsklingen: ['⚔️', '🌸', '⚔️'], zwillingsaexte: ['🪓', '🪵', '🪓'], schattendolche: ['🗡️', '🌑', '🗡️'], bauernkrieger: ['🌾', '🛡️', '💥'], sternenklingen: ['🌌', '✨', '🌠'], drachenwacht: ['🐉', '🔥', '🛡️'],
  regenbogenklinge: `<g ${S}><defs><linearGradient id="rbw" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF4F4F"/><stop offset=".2" stop-color="#FFB02E"/><stop offset=".4" stop-color="#F5E642"/><stop offset=".6" stop-color="#4FD86A"/><stop offset=".8" stop-color="#4FA8FF"/><stop offset="1" stop-color="#B84FFF"/></linearGradient></defs><path d="M89 134l5-12" stroke="#2A2420" stroke-width="6"/><path d="M84 120l20 7" stroke="#F5C542" stroke-width="6"/><path d="M92 122L116 44l6 3-1 6-22 74z" fill="url(#rbw)"/><path class="spark" d="M124 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFFFFF"/></g>`,
  kosmoshammer: `<g ${S}><path d="M90 136L106 76" stroke="#2A2440" stroke-width="6" fill="none"/><rect x="92" y="52" width="34" height="22" rx="5" fill="#2A1B5C" transform="rotate(16 109 63)"/><circle cx="104" cy="60" r="2" fill="#FFFFFF"/><circle cx="114" cy="66" r="1.5" fill="#FFE98A"/><circle cx="120" cy="58" r="1.8" fill="#BFE6FF"/><path d="M96 56q14-8 30 6" fill="none" stroke="#B84FFF" stroke-width="2"/></g>`,
  einhornlanze: `<g ${S}><path d="M84 150L112 40" stroke="#FFFDF5" stroke-width="6" fill="none"/><path d="M112 40l3-18 4 20z" fill="#FFE98A"/><path d="M98 96l10 3M102 82l10 3M106 68l10 3" stroke="#FF9AD5" stroke-width="3"/><path d="M110 52q-10 6-16 0q8-2 12-8" fill="#B84FFF"/></g>`,
  gummihuhn: `<g ${S}><path d="M92 128L104 92" stroke-width="5" fill="none"/><ellipse cx="106" cy="84" rx="9" ry="12" fill="#F8D24B" transform="rotate(18 106 84)"/><path d="M112 76l6-3-2 6z" fill="#E8862F"/><path d="M103 72q2-6 6-4" fill="none" stroke="#D43C3C" stroke-width="3"/><circle cx="109" cy="80" r="1.6" fill="${INK}"/></g>`,
  heugabel: `<g ${S}><path d="M90 132L104 60" stroke="#8A5A2B" stroke-width="5" fill="none"/><path d="M96 62q8-4 16 3M100 58l-2-14M106 60l2-14M111 64l5-12" fill="none" stroke="#9AA3AA" stroke-width="3"/></g>`,
  melkeimer: `<g ${S}><path d="M80 132h26l-4 26H84z" fill="#C9D3DB"/><path d="M80 132q13-16 26 0" fill="none"/><path d="M83 140h20" stroke="#9AA3AA"/><path d="M86 136q7-3 14 0" fill="#FFFDF5" stroke-width="1.5"/></g>`,
  karotte: `<g ${S}><path d="M92 126l20-30 4 3-18 32z" fill="#F08A24"/><path d="M112 96l4-10M114 98l8-6M110 95l-2-10" stroke="#3FA34D" stroke-width="3" fill="none"/><path d="M100 116l4 2M106 108l3 2" fill="none" stroke="#C86A12" stroke-width="1.5"/></g>`,
  auktionshammer: `<g ${S}><path d="M90 130L106 82" stroke="#8A5A2B" stroke-width="5" fill="none"/><rect x="96" y="66" width="24" height="14" rx="3" fill="#A86B34" transform="rotate(18 108 73)"/></g>`,
  kuhglocke: `<g ${S}><path d="M90 128v-8" stroke="#8A5A2B" stroke-width="4"/><path d="M80 120q0-18 10-18t10 18l4 12H76z" fill="#E0B23C"/><circle cx="90" cy="134" r="3.5" fill="#8A6A1E"/><path d="M84 112q6-4 12 0" fill="none" stroke="#FFF2B5" stroke-width="2"/></g>`,
  lasso: `<g ${S}><ellipse cx="104" cy="96" rx="14" ry="20" fill="none" stroke="#C99B5A" stroke-width="4"/><path d="M92 128q8-10 4-14" fill="none" stroke="#C99B5A" stroke-width="4"/></g>`,
  goldhammer: `<g ${S}><path d="M90 130L106 80" stroke="#7A4A1E" stroke-width="5" fill="none"/><rect x="94" y="62" width="28" height="16" rx="4" fill="url(#gold-glow)" transform="rotate(18 108 70)"/><path d="M114 58l3-6M120 64l6-2M108 54l-1-6" stroke="#FFE98A" stroke-width="2"/></g>`,
  geldkoffer: `<g ${S}><rect x="78" y="128" width="32" height="22" rx="3" fill="#3C3C46"/><path d="M88 128v-5h12v5" fill="none"/><path d="M80 134h28" stroke="#C9A227" stroke-width="2"/><rect x="83" y="120" width="10" height="8" fill="#7FBF6E" stroke-width="1.5" transform="rotate(-14 88 124)"/><rect x="95" y="119" width="10" height="8" fill="#7FBF6E" stroke-width="1.5" transform="rotate(10 100 123)"/></g>`,
  gurkensaebel: `<g ${S}><path d="M90 130l4-6" stroke="#5B3A1E" stroke-width="6"/><path d="M86 122h16" stroke="#C9A227" stroke-width="4"/><path d="M94 120q10-30 22-58q4 6-2 16q-8 22-16 42z" fill="#5FAE47"/><circle cx="104" cy="96" r="1.5" fill="#2F6B22" stroke="none"/><circle cx="110" cy="80" r="1.5" fill="#2F6B22" stroke="none"/></g>`,
  donnerhammer: `<g ${S}><path d="M90 130L104 78" stroke="#5B6670" stroke-width="6" fill="none"/><rect x="88" y="54" width="34" height="22" rx="4" fill="#AEB7C0" transform="rotate(16 105 65)"/><path d="M96 62h20" stroke="#7D8790" stroke-width="2"/><path class="zap" d="M112 40l-8 12h7l-6 12" fill="none" stroke="#FFE04A" stroke-width="3.5"/><path class="zap z2" d="M84 52l-6 8h5l-4 8" fill="none" stroke="#FFE04A" stroke-width="3"/></g>`,
  // v0.92 Waffen-Stufen: Holz → Eisen → Kristall → Flammen (+ Katana, Lanze)
  holzschwert: sword('#C99B5A', '#8A5A2B', '#6B4A2E', '<path d="M100 100l3-6M106 84l2-5" stroke="#8A5A2B" stroke-width="1.5" fill="none"/>'),
  eisenschwert: sword('#D8DEE4', '#8A949C', '#3B332E', '<path d="M98 112L112 66" stroke="#FFFFFF" stroke-width="1.5" opacity=".8"/><path class="gleam" d="M99 110L115 58" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="14 200" fill="none"/>'),
  kristallschwert: sword('#BFE6FF', '#6AA8D8', '#5B4A7A', '<path d="M98 112L112 66" stroke="#FFFFFF" stroke-width="2" opacity=".9"/><path class="spark" d="M118 58l3-3M122 66l5 1M110 50l-1-5" stroke="#FFFFFF" stroke-width="2"/>'),
  flammenschwert: sword('#FFB02E', '#B74A27', '#2A2420', '<g class="flick"><path d="M106 104q10-12 4-24q10 8 6 22M112 86q8-10 2-22q10 8 6 20M116 70q6-8 0-16q8 6 4 16" fill="#FF6A1C" stroke="#B74A27" stroke-width="1.5"/><path d="M100 98q4-8 2-14q6 6 2 14" fill="#FFE27A" stroke="none"/></g>'),
  katana: `<g ${S}><path d="M90 132l5-12" stroke="#2A2420" stroke-width="5"/><path d="M90 128l5-12" stroke="#C8443A" stroke-width="2" stroke-dasharray="2 3"/><ellipse cx="96" cy="117" rx="7" ry="3" fill="#C9A227" transform="rotate(-62 96 117)"/><path d="M97 114q8-30 26-56q-2 8-6 14q-10 18-16 44z" fill="#E9EEF2"/><path d="M100 110q8-28 22-50" stroke="#9AA3AA" stroke-width="1.2" fill="none"/></g>`,
  lanze: `<g ${S}><path d="M84 150L112 40" stroke="#8A5A2B" stroke-width="5" fill="none"/><path d="M110 46l6-26 4 28z" fill="#D8DEE4"/><path d="M104 60l12 4" stroke="#C9A227" stroke-width="4"/><path d="M112 48q-14 4-20 14q12-2 18-8z" fill="#C8443A" stroke-width="1.5"/></g>`,
  kristallglocke: `<g ${S}><path d="M90 128v-8" stroke="#6AA8D8" stroke-width="4"/><path d="M78 120q0-20 12-20t12 20l4 12H74z" fill="#BFE6FF" opacity=".95"/><path d="M84 106l6 22M96 106l-6 22" stroke="#FFFFFF" stroke-width="1.5" fill="none"/><circle cx="90" cy="135" r="3.5" fill="#6AA8D8"/><path class="spark" d="M104 96l3 3M106 92l5-1M74 98l-4-2" stroke="#FFFFFF" stroke-width="2"/></g>`,
};

// Sehr seltene Teile aus der Kiste (gleiche Bausteine wie die Avatar-Körper)
const PARTS = {
  'brust:ringelshirt': { top: '#E9EEF2', sleeve: '#E9EEF2', chest: '<path d="M37 104h46M38 118h44M39 132h42M40 146h40" stroke="#C8443A" stroke-width="5"/>' },
  'beine:jogginghose': { pants: '#7A8290', shoes: '#F2F2F2', feet: 'sneaker', legL: 'M48 150Q46 170 46 188', legR: 'M72 150Q74 170 74 188', legExtra: '<path d="M42 152v26M78 152v26" stroke="#FFFFFF" stroke-width="2.5"/><path d="M39 180h14M67 180h14" stroke="#5B6270" stroke-width="4" stroke-linecap="round"/>' },
  'brust:holzfaeller': { top: '#B8352E', sleeve: '#B8352E', chest: '<path d="M44 90v62M60 88v64M76 90v62M36 112h48M34 134h52" stroke="#3B2A22" stroke-width="2.5" opacity=".7"/>' },
  'beine:latzhose': { pants: '#4E6FA3', shoes: '#6B4A2E', front: '<rect x="44" y="118" width="32" height="30" rx="4" fill="#4E6FA3" stroke="#2A2420" stroke-width="2.5"/><circle cx="48" cy="122" r="2.5" fill="#E8C14D"/><circle cx="72" cy="122" r="2.5" fill="#E8C14D"/><rect x="52" y="128" width="16" height="11" rx="2" fill="#3D5A8A" stroke="#2A2420" stroke-width="2"/><path d="M55 128v-4M65 128v-4" stroke="#E8C14D" stroke-width="2"/>' },
  'brust:smoking': { top: '#1E1E24', sleeve: '#1E1E24', chest: '<path d="M48 88l12 34 12-34z" fill="#FFFFFF" stroke="#2A2420" stroke-width="2"/><path d="M54 92l6 4 6-4-6 4z" fill="#C8443A" stroke="#2A2420" stroke-width="1.5"/><circle cx="60" cy="110" r="1.8" fill="#2A2420"/>' },
  'beine:kuhfleck': { pants: '#FFFDF5', shoes: '#2A2420', legExtra: '<g fill="#2A2420"><ellipse cx="46" cy="162" rx="5" ry="7"/><ellipse cx="74" cy="172" rx="4" ry="6"/><ellipse cx="50" cy="180" rx="3" ry="4"/></g>' },
  'brust:astronaut': { top: '#E9EEF2', sleeve: '#E9EEF2', chest: '<rect x="46" y="102" width="28" height="18" rx="3" fill="#5B6670" stroke="#2A2420" stroke-width="2"/><circle cx="53" cy="111" r="2.5" fill="#E2643A"/><circle cx="60" cy="111" r="2.5" fill="#F5D75B"/><circle cx="67" cy="111" r="2.5" fill="#4FB0E0"/><path d="M40 140h40" stroke="#E2643A" stroke-width="4"/>' },
  'beine:astronaut': { pants: '#E9EEF2', shoes: '#5B6670', legExtra: '<path d="M42 168h12M66 168h12" stroke="#E2643A" stroke-width="4"/>' },
  'brust:goldruestung': { top: 'url(#gold-glow)', sleeve: '#D9A72B', chest: '<path d="M40 100q20 12 40 0M42 122q18 10 36 0" fill="none" stroke="#8A5A12" stroke-width="2.5"/><circle cx="60" cy="112" r="6" fill="#C8443A" stroke="#8A5A12" stroke-width="2"/>', back: '<path d="M34 92Q14 146 22 190H98Q106 146 86 92Z" fill="#B8352E" stroke="#2A2420" stroke-width="3"/>' },
  // v2.1 neue Kisten-Sets
  'brust:rennanzug': { top: '#E23B3B', sleeve: '#E23B3B', chest: '<path d="M40 100h40M38 140h44" stroke="#FFFFFF" stroke-width="4"/><circle cx="60" cy="120" r="10" fill="#FFFFFF" stroke="#2A2420" stroke-width="2"/><text x="60" y="124.5" text-anchor="middle" font-size="12" font-weight="900" fill="#2A2420" font-family="sans-serif">7</text><rect x="42" y="106" width="10" height="5" fill="#F5E642"/><rect x="68" y="106" width="10" height="5" fill="#2B5FA8"/>' },
  'beine:rennauto': { ride: 'rennauto' },
  'brust:kletterweste': { top: '#F08A24', sleeve: '#3B6EA8', chest: '<path d="M60 96v52" stroke="#B45F0E" stroke-width="3"/><circle cx="46" cy="128" r="9" fill="none" stroke="#C8243A" stroke-width="3"/><circle cx="46" cy="128" r="5" fill="none" stroke="#C8243A" stroke-width="2"/><path d="M70 110l6 0 2 6-4 2-4-2z" fill="#9AA3AA" stroke="#2A2420" stroke-width="1.5"/>' },
  'beine:bergschuhe': { pants: '#6B5A48', shoes: '#7A4A2A', feet: 'sneaker', legExtra: '<path d="M40 176l8-3M40 181l8-3M72 176l8-3M72 181l8-3" stroke="#F5E642" stroke-width="1.5"/>' },
  'brust:hawaiihemd': { top: '#FF8A3D', sleeve: '#FF8A3D', chest: '<g fill="#FFF3B0" stroke="#C8243A" stroke-width="1.2"><circle cx="46" cy="110" r="5"/><circle cx="74" cy="122" r="5"/><circle cx="50" cy="138" r="4"/><circle cx="72" cy="102" r="3.5"/></g><path d="M60 96v52" stroke="#B45F0E" stroke-width="1.5"/>' },
  'beine:plateauschuhe': { pants: '#7A4BD1', shoes: '#F5E642', feet: 'plateau' },
  'beine:bobbycar': { ride: 'bobbycar' },
  'beine:einrad': { ride: 'einrad' },
  'beine:skateboard': { ride: 'skateboard' },
  'beine:rollschuhe': { ride: 'rollschuhe' },
  'beine:stelzen': { ride: 'stelzen' },
  'beine:traktor': { ride: 'traktor' },
  'beine:wolke': { ride: 'wolke' },
  // v0.92 Rüstungs-Sets (Kopf = Helm über dem eigenen Kopf, Brust, Beine) – alle 3 an → Set-Effekt
  // v1.7 neue Köpfe (über dem eigenen Kopf, wie Helme)
  'kopf:cowboyhut': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M10 26q50 14 100 0q-4 8-16 10H26q-12-2-16-10z" fill="#A86A33"/><path d="M34 24q0-22 26-22t26 22z" fill="#C2843F"/><path d="M34 20h52" stroke="#5B3A1E" stroke-width="5"/></g>' },
  'kopf:kochmuetze': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M34 24q-14-4-10-18q8-10 18-4q6-10 18-8q12-2 18 8q10-6 18 4q4 14-10 18z" fill="#FFFFFF"/><rect x="34" y="20" width="52" height="10" rx="2" fill="#F3F1EA"/></g>' },
  'kopf:taucherbrille': { helm: '<g stroke="#2A2420" stroke-width="2.5"><path d="M18 36h84" stroke="#FFB02E" stroke-width="6"/><rect x="28" y="24" width="64" height="24" rx="10" fill="#7FD3F0" fill-opacity=".55"/><path d="M60 26v20" stroke-width="3"/><path d="M96 40q10 0 10-14v-18" fill="none" stroke="#FFB02E" stroke-width="5"/><circle cx="106" cy="6" r="4" fill="#FFB02E"/></g>' },
  'kopf:partyhut': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M44 24L62 -14L80 24z" fill="#FF5C8A"/><path d="M50 12l20 0M54 2l14 0" stroke="#F5E642" stroke-width="4"/><circle cx="62" cy="-15" r="5" fill="#7CF0FF"/><path d="M44 24q18 6 36 0" fill="none"/></g>' },
  'kopf:wikinger': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M28 30Q22 6 6 4q4 18 22 30z" fill="#FFFDF5"/><path d="M92 30Q98 6 114 4q-4 18-22 30z" fill="#FFFDF5"/><path d="M28 34Q28 6 60 6Q92 6 92 34z" fill="#9AA3AA"/><path d="M28 32h64" stroke="#C9A227" stroke-width="5"/><path d="M60 6v26" stroke="#C9A227" stroke-width="4"/></g>' },
  'kopf:krone': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M32 30l-4-24 16 12 16-18 16 18 16-12-4 24z" fill="#F5C542"/><circle cx="60" cy="14" r="4" fill="#C8243A"/><circle cx="44" cy="22" r="3" fill="#3B82F6"/><circle cx="76" cy="22" r="3" fill="#3FA34D"/></g>' },
  // v2.18.3 (Alp: „Krone muss perfekt sitzen, mächtig und edel“): Ruhmeshallen-Krone für Platz 1 – sitzt wie jeder Helm auf dem Kopf (nicht kaufbar)
  'kopf:ruhmkrone': { helm: '<defs><linearGradient id="rk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".45" stop-color="#F5C542"/><stop offset="1" stop-color="#B7791F"/></linearGradient><linearGradient id="rk-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
    + '<g class="rk-glow"><ellipse cx="60" cy="10" rx="44" ry="26" fill="#FFE27A" opacity=".28"/></g>'
    + '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M30 30q30-12 60 0l-2 -10q-28-10-56 0z" fill="#9B1B30"/>'
    + '<path d="M26 32L20 0l14 12L44 -10l8 16L60 -18l8 24 8-16 10 22 14-12-6 32z" fill="url(#rk-g)"/>'
    + '<path d="M24 26q36 -10 72 0v9q-36 -10 -72 0z" fill="#FFF8E7"/></g>'
    + '<g stroke="#2A2420" stroke-width="1.6"><circle cx="20" cy="0" r="3.2" fill="#FFF3B0"/><circle cx="44" cy="-10" r="3.2" fill="#FFF3B0"/><circle cx="60" cy="-18" r="3.6" fill="#FFF3B0"/><circle cx="76" cy="-10" r="3.2" fill="#FFF3B0"/><circle cx="100" cy="0" r="3.2" fill="#FFF3B0"/>'
    + '<path d="M60 6l5 6-5 7-5-7z" fill="#C8243A"/><circle cx="43" cy="16" r="3.4" fill="#2E7BFF"/><circle cx="77" cy="16" r="3.4" fill="#3FA34D"/></g>'
    + '<g fill="#2A2420"><circle cx="34" cy="29" r="1.1"/><circle cx="48" cy="27" r="1.1"/><circle cx="72" cy="27" r="1.1"/><circle cx="86" cy="29" r="1.1"/></g>'
    + '<path class="rk-shine" d="M18 -20h22l-14 56h-22z" fill="url(#rk-s)" opacity=".8"/>' },
  'kopf:heiligenschein': { helm: '<g class="halo"><ellipse cx="60" cy="0" rx="30" ry="8" fill="none" stroke="#FFE98A" stroke-width="6"/><ellipse cx="60" cy="0" rx="30" ry="8" fill="none" stroke="#FFFFFF" stroke-width="2"/></g>' },
  'kopf:hoerner': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M34 22Q20 4 28 -12q4 14 16 26z" fill="#C8243A"/><path d="M86 22Q100 4 92 -12q-4 14-16 26z" fill="#C8243A"/><path class="flick" d="M28 -12q2-8 6-10q-1 6 2 8z" fill="#FF6A1C" stroke="none"/><path class="flick" d="M92 -12q-2-8-6-10q1 6-2 8z" fill="#FF6A1C" stroke="none"/></g>' },
  'kopf:ritter': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M60 8q6-12 18-10q-8 4-12 12z" fill="#C8443A"/><path d="M26 40Q26 6 60 6Q94 6 94 40z" fill="#C9D3DB"/><path d="M26 34h68v8H26z" fill="#8E98A2"/><path d="M56 40h8v14h-8z" fill="#8E98A2"/><path d="M40 14q8-4 14-4" fill="none" stroke="#FFFFFF" stroke-width="2.5"/></g>' },
  'brust:ritter': { top: '#AEB7C0', sleeve: '#8E98A2', chest: '<path d="M44 92h32v50l-16 8-16-8z" fill="#E9EEF2" stroke="#2A2420" stroke-width="2.5"/><path d="M60 98v40M48 112h24" stroke="#C8443A" stroke-width="6"/>' },
  'beine:ritter': { pants: '#8E98A2', shoes: '#5B6670', legExtra: '<g fill="#C9D3DB" stroke="#2A2420" stroke-width="2"><path d="M40 152h16l-1 34H41z"/><path d="M64 152h16l-1 34H65z"/><path d="M41 166q7-6 14 0q-7 6-14 0zM65 166q7-6 14 0q-7 6-14 0z" fill="#E9EEF2"/></g><path class="gleam" d="M44 156v26M68 156v26" stroke="#FFFFFF" stroke-width="2.5" pathLength="100" stroke-dasharray="14 200" fill="none"/>' },
  'kopf:samurai': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M22 52q2-14 8-18h60q6 4 8 18l-12-6H34z" fill="#3A2A3A"/><path d="M28 38Q28 8 60 8Q92 8 92 38z" fill="#8E2A2A"/><path d="M28 34h64" stroke="#C9A227" stroke-width="3"/><path d="M60 30Q42 14 34 -4Q48 6 60 20Q72 6 86 -4Q78 14 60 30z" fill="#E0B23C"/><circle cx="60" cy="26" r="5" fill="#C9A227"/></g>' },
  'brust:samurai': { top: '#8E2A2A', sleeve: '#3A2A3A', chest: '<g stroke="#C9A227" stroke-width="2.5" fill="none"><path d="M38 104h44M38 116h44M39 128h42M40 140h40"/></g><path d="M52 96v50M68 96v50" stroke="#2A2420" stroke-width="1.5" stroke-dasharray="3 4"/>' },
  'beine:samurai': { pants: '#3A2E4A', shoes: '#2A2420', legL: 'M46 150Q42 170 44 188', legR: 'M74 150Q78 170 76 188', legExtra: '<g fill="#8E2A2A" stroke="#2A2420" stroke-width="2"><rect x="39" y="164" width="12" height="16" rx="2"/><rect x="69" y="164" width="12" height="16" rx="2"/></g>' },
  'kopf:astronaut': { helm: '<g><circle cx="60" cy="46" r="42" fill="#BFE6FF" opacity=".28" stroke="#E9EEF2" stroke-width="4"/><path d="M30 30q10-18 30-22" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M26 82q34 14 68 0" fill="none" stroke="#5B6670" stroke-width="6" stroke-linecap="round"/><circle cx="96" cy="20" r="3" fill="#E2643A" stroke="#2A2420" stroke-width="1.5"/></g>' },
  'kopf:weihnachtsmann': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M30 30Q44 -6 80 2Q100 8 104 26q-10-8-20-8Q90 28 90 30z" fill="#D02A3A"/><ellipse cx="60" cy="31" rx="34" ry="7" fill="#FFFDF5"/><circle cx="104" cy="28" r="7" fill="#FFFDF5"/></g>' },
  'brust:weihnachtsmann': { top: '#D02A3A', sleeve: '#D02A3A', chest: '<path d="M56 90h8v60h-8z" fill="#FFFDF5" stroke="#2A2420" stroke-width="2"/><path d="M36 128h48v9H36z" fill="#1E1E24" stroke="#2A2420" stroke-width="2"/><rect x="53" y="126" width="14" height="13" rx="2" fill="none" stroke="#E0B23C" stroke-width="3"/>' },
  'beine:weihnachtsmann': { pants: '#D02A3A', shoes: '#1E1E24', legExtra: '<g fill="#FFFDF5" stroke="#2A2420" stroke-width="2"><rect x="38" y="174" width="18" height="7" rx="3"/><rect x="64" y="174" width="18" height="7" rx="3"/></g>' },
  // v1.0.1 Goldene Hufe (Set Goldene Kuh) + Pharao-Set
  'beine:goldhufe': { pants: '#E0B23C', shoes: '#D99519', feet: 'kuhhuf', legExtra: '<g fill="none" stroke="#FFF3B0" stroke-width="2"><path d="M44 158v14M76 158v14"/></g><path d="M38 150h44" stroke="#FFE98A" stroke-width="3"/><g class="goldspark" fill="#FFF3B0"><path class="g1" d="M36 198l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/><path class="g2" d="M84 196l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/></g>' },
  'kopf:pharao': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><path d="M26 34Q26 4 60 4Q94 4 94 34L100 86H84L88 40H32L36 86H20z" fill="#F5C542"/><path d="M24 44h12M22 56h13M21 68h14M84 44h12M85 56h13M85 68h14M34 14q26-10 52 0M30 24q30-10 60 0" stroke="#1F4FA8" stroke-width="4" fill="none"/><path d="M28 34h64" stroke="#1F4FA8" stroke-width="5"/><path d="M56 22q4-10 8 0l-2 6h-4z" fill="#1F4FA8"/></g>' },
  'brust:pharao': { top: '#FFFDF5', sleeve: '#C8A27A', chest: '<path d="M36 92q24 22 48 0v10q-24 22-48 0z" fill="#F5C542" stroke="#2A2420" stroke-width="2"/><path d="M38 98q22 18 44 0" stroke="#1F4FA8" stroke-width="3" fill="none"/><path d="M40 104q20 14 40 0" stroke="#C8443A" stroke-width="2.5" fill="none"/>' },
  'beine:pharao': { pants: '#FFFDF5', shoes: '#C99B5A', legExtra: '<path d="M38 150h44l-4 16H42z" fill="#FFFDF5" stroke="#2A2420" stroke-width="2"/><path d="M56 150v16M64 150v16" stroke="#F5C542" stroke-width="3"/>' },
  // v1.6 neue Beine
  'beine:gummistiefel': { pants: '#4E6FA3', shoes: '#F5C542', feet: 'gummi' },
  'beine:cowboy': { pants: '#3D5A8A', shoes: '#8A5A2B', feet: 'cowboy', legExtra: '<path d="M38 150h44" stroke="#8A5A2B" stroke-width="5"/><rect x="54" y="146" width="12" height="9" rx="2" fill="#E0B23C" stroke="#2A2420" stroke-width="2"/>' },
  'beine:hoverboard': { ride: 'hoverboard' },
  'beine:moonboots': { pants: '#E9EEF2', shoes: '#E9EEF2', feet: 'moon' },
  'beine:jetpack': { pants: '#5B6670', shoes: '#2A2420', legExtra: '<path d="M36 146h48" stroke="#2A2420" stroke-width="4"/><g stroke="#2A2420" stroke-width="2.5"><rect x="14" y="112" width="15" height="36" rx="6" fill="#C9D3DB"/><rect x="91" y="112" width="15" height="36" rx="6" fill="#C9D3DB"/><path d="M29 140h8M83 140h8" stroke-width="4"/></g><path d="M16 120h11M93 120h11" stroke="#C8443A" stroke-width="3"/><g class="rkfire jet" transform="translate(21.5 148)"><path class="f1" d="M-7 0q7 28 14 0z" fill="#FF6A1C"/><path class="f2" d="M-4 0q4 17 8 0z" fill="#FFF8D8"/></g><g class="rkfire jet" transform="translate(98.5 148)"><path class="f1" d="M-7 0q7 28 14 0z" fill="#FF6A1C"/><path class="f2" d="M-4 0q4 17 8 0z" fill="#FFF8D8"/></g>' },
  'beine:lavastiefel': { pants: '#3A2A2A', shoes: '#2A2420', feet: 'lava', legExtra: '<path d="M44 156l4 8-3 6 4 8M74 158l-3 7 4 7-3 8" fill="none" stroke="#FF6A1C" stroke-width="2" class="lavaglow"/>' },
  // v2.25 Schmiede 2.0 (Alp Go): mythische Kleidung – nur aus 3 legendären Teilen desselben Platzes
  'kopf:kosmoskrone': { helm: '<g stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="60" cy="18" rx="44" ry="9" fill="none" stroke="#7CF0FF" stroke-width="3" opacity=".9"/><path d="M30 30l-6-28 18 14 18-22 18 22 18-14-6 28z" fill="#3B1C8C"/><path d="M34 26l-3-16 12 10 17-17 17 17 12-10-3 16z" fill="#7A4CFF" stroke="none" opacity=".75"/><circle cx="60" cy="10" r="5.5" fill="#FFE27A"/><circle cx="42" cy="20" r="3.5" fill="#FF3CE0"/><circle cx="78" cy="20" r="3.5" fill="#2BD2FF"/><path d="M18 8l2 4 4 1-4 2-2 4-2-4-4-2 4-1zM102 4l1.5 3 3 1-3 1.5-1.5 3-1.5-3-3-1.5 3-1z" fill="#FFF6B0" stroke="none"/></g>' },
  'brust:sternenmantel': { top: '#24175C', sleeve: '#1A1046', chest: '<path d="M60 90v62" stroke="#FFE27A" stroke-width="3"/><circle cx="60" cy="100" r="5" fill="#FF3CE0" stroke="#2A2420" stroke-width="2"/><g fill="#FFF6B0"><circle cx="44" cy="112" r="1.8"/><circle cx="74" cy="104" r="1.5"/><circle cx="50" cy="134" r="1.6"/><circle cx="72" cy="128" r="2"/><circle cx="40" cy="146" r="1.4"/><circle cx="80" cy="144" r="1.6"/></g><path d="M46 122q14-10 28 0" fill="none" stroke="#7CF0FF" stroke-width="2" opacity=".8"/>', back: '<path d="M32 92Q8 148 18 196H102Q112 148 88 92Z" fill="#3B1C8C" stroke="#2A2420" stroke-width="3"/><g fill="#FFF6B0"><circle cx="30" cy="150" r="2"/><circle cx="92" cy="170" r="2.2"/><circle cx="24" cy="182" r="1.6"/><circle cx="96" cy="128" r="1.6"/></g>' },
  'beine:kometenstiefel': { feet: 'duese', pants: '#2A1F5C', shoes: '#7A4CFF', legExtra: '<path d="M42 160l12 0M68 160l12 0" stroke="#FFE27A" stroke-width="3" stroke-linecap="round"/><g class="flame"><path d="M40 196q-2 10-8 16q10-2 12-12M80 196q2 10 8 16q-10-2-12-12" fill="#7CF0FF" stroke="#2BD2FF" stroke-width="2"/></g><g fill="#FFF6B0"><circle cx="30" cy="206" r="2"/><circle cx="90" cy="206" r="2"/></g>' },
  'beine:raketenstiefel': { feet: 'duese', pants: '#5B6670', shoes: '#E2643A', legExtra: '<g class="flame"><path d="M40 196q0 8-4 12q8-2 8-10M80 196q0 8 4 12q-8-2-8-10" fill="#F6B13A" stroke="#B74A27" stroke-width="2"/></g>' },
};

// Kiste-Inhalt: id → { slot, name, rarity }
export const BOX_ITEMS = {
  // Gewöhnlich
  'ding:gummihuhn': { slot: 'ding', name: 'Gummihuhn-Keule', rarity: 'gewoehnlich' },
  'ding:heugabel': { slot: 'ding', name: 'Heugabel', rarity: 'gewoehnlich' },
  'ding:melkeimer': { slot: 'ding', name: 'Melkeimer', rarity: 'gewoehnlich' },
  'ding:karotte': { slot: 'ding', name: 'Riesen-Karotte', rarity: 'gewoehnlich' },
  'brust:ringelshirt': { slot: 'brust', name: 'Ringelshirt', rarity: 'gewoehnlich' },
  'beine:jogginghose': { slot: 'beine', name: 'Jogginghose', rarity: 'gewoehnlich' },
  // Selten
  'ding:auktionshammer': { slot: 'ding', name: 'Auktionshammer', rarity: 'selten' },
  'ding:kuhglocke': { slot: 'ding', name: 'Kuhglocke', rarity: 'selten' },
  'ding:lasso': { slot: 'ding', name: 'Lasso', rarity: 'selten' },
  'brust:holzfaeller': { slot: 'brust', name: 'Holzfäller-Hemd', rarity: 'gewoehnlich' },
  'beine:latzhose': { slot: 'beine', name: 'Latzhose', rarity: 'selten' },
  'design-casino': { slot: 'design', name: 'Spielfeld „Casino“', rarity: 'selten' },
  'design-bauernhof': { slot: 'design', name: 'Spielfeld „Bauernhof“', rarity: 'selten' },
  // Episch
  'ding:goldhammer': { slot: 'ding', name: 'Goldener Auktionshammer', rarity: 'episch' },
  'ding:geldkoffer': { slot: 'ding', name: 'Geldkoffer', rarity: 'episch' },
  'ding:gurkensaebel': { slot: 'ding', name: 'Gurken-Säbel', rarity: 'episch' },
  'brust:smoking': { slot: 'brust', name: 'Smoking', rarity: 'episch' },
  'beine:kuhfleck': { slot: 'beine', name: 'Kuhfleck-Hose', rarity: 'episch' },
  'brust:astronaut': { slot: 'brust', name: 'Raumanzug', rarity: 'episch' },
  'beine:astronaut': { slot: 'beine', name: 'Raumanzug-Hose', rarity: 'episch' },
  'design-ozean': { slot: 'design', name: 'Spielfeld „Ozean“', rarity: 'episch' },
  'design-strand': { slot: 'design', name: 'Spielfeld „Strand“', rarity: 'episch' },
  // Legendär
  'ding:donnerhammer': { slot: 'ding', name: 'Donnerhammer des Viehhändlers', rarity: 'legendaer' },
  'ding:kristallglocke': { slot: 'ding', name: 'Kristall-Kuhglocke', rarity: 'legendaer' },
  'brust:goldruestung': { slot: 'brust', name: 'Goldrüstung', rarity: 'legendaer' },
  'beine:raketenstiefel': { slot: 'beine', name: 'Raketenstiefel', rarity: 'legendaer' },
  'kopf:goldkuh': { slot: 'kopf', name: 'Goldene Kuh', rarity: 'legendaer', head: 'kuh-kaiser', tint: 'gold' },
  // v0.92 Untergründe (Fach Beine): die Figur steht/fährt auf etwas
  'beine:rollschuhe': { slot: 'beine', name: 'Rollschuhe', rarity: 'gewoehnlich' },
  'beine:stelzen': { slot: 'beine', name: 'Sprungstelzen', rarity: 'gewoehnlich' },
  // v2.1 neue Kisten-Sets (Alp 29.11.)
  'kopf:rennmaus': { slot: 'kopf', name: 'Rennfahrer-Maus', rarity: 'episch', head: 'rennmaus' },
  'brust:rennanzug': { slot: 'brust', name: 'Rennanzug', rarity: 'episch' },
  'beine:rennauto': { slot: 'beine', name: 'Rennauto', rarity: 'episch' },
  'kopf:bergziege': { slot: 'kopf', name: 'Bergziege', rarity: 'selten', head: 'bergziege' },
  'brust:kletterweste': { slot: 'brust', name: 'Kletterweste', rarity: 'selten' },
  'beine:bergschuhe': { slot: 'beine', name: 'Bergschuhe', rarity: 'selten' },
  'kopf:djfrosch': { slot: 'kopf', name: 'DJ-Frosch', rarity: 'legendaer', head: 'dj-frosch' },
  'brust:hawaiihemd': { slot: 'brust', name: 'Hawaiihemd', rarity: 'legendaer' },
  'beine:plateauschuhe': { slot: 'beine', name: 'Plateauschuhe', rarity: 'legendaer' },
  'beine:bobbycar': { slot: 'beine', name: 'Bobbycar', rarity: 'selten' },
  'beine:einrad': { slot: 'beine', name: 'Einrad', rarity: 'gewoehnlich' },
  'beine:skateboard': { slot: 'beine', name: 'Skateboard', rarity: 'selten' },
  'beine:traktor': { slot: 'beine', name: 'Mini-Traktor', rarity: 'episch' },
  'beine:wolke': { slot: 'beine', name: 'Wolke 7', rarity: 'legendaer' },
  // v1.4 neue Gegenstände
  'ding:fliegenklatsche': { slot: 'ding', name: 'Fliegenklatsche', rarity: 'gewoehnlich' },
  'ding:kochloeffel': { slot: 'ding', name: 'Kochlöffel', rarity: 'gewoehnlich' },
  'ding:regenschirm': { slot: 'ding', name: 'Regenschirm', rarity: 'gewoehnlich' },
  'ding:baguette': { slot: 'ding', name: 'Baguette', rarity: 'gewoehnlich' },
  'ding:trompete': { slot: 'ding', name: 'Trompete', rarity: 'selten' },
  'ding:zauberstab': { slot: 'ding', name: 'Zauberstab', rarity: 'selten' },
  'ding:steinschleuder': { slot: 'ding', name: 'Steinschleuder', rarity: 'selten' },
  'ding:fernrohr': { slot: 'ding', name: 'Fernrohr', rarity: 'selten' },
  'ding:dreizack': { slot: 'ding', name: 'Dreizack', rarity: 'episch' },
  'ding:egitarre': { slot: 'ding', name: 'E-Gitarre', rarity: 'episch' },
  'ding:lasersaebel': { slot: 'ding', name: 'Laser-Säbel', rarity: 'episch' },
  'ding:bumerang': { slot: 'ding', name: 'Bumerang', rarity: 'episch' },
  'ding:koenigszepter': { slot: 'ding', name: 'Königszepter', rarity: 'legendaer' },
  'ding:drachenaxt': { slot: 'ding', name: 'Drachenaxt', rarity: 'legendaer' },
  'ding:sternenbogen': { slot: 'ding', name: 'Sternenbogen', rarity: 'legendaer' },
  'ding:sense': { slot: 'ding', name: 'Goldene Sense', rarity: 'legendaer' },
  // Mythisch – nur aus der Schmiede (2× derselbe legendäre Gegenstand), nicht in der Kiste
  'ding:regenbogenklinge': { slot: 'ding', name: 'Regenbogen-Klinge', rarity: 'mythisch', forge: true },
  'ding:kosmoshammer': { slot: 'ding', name: 'Kosmos-Hammer', rarity: 'mythisch', forge: true },
  'ding:einhornlanze': { slot: 'ding', name: 'Einhorn-Lanze', rarity: 'mythisch', forge: true },
  // v0.92 Waffen-Stufen
  'ding:holzschwert': { slot: 'ding', name: 'Holzschwert', rarity: 'gewoehnlich' },
  'ding:eisenschwert': { slot: 'ding', name: 'Eisenschwert', rarity: 'selten' },
  'ding:lanze': { slot: 'ding', name: 'Turnierlanze', rarity: 'selten' },
  'ding:kristallschwert': { slot: 'ding', name: 'Kristallschwert', rarity: 'episch' },
  'ding:katana': { slot: 'ding', name: 'Katana', rarity: 'episch' },
  'ding:flammenschwert': { slot: 'ding', name: 'Flammenschwert', rarity: 'legendaer' },
  // v2.18.4 (Alp Go): Laser-Säbel in 4 weiteren Farben
  'ding:laser-rot': { slot: 'ding', name: 'Laser-Säbel Rot', rarity: 'episch' },
  'ding:laser-gruen': { slot: 'ding', name: 'Laser-Säbel Grün', rarity: 'episch' },
  'ding:laser-lila': { slot: 'ding', name: 'Laser-Säbel Lila', rarity: 'legendaer' },
  'ding:laser-gold': { slot: 'ding', name: 'Laser-Säbel Gold', rarity: 'legendaer' },
  // v2.18 (Alp): Zweihand-Waffen – je Hand ein Teil
  'ding:ritterwacht': { slot: 'ding', name: 'Schwert & Schild', rarity: 'legendaer' },
  'ding:zwillingsklingen': { slot: 'ding', name: 'Zwillingsklingen', rarity: 'legendaer' },
  'ding:zwillingsaexte': { slot: 'ding', name: 'Zwillingsäxte', rarity: 'legendaer' },
  'ding:schattendolche': { slot: 'ding', name: 'Schattendolche', rarity: 'legendaer' },
  'ding:bauernkrieger': { slot: 'ding', name: 'Dreschflegel & Schild', rarity: 'legendaer' },
  'ding:sternenklingen': { slot: 'ding', name: 'Sternenklingen', rarity: 'mythisch', forge: true },
  'ding:drachenwacht': { slot: 'ding', name: 'Drachenschwert & Schild', rarity: 'mythisch', forge: true },
  // v2.25 Schmiede 2.0: neue mythische Teile (nur aus der Schmiede)
  'ding:galaxielaser': { slot: 'ding', name: 'Galaxie-Doppellaser', rarity: 'mythisch', forge: true },
  'kopf:kosmoskrone': { slot: 'kopf', name: 'Kosmos-Krone', rarity: 'mythisch', forge: true },
  'brust:sternenmantel': { slot: 'brust', name: 'Sternenmantel', rarity: 'mythisch', forge: true },
  'beine:kometenstiefel': { slot: 'beine', name: 'Kometenstiefel', rarity: 'mythisch', forge: true },
  // v0.92 Rüstungs-Sets (Kopf + Brust + Beine desselben Sets → Set-Effekt); month = nur in diesem Monat in der Kiste
  'kopf:cowboyhut': { slot: 'kopf', name: 'Cowboyhut', rarity: 'gewoehnlich', head: 'alp-quasselt' },
  'kopf:kochmuetze': { slot: 'kopf', name: 'Kochmütze', rarity: 'gewoehnlich', head: 'spar-schwein' },
  'kopf:taucherbrille': { slot: 'kopf', name: 'Taucherbrille', rarity: 'selten', head: 'quengel-nila' },
  'kopf:partyhut': { slot: 'kopf', name: 'Partyhut', rarity: 'gewoehnlich', head: 'disco-kuh' },
  'kopf:wikinger': { slot: 'kopf', name: 'Wikingerhelm', rarity: 'episch', head: 'mr-passt-schon' },
  'kopf:krone': { slot: 'kopf', name: 'Krone', rarity: 'episch', head: 'turn-linda' },
  'kopf:heiligenschein': { slot: 'kopf', name: 'Heiligenschein', rarity: 'legendaer', head: 'piraten-papagei' },
  'kopf:hoerner': { slot: 'kopf', name: 'Teufelshörner', rarity: 'legendaer', head: 'boersen-gauner' },
  'kopf:ritter': { slot: 'kopf', name: 'Ritterhelm', rarity: 'selten', head: 'bennet-verletzt' },
  'brust:ritter': { slot: 'brust', name: 'Ritter-Wappenrock', rarity: 'selten' },
  'beine:ritter': { slot: 'beine', name: 'Ritter-Beinschienen', rarity: 'selten' },
  'kopf:samurai': { slot: 'kopf', name: 'Samurai-Helm', rarity: 'episch', head: 'klimmzug-mina' },
  'brust:samurai': { slot: 'brust', name: 'Samurai-Rüstung', rarity: 'episch' },
  'beine:samurai': { slot: 'beine', name: 'Samurai-Hakama', rarity: 'episch' },
  'kopf:astronaut': { slot: 'kopf', name: 'Raumhelm', rarity: 'legendaer', head: 'noergler' },
  'beine:goldhufe': { slot: 'beine', name: 'Goldene Hufe', rarity: 'legendaer' },
  'beine:gummistiefel': { slot: 'beine', name: 'Gummistiefel', rarity: 'gewoehnlich' },
  'beine:cowboy': { slot: 'beine', name: 'Cowboystiefel', rarity: 'selten' },
  'beine:hoverboard': { slot: 'beine', name: 'Hoverboard', rarity: 'episch' },
  'beine:moonboots': { slot: 'beine', name: 'Moonboots', rarity: 'episch' },
  'beine:jetpack': { slot: 'beine', name: 'Jetpack-Hose', rarity: 'legendaer' },
  'beine:lavastiefel': { slot: 'beine', name: 'Lava-Stiefel', rarity: 'legendaer' },
  'kopf:pharao': { slot: 'kopf', name: 'Pharaonen-Haube', rarity: 'legendaer', head: 'mogli-schielt' },
  'brust:pharao': { slot: 'brust', name: 'Pharaonen-Kragen', rarity: 'legendaer' },
  'beine:pharao': { slot: 'beine', name: 'Pharaonen-Schurz', rarity: 'legendaer' },
  'kopf:weihnachtsmann': { slot: 'kopf', name: 'Weihnachtsmütze', rarity: 'episch', head: 'opa-ratte', month: 12 },
  'brust:weihnachtsmann': { slot: 'brust', name: 'Weihnachtsmantel', rarity: 'episch', month: 12 },
  'beine:weihnachtsmann': { slot: 'beine', name: 'Weihnachtsstiefel', rarity: 'episch', month: 12 },
  'design-winter': { slot: 'design', name: 'Spielfeld „Winter“', rarity: 'legendaer' },
};

// Set-Effekt je Avatar (alle 3 Teile desselben Avatars an) – v0.92: große gezeichnete Effekte hinter/vor der Figur
// Typen: feuer (Flammenwand), stink (Wolke + Fliegen), disco (Kugel + Lichtkegel), blitz (Bögen), geld (Regen + Haufen), glanz (Strahlen + Funkeln),
// sakura (Blütenblätter), sterne (Sternenhimmel), schnee (Flocken)
export const SET_FX = {
  noergler: { fx: 'stink', c: '#8DBF3C', name: 'Stinkwolke' },
  'opa-ratte': { fx: 'kaese', c: '#E0C04A', name: 'Käse-Mief' },
  'business-huhn': { fx: 'aktien', c: '#7FBF6E', name: 'Bonus-Regen' },
  'spar-schwein': { fx: 'geld', c: '#F2C94C', name: 'Münzregen' },
  'boersen-gauner': { fx: 'gauner', c: '#7FBF6E', name: 'Geldscheine' },
  'disco-kuh': { fx: 'disco', c: '#C86BFF', name: 'Disco-Fieber' },
  'raketen-esel': { fx: 'rakete', c: '#FF9A2E', name: 'Raketenglut' },
  'piraten-papagei': { fx: 'wellen', c: '#4FB0E0', name: 'Meeresgischt' },
  daemonenritter: { fx: 'feuer', c: '#FF4A1C', name: 'Höllenfeuer' },
  'cyborg-hahn': { fx: 'blitz', c: '#57F5F1', name: 'Stromschlag' },
  'kuh-kaiser': { fx: 'glanz', c: '#FFD34E', name: 'Kaiserlicher Glanz' },
  'bennet-verletzt': { fx: 'kopfweh', c: '#FFE98A', name: 'Sternchen' },
  'nico-schreit': { fx: 'schall', c: '#FF7AA8', name: 'Schallwellen' },
  'alp-quasselt': { fx: 'blabla', c: '#9AA9C4', name: 'Bla-Bla-Wolke' },
  'mr-passt-schon': { fx: 'chill', c: '#7FD3F0', name: 'Passt-schon-Aura' },
  'mama-sports': { fx: 'power', c: '#FF5C8A', name: 'Power' },
  'dumme-kuh': { fx: 'herzen', c: '#FF8AC2', name: 'Dumme Herzchen' },
  'dickes-huhn': { fx: 'wasser', c: '#7FD3F0', name: 'Planschwasser' },
  'bontje-lebkuchen': { fx: 'zucker', c: '#FF7A5C', name: 'Zuckerglitzer' },
  'schmatz-zwillinge': { fx: 'kruemel', c: '#F7C34D', name: 'Krümelregen' },
  'nacht-gohan': { fx: 'aura', c: '#FFD34E', name: 'Kampfaura' },
  'mogli-schielt': { fx: 'spirale', c: '#B8A6FF', name: 'Schwindel' },
  'dicker-gojo': { fx: 'kugeln', c: '#5C8CFF', name: 'Blaue Aura' },
  'klimmzug-mina': { fx: 'gym', c: '#3FA34D', name: 'Wiederholungen' },
  'turn-linda': { fx: 'band', c: '#FF5C8A', name: 'Turnband' },
  'quengel-nila': { fx: 'quengel', c: '#7FD3F0', name: 'Quengelwolke' },
  rennmaus: { fx: 'rennen', c: '#E23B3B', name: 'Zielflagge' },
  bergziege: { fx: 'gipfel', c: '#7FD3F0', name: 'Gipfelsturm' },
  djfrosch: { fx: 'dj', c: '#B57BFF', name: 'Party' },
  // Rüstungs-Sets
  ritter: { fx: 'glanz', c: '#E9EEF2', name: 'Ritterglanz' },
  samurai: { fx: 'sakura', c: '#FFB7D0', name: 'Kirschblüten' },
  astronaut: { fx: 'sterne', c: '#B8A6FF', name: 'Sternenstaub' },
  weihnachtsmann: { fx: 'schnee', c: '#FFFFFF', name: 'Schneegestöber' },
  goldkuh: { fx: 'goldkuh', c: '#F5C542', name: 'Goldregen' },
  pharao: { fx: 'sonne', c: '#FFD86B', name: 'Sonnenkönig' },
};
const fxc = (set) => (SET_FX[set] || {}).c || '#FFD34E';
// Hinter der Figur (viewBox 0 0 120 200, Überstand erlaubt)
export function fxBack(fx, set) {
  if (!fx) return '';
  const c = fxc(set);
  switch (fx) {
    case 'feuer': return `<g class="fxb fx-fire" style="--fc:${c}"><ellipse cx="60" cy="196" rx="62" ry="9" fill="${c}" opacity=".6"/>
      <path class="fl f1" d="M-14 198C-22 150 -2 128 -8 84c18 20 16 38 24 44C12 92 22 60 14 20c24 30 28 60 26 84 6-30 18-52 14-96 28 34 30 72 24 100 8-22 20-36 18-70 26 36 26 70 18 96 8-10 14-24 20-40 14 34 8 74-6 104z" fill="${c}"/>
      <path class="fl f2" d="M-2 198c-6-36 8-52 4-80 14 16 14 30 18 34 0-28 10-48 6-78 18 26 20 52 18 74 6-20 14-34 12-62 20 28 20 56 14 78 6-10 12-20 14-34 12 26 8 52-2 68z" fill="#FFB02E"/>
      <path class="fl f3" d="M20 198c-4-24 6-34 4-52 10 10 10 20 12 22 0-18 6-30 4-50 12 18 14 34 12 48 4-12 8-20 8-38 12 20 12 38 6 52 4-6 8-14 10-22 8 18 4 32-2 42z" fill="#FFE27A"/>
      <g class="sparks" fill="#FFE27A"><circle cx="0" cy="60" r="2.4"/><circle cx="118" cy="40" r="2.8"/><circle cx="60" cy="0" r="2"/><circle cx="106" cy="100" r="1.8"/></g></g>`;
    case 'stink': return `<g class="fxb fx-stink" style="--fc:${c}"><g class="cl" fill="${c}" opacity=".5"><circle cx="20" cy="150" r="22"/><circle cx="100" cy="140" r="20"/><circle cx="14" cy="110" r="16"/><circle cx="108" cy="104" r="15"/><circle cx="60" cy="186" r="26"/></g>
      <g class="cl c2" fill="${c}" opacity=".35"><circle cx="30" cy="70" r="14"/><circle cx="94" cy="66" r="12"/></g>
      <path class="wave" d="M18 92q6-10 0-20t0-20M102 90q6-10 0-20t0-20M60 26q6-10 0-20" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>`;
    case 'disco': return `<g class="fxb fx-disco"><g class="beams" opacity=".55"><path d="M60 -8L-20 200H20z" fill="#FF5C8A"/><path d="M60 -8L40 200H80z" fill="#F5D75B"/><path d="M60 -8L100 200H140z" fill="#5BC0EB"/><path d="M60 -8L10 200H-10z" fill="${c}"/></g>
      <ellipse cx="60" cy="196" rx="54" ry="8" fill="${c}" opacity=".5" class="floor"/></g>`;
    case 'blitz': return `<g class="fxb fx-bolt" style="--fc:${c}"><circle cx="60" cy="110" r="64" fill="${c}" opacity=".18" class="halo"/><ellipse cx="60" cy="196" rx="50" ry="7" fill="${c}" opacity=".45"/></g>`;
    case 'geld': return `<g class="fxb fx-money"><g class="pile"><ellipse cx="22" cy="196" rx="18" ry="6" fill="#C9A227" stroke="#2A2420" stroke-width="2"/><ellipse cx="22" cy="191" rx="14" ry="5" fill="#F2C94C" stroke="#2A2420" stroke-width="2"/><ellipse cx="98" cy="196" rx="16" ry="6" fill="#C9A227" stroke="#2A2420" stroke-width="2"/><rect x="88" y="186" width="18" height="9" rx="1.5" fill="${c}" stroke="#2A2420" stroke-width="1.5" transform="rotate(-8 97 190)"/></g></g>`;
    case 'sakura': return `<g class="fxb fx-sakura"><path d="M-6 40q30-10 50 6M126 60q-30-12-46 4" stroke="#5B3A2E" stroke-width="4" fill="none" stroke-linecap="round"/>${[[4, 38], [22, 42], [36, 44], [118, 58], [100, 56], [86, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="#E07AA0" stroke-width="1.2"/>`).join('')}</g>`;
    case 'sterne': return `<g class="fxb fx-stars">${[[14, 70], [100, 50], [28, 150], [106, 140], [60, 30], [84, 176], [20, 110]].map(([x, y], k) => `<circle class="st s${k % 3}" cx="${x}" cy="${y}" r="${1.4 + (k % 3) * .6}" fill="#FFFFFF"/>`).join('')}<path d="M92 22a10 10 0 1 0 8 14a8 8 0 1 1-8-14z" fill="#FFE98A"/></g>`;
    case 'schnee': return `<g class="fxb fx-snow"><path d="M-4 200q20-12 40-4t44-2t44 6v4H-4z" fill="#FFFFFF" stroke="#BFD3E0" stroke-width="2"/></g>`;
    // v2.1 Effekte der neuen Sets
    case 'rennen': return `<g class="fxb fx-race"><circle cx="60" cy="110" r="66" fill="#FFFFFF" opacity=".1"/><path class="track" d="M-10 214h140" stroke="#2A2420" stroke-width="8" stroke-dasharray="14 10" opacity=".55"/><g class="flag" transform="translate(4 60)"><path d="M0 0v70" stroke="#2A2420" stroke-width="3"/><g class="cloth">${[0, 1, 2, 3].map((x) => [0, 1, 2].map((y) => `<rect x="${2 + x * 7}" y="${y * 7}" width="7" height="7" fill="${(x + y) % 2 ? '#FFFFFF' : '#2A2420'}"/>`).join('')).join('')}</g></g></g>`;
    case 'gipfel': return `<g class="fxb fx-peak"><path d="M-14 200L26 110L46 140L70 90L120 200z" fill="#8A9BAA" stroke="#2A2420" stroke-width="2" stroke-linejoin="round" opacity=".85"/><path d="M26 110l-8 18 8-4 8 6zM70 90l-10 22 10-6 10 8z" fill="#FFFFFF"/><g transform="translate(70 66)"><path d="M0 24V0M-7 7h14" stroke="#2A2420" stroke-width="3"/></g></g>`;
    case 'dj': return `<g class="fxb fx-dj">${[0, 1, 2, 3].map((k) => `<path class="beam b${k}" d="M60 -20L${-10 + k * 46} 210L${10 + k * 46} 210z" fill="${['#FF5C8A', '#7CF0FF', '#F5E642', '#5BE37D'][k]}" opacity=".22"/>`).join('')}</g>`;
    // v1.9 neue Figuren
    case 'gym': return `<g class="fxb fx-gym"><circle cx="60" cy="110" r="64" fill="${c}" opacity=".18"/>${[0, 1, 2].map((k) => `<circle class="chalk c${k}" cx="${[14, 104, 60][k]}" cy="56" r="10" fill="#FFFFFF" opacity=".6"/>`).join('')}</g>`;
    case 'band': return `<g class="fxb fx-band"><path class="rib" d="M-6 150q20-40 40-10t40-10t40-30t20-20" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" pathLength="100"/><path class="rib r2" d="M-6 60q24 30 44 0t40 10t44-20" fill="none" stroke="#F5E642" stroke-width="4" stroke-linecap="round" pathLength="100"/></g>`;
    case 'quengel': return `<g class="fxb fx-whine"><g class="cloud" transform="translate(30 -30)"><path d="M6 24q-8-12 6-16q2-12 16-10q8-10 22-2q14-4 16 10q12 4 4 18z" fill="#9AA3AA" stroke="#2A2420" stroke-width="2.5" stroke-linejoin="round"/></g></g>`;
    // v1.8 eigene Effekte (bisher geteilt: Geldregen, Feuer, Blitz, Disco, Stinkwolke)
    case 'goldkuh': return `<g class="fxb fx-gold"><circle cx="60" cy="100" r="66" fill="none" stroke="#FFF6C8" stroke-width="2" stroke-dasharray="3 9" opacity=".8" class="ringg"/>${[[2, 168], [16, 180], [94, 172], [106, 184]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 10l4-10h14l4 10z" fill="#F5C542" stroke="#2A2420" stroke-width="2" stroke-linejoin="round"/><path d="M5 3h8" stroke="#FFF6C8" stroke-width="2"/></g>`).join('')}</g>`;
    case 'aktien': return `<g class="fxb fx-stock"><rect x="-6" y="40" width="132" height="150" rx="12" fill="#0E2A1E" opacity=".45"/><g stroke="#7FBF6E" stroke-width="1" opacity=".35">${[70, 100, 130, 160].map((y) => `<path d="M-6 ${y}h132"/>`).join('')}</g><path class="line" d="M-4 170L16 150L30 160L48 120L62 132L80 86L96 98L118 50" fill="none" stroke="#5BE37D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="100"/><path d="M106 48l14 0-2 14" fill="none" stroke="#5BE37D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="arrow"/></g>`;
    case 'gauner': return `<g class="fxb fx-crook"><ellipse cx="60" cy="196" rx="54" ry="8" fill="#000" opacity=".35"/><path class="spot" d="M40 -20h40l34 216H6z" fill="#FFF6C8" opacity=".22"/><g class="case" transform="translate(84 160)"><rect x="0" y="6" width="34" height="24" rx="4" fill="#5B3A1E" stroke="#2A2420" stroke-width="2"/><path d="M11 6v-4h12v4" fill="none" stroke="#2A2420" stroke-width="2"/><path d="M2 8l-6-10M10 6l-2-12M24 6l4-12" stroke="#7FBF6E" stroke-width="5" stroke-linecap="round"/></g></g>`;
    case 'rakete': return `<g class="fxb fx-rocket"><g stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".55">${[[0, 40, 0], [108, 70, 1], [10, 120, 2], [100, 150, 3]].map(([x, y, k]) => `<path class="speed sp${k}" d="M${x} ${y}h14"/>`).join('')}</g>${[[30, 0], [60, 1], [90, 2]].map(([x, k]) => `<circle class="puff p${k}" cx="${x}" cy="196" r="12" fill="#D9DEE4" stroke="#2A2420" stroke-width="1.5"/>`).join('')}</g>`;
    case 'aura': return `<g class="fxb fx-aura"><g class="spk"><path d="M60 -6L70 30L86 4L84 44L110 30L94 70L120 74L96 100L116 124L90 128L104 160L76 150L74 196H46L44 150L16 160L30 128L4 124L24 100L0 74L26 70L10 30L36 44L34 4L50 30z" fill="#FFE27A" opacity=".55"/><path d="M60 14L66 40L80 22L78 52L98 46L86 76L104 82L86 100L100 118L80 120L88 146L70 138L68 190H52L50 138L32 146L40 120L20 118L34 100L16 82L34 76L22 46L42 52L40 22L54 40z" fill="#FFF6C8" opacity=".55"/></g>${[[14, 0], [104, 1], [36, 2], [86, 3]].map(([x, k]) => `<path class="rock r${k}" d="M${x} 190l6-6 8 2 2 7-8 4z" fill="#8A8F96" stroke="#2A2420" stroke-width="1.5"/>`).join('')}</g>`;
    case 'power': return `<g class="fxb fx-power">${[0, 1, 2].map((k) => `<circle class="ring r${k}" cx="60" cy="110" r="44" fill="none" stroke="${c}" stroke-width="4"/>`).join('')}<g class="bell" transform="translate(-2 176)"><rect x="0" y="4" width="8" height="16" rx="2" fill="#2A2420"/><rect x="8" y="10" width="20" height="4" fill="#9AA3AA" stroke="#2A2420" stroke-width="1"/><rect x="28" y="4" width="8" height="16" rx="2" fill="#2A2420"/></g></g>`;
    case 'herzen': return `<g class="fxb fx-hearts"><path class="bigh" d="M60 176C10 136 6 96 30 80c14-9 26-2 30 10c4-12 16-19 30-10c24 16 20 56-30 96z" fill="${c}" opacity=".35"/></g>`;
    case 'zucker': return `<g class="fxb fx-candy"><g class="lolli" transform="translate(102 120)"><path d="M6 14v66" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><circle cx="6" cy="6" r="14" fill="#FF7A5C" stroke="#2A2420" stroke-width="2"/><path d="M6 6m0-8a8 8 0 1 1-8 8a4 4 0 1 1 4 4" fill="none" stroke="#FFF" stroke-width="2.5"/></g></g>`;
    case 'kruemel': return `<g class="fxb fx-crumbs"><ellipse cx="60" cy="194" rx="58" ry="8" fill="#C98B4A" opacity=".55"/>${[[6, 184], [96, 186]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle cx="9" cy="0" r="10" fill="#D9A15B" stroke="#2A2420" stroke-width="2"/><circle cx="6" cy="-3" r="2" fill="#5B3A1E"/><circle cx="12" cy="2" r="2" fill="#5B3A1E"/><path d="M17 -6l4-3" stroke="#2A2420" stroke-width="2"/></g>`).join('')}</g>`;
    case 'kugeln': return `<g class="fxb fx-orbs"><circle cx="60" cy="100" r="54" fill="none" stroke="#5C8CFF" stroke-width="2" opacity=".5" stroke-dasharray="4 6" class="ringd"/></g>`;
    case 'kaese': return `<g class="fxb fx-cheese"><circle cx="60" cy="110" r="66" fill="${c}" opacity=".22"/>${[[-4, 162, 0], [92, 154, 1]].map(([x, y, k]) => `<g transform="translate(${x} ${y})"><g class="wedge w${k}"><path d="M0 30L32 0L34 30z" fill="#F5D04A" stroke="#2A2420" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="20" r="3" fill="#D9AE2A"/><circle cx="28" cy="10" r="2" fill="#D9AE2A"/></g></g>`).join('')}<g class="mief" fill="none" stroke="#B9C24A" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M14 150q-6-10 0-18t0-18"/><path d="M106 140q6-10 0-18t0-18"/></g></g>`;
    case 'blabla': return `<g class="fxb fx-blabla"></g>`;
    // v1.7.1 eigene Effekte je Figur (statt alle denselben Strahlenkranz)
    case 'wellen': return `<g class="fxb fx-waves"><circle cx="60" cy="80" r="60" fill="#BFE6FF" opacity=".18"/><g class="wv w0"><path d="M-60 176q15-14 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0v30h-240z" fill="#3B9AD9" stroke="#2A2420" stroke-width="2"/></g><g class="wv w1"><path d="M-60 188q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0v20h-240z" fill="#7FD3F0" stroke="#2A2420" stroke-width="2"/></g><g class="ship" transform="translate(92 140)"><path d="M0 22h30l-6 10H6z" fill="#8A5A2B" stroke="#2A2420" stroke-width="2"/><path d="M15 22V0" stroke="#2A2420" stroke-width="2"/><path d="M15 2l12 14H15z" fill="#FFFFFF" stroke="#2A2420" stroke-width="1.5"/><path d="M15 2l-8 4 8 4" fill="#2A2420"/></g></g>`;
    case 'sonne': return `<g class="fxb fx-sun"><g class="pyr" fill="#D9A441" stroke="#2A2420" stroke-width="2" stroke-linejoin="round" opacity=".85"><path d="M-14 198l26-40 26 40z"/><path d="M96 198l22-34 22 34z"/><path d="M12 158l4 40M118 164l-6 34" stroke="#B07D2A"/></g>
      <g transform="translate(0 58)"><g class="disk"><circle cx="60" cy="40" r="62" fill="#FFD86B" opacity=".35"/><circle cx="60" cy="40" r="46" fill="#FFC23A" opacity=".6" class="glow"/><g class="wing" fill="#3B82F6" stroke="#2A2420" stroke-width="2" stroke-linejoin="round"><path d="M38 40q-26-10-52-4q20 6 24 10q-14 2-20 8q22-2 48-6z"/><path d="M82 40q26-10 52-4q-20 6-24 10q14 2 20 8q-22-2-48-6z"/></g><circle cx="60" cy="40" r="20" fill="#F5C542" stroke="#2A2420" stroke-width="2.5"/><circle cx="60" cy="40" r="12" fill="#FFE98A"/></g></g></g>`;
    case 'kopfweh': return `<g class="fxb fx-ouch"><circle cx="60" cy="46" r="46" fill="#FFE98A" opacity=".2" class="glow"/><g class="pfl" stroke="#2A2420" stroke-width="2"><g transform="rotate(-25 14 150)"><rect x="0" y="144" width="28" height="11" rx="5" fill="#F3C9A0"/><rect x="10" y="144" width="8" height="11" fill="#E8B48A"/></g><g transform="rotate(30 106 120)"><rect x="92" y="114" width="28" height="11" rx="5" fill="#F3C9A0"/><rect x="102" y="114" width="8" height="11" fill="#E8B48A"/></g></g></g>`;
    case 'schall': return `<g class="fxb fx-sound" fill="none" stroke="${c}" stroke-linecap="round">${[0, 1, 2, 3].map((k) => `<path class="arc a${k}" d="M84 22q20 22 0 46" stroke-width="5"/><path class="arc a${k}" d="M36 22q-20 22 0 46" stroke-width="5"/>`).join('')}</g>`;
    case 'chill': return `<g class="fxb fx-chill"><circle cx="60" cy="110" r="70" fill="${c}" opacity=".14"/>${[0, 1, 2].map((k) => `<circle class="ring r${k}" cx="60" cy="110" r="40" fill="none" stroke="${c}" stroke-width="3"/>`).join('')}<path d="M-10 186h140" stroke="#F5E6A8" stroke-width="10" stroke-linecap="round" opacity=".7"/><g class="palm" transform="translate(110 104)"><path d="M0 84q-4-40 4-80" stroke="#8A5A2B" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 4q-26-6-34 10M4 4q-14-18-30-14M4 4q18-14 30-6M4 4q20 4 26 20" stroke="#3FA34D" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`;
    case 'wasser': return `<g class="fxb fx-water"><ellipse cx="60" cy="190" rx="66" ry="14" fill="#7FD3F0" opacity=".75"/><ellipse cx="60" cy="190" rx="66" ry="14" fill="none" stroke="#2A2420" stroke-width="2"/>${[0, 1, 2].map((k) => `<ellipse class="rip p${k}" cx="60" cy="190" rx="30" ry="6" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>`).join('')}<g class="duck" transform="translate(6 168)"><path d="M0 14q2 10 16 10q14 0 14-10q-6 2-10-2q4-12-6-12q-10 0-6 10q-4 4-8 4z" fill="#F5E642" stroke="#2A2420" stroke-width="2" stroke-linejoin="round"/><path d="M2 6l-6 2 6 2" fill="#FF8A1C" stroke="#2A2420" stroke-width="1.5"/></g></g>`;
    case 'spirale': return `<g class="fxb fx-spiral"><g class="sp"><circle cx="60" cy="90" r="78" fill="${c}" opacity=".18"/><path d="M60 90m0-6a6 6 0 1 1-6 6a14 14 0 1 1 14 14a24 24 0 1 1-24-24a36 36 0 1 1 36 36a50 50 0 1 1-50-50a66 66 0 1 1 66 66" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity=".7"/></g></g>`;
    case 'glanz': return `<g class="fxb fx-shine" style="--fc:${c}"><g class="rays" opacity=".38">${Array.from({ length: 12 }, (_, k) => `<path d="M60 100L${(60 + 86 * Math.cos(k * Math.PI / 6 - 0.11)).toFixed(1)} ${(100 + 96 * Math.sin(k * Math.PI / 6 - 0.11)).toFixed(1)}L${(60 + 86 * Math.cos(k * Math.PI / 6 + 0.11)).toFixed(1)} ${(100 + 96 * Math.sin(k * Math.PI / 6 + 0.11)).toFixed(1)}z" fill="${c}"/>`).join('')}</g></g>`;
    default: return '';
  }
}
// Vor der Figur (kleine Teile, die drumherum fliegen)
export function fxFront(fx, set) {
  if (!fx) return '';
  const c = fxc(set);
  switch (fx) {
    case 'feuer': return `<g class="fxf fx-fire"><g class="embers" fill="#FFE27A"><circle cx="30" cy="150" r="2"/><circle cx="92" cy="140" r="2.2"/><circle cx="50" cy="170" r="1.6"/><circle cx="76" cy="160" r="1.8"/></g></g>`;
    case 'stink': return `<g class="fxf fx-stink"><g class="flies" fill="#2A2420">${[[20, 60], [100, 74], [16, 128]].map(([x, y], k) => `<g class="fly fl${k}" transform="translate(${x} ${y})"><ellipse rx="3" ry="2.2"/><ellipse cx="-2" cy="-3" rx="2.4" ry="1.4" fill="#FFFFFF" opacity=".8"/><ellipse cx="2" cy="-3" rx="2.4" ry="1.4" fill="#FFFFFF" opacity=".8"/></g>`).join('')}</g></g>`;
    case 'disco': return `<g class="fxf fx-disco"><path d="M60 -26v10" stroke="#9AA3AA" stroke-width="2"/><g class="ball"><circle cx="60" cy="-6" r="12" fill="#D8DEE4" stroke="#2A2420" stroke-width="2"/><path d="M48 -6h24M60 -18v24M51 -14q9 8 18 0M51 2q9-8 18 0" stroke="#8A949C" stroke-width="1.2" fill="none"/><circle cx="55" cy="-10" r="2.5" fill="#FFFFFF"/></g>
      <g class="sparkle" fill="${c}"><path d="M18 40l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M102 70l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F5D75B"/><path d="M14 140l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#5BC0EB"/></g></g>`;
    case 'blitz': return `<g class="fxf fx-bolt" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path class="b1" d="M10 60l12 14-8 4 14 18"/><path class="b2" d="M110 80l-12 12 8 4-14 20"/><path class="b3" d="M24 150l10 10-6 4 10 14"/><path class="b4" d="M96 150l-10 10 6 4-10 14"/></g>`;
    case 'geld': return `<g class="fxf fx-money">${[[18, 0], [46, 1], [78, 2], [102, 3], [32, 4], [90, 5]].map(([x, k]) => k % 2 ? `<g class="drop d${k}" transform="translate(${x} 0)"><rect x="-8" y="-5" width="16" height="10" rx="1.5" fill="${c}" stroke="#2A2420" stroke-width="1.5"/><circle r="2.5" fill="none" stroke="#2F6B22" stroke-width="1"/></g>` : `<g class="drop d${k}" transform="translate(${x} 0)"><circle r="6" fill="#F2C94C" stroke="#8A6A1E" stroke-width="2"/><path d="M-2 -2h4" stroke="#8A6A1E" stroke-width="1.5"/></g>`).join('')}</g>`;
    case 'sakura': return `<g class="fxf fx-sakura">${[[14, 0], [40, 1], [70, 2], [98, 3], [26, 4], [86, 5]].map(([x, k]) => `<g class="drop d${k}" transform="translate(${x} 0)"><path d="M0 -5q5 2 4 6q-2 4-4 4q-2 0-4-4q-1-4 4-6z" fill="${c}" stroke="#E07AA0" stroke-width="1"/></g>`).join('')}</g>`;
    case 'sterne': return `<g class="fxf fx-stars" fill="#FFE98A">${[[18, 40], [104, 90], [16, 176]].map(([x, y], k) => `<path class="tw t${k}" d="M${x} ${y - 6}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z"/>`).join('')}</g>`;
    case 'schnee': return `<g class="fxf fx-snow">${[[10, 0], [34, 1], [58, 2], [84, 3], [108, 4], [22, 5], [96, 6]].map(([x, k]) => `<g class="drop d${k}" transform="translate(${x} 0)"><circle r="${k % 3 ? 1.5 : 2.2}" fill="#FFFFFF" opacity=".85"/></g>`).join('')}</g>`;
    case 'rennen': return `<g class="fxf fx-race" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".8">${[[96, 70, 0], [100, 110, 1], [94, 150, 2]].map(([x, y, k]) => `<path class="spd s${k}" d="M${x} ${y}h18"/>`).join('')}</g>`;
    case 'gipfel': return `<g class="fxf fx-peak" fill="#FFFFFF">${[[10, 0], [30, 1], [52, 2], [76, 3], [98, 4], [110, 5]].map(([x, k]) => `<g transform="translate(${x} 0)"><g class="drop" style="animation-delay:-${(k * 0.6).toFixed(1)}s"><path d="M0 -4v8M-4 0h8M-3 -3l6 6M3 -3l-6 6" stroke="#FFFFFF" stroke-width="1.6"/></g></g>`).join('')}</g>`;
    case 'dj': return `<g class="fxf fx-dj"><g transform="translate(6 176)">${[0, 1, 2, 3, 4].map((k) => `<rect class="eq e${k}" x="${k * 7}" y="-30" width="5" height="30" fill="${['#FF5C8A', '#F5E642', '#5BE37D', '#7CF0FF', '#B57BFF'][k]}"/>`).join('')}</g><g transform="translate(84 176)">${[0, 1, 2, 3, 4].map((k) => `<rect class="eq e${4 - k}" x="${k * 7}" y="-30" width="5" height="30" fill="${['#FF5C8A', '#F5E642', '#5BE37D', '#7CF0FF', '#B57BFF'][k]}"/>`).join('')}</g>${[[12, 60, 0], [104, 40, 1]].map(([x, y, k]) => `<text class="note n${k}" x="${x}" y="${y}" font-size="16">♪</text>`).join('')}</g>`;
    case 'gym': return `<g class="fxf fx-gym" font-family="var(--font-head), sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" stroke="#2A2420" stroke-width="2" paint-order="stroke">${['12', '13', '14!'].map((t, k) => `<text class="rep k${k}" x="${[4, 98, 92][k]}" y="${[100, 120, 90][k]}">${t}</text>`).join('')}</g>`;
    case 'band': return `<g class="fxf fx-band"><text class="score" x="0" y="40" font-family="var(--font-head), sans-serif" font-weight="900" font-size="13" fill="#2A2420"><tspan class="card">10,0</tspan></text>${[[16, 140, 0], [104, 40, 1], [96, 170, 2]].map(([x, y, k]) => `<path class="tw t${k}" d="M${x} ${y - 6}l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#FFF6C8"/>`).join('')}</g>`;
    case 'quengel': return `<g class="fxf fx-whine">${[[38, 0], [52, 1], [66, 2], [80, 3]].map(([x, k]) => `<path class="rain d${k}" d="M${x} -4q3 6 0 8q-3-2 0-8z" fill="#7FD3F0" stroke="#2A2420" stroke-width="1"/>`).join('')}<g font-family="var(--font-head), sans-serif" font-weight="900" font-size="11" fill="#FFFFFF" stroke="#2A2420" stroke-width="2" paint-order="stroke">${['Menno!', 'Will aber!', 'Nööö!'].map((t, k) => `<text class="mm m${k}" x="${[-8, 76, -4][k]}" y="${[70, 110, 150][k]}">${t}</text>`).join('')}</g></g>`;
    // v1.8
    case 'goldkuh': return `<g class="fxf fx-gold">${[[8, 0], [30, 1], [54, 2], [78, 3], [100, 4], [20, 5], [90, 6]].map(([x, k]) => `<g transform="translate(${x} 0)"><g class="drop" style="animation-delay:-${(k * 0.55).toFixed(2)}s"><circle r="5" fill="#F5C542" stroke="#2A2420" stroke-width="1.5"/><path d="M-2 -2l4 4" stroke="#FFF6C8" stroke-width="1.5"/></g></g>`).join('')}${[[14, 40, 0], [104, 30, 1], [60, -10, 2]].map(([x, y, k]) => `<path class="tw t${k}" d="M${x} ${y - 8}l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#FFF6C8"/>`).join('')}</g>`;
    case 'aktien': return `<g class="fxf fx-stock" font-family="var(--font-head), sans-serif" font-weight="900" font-size="11">${[['+12 %', 2, 30, 0], ['▲ KUH', 92, 150, 1], ['+5 %', 96, 20, 2]].map(([t, x, y, k]) => `<text class="tick k${k}" x="${x}" y="${y}" fill="#5BE37D" stroke="#0E2A1E" stroke-width="2" paint-order="stroke">${t}</text>`).join('')}</g>`;
    case 'gauner': return `<g class="fxf fx-crook" font-family="var(--font-head), sans-serif" font-weight="900" font-size="16" fill="#7FBF6E" stroke="#2A2420" stroke-width="1.5" paint-order="stroke">${[[8, 60, 0], [100, 110, 1], [20, 140, 2]].map(([x, y, k]) => `<text class="dol d${k}" x="${x}" y="${y}">$</text>`).join('')}${[[96, 0], [106, 1]].map(([x, k]) => `<g transform="translate(${x} 150)"><rect class="bill b${k}" width="16" height="9" rx="1.5" fill="#7FBF6E" stroke="#2F6B22" stroke-width="1.5"/></g>`).join('')}</g>`;
    case 'rakete': return `<g class="fxf fx-rocket" fill="#FFE98A">${[[8, 30, 0], [110, 60, 1], [16, 100, 2], [104, 140, 3]].map(([x, y, k]) => `<path class="star s${k}" d="M${x} ${y - 5}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/>`).join('')}</g>`;
    case 'aura': return `<g class="fxf fx-aura" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round">${[[10, 70, 0], [108, 50, 1], [100, 140, 2]].map(([x, y, k]) => `<path class="zap z${k}" d="M${x} ${y}l-5 8h6l-5 9"/>`).join('')}</g>`;
    case 'power': return `<g class="fxf fx-power">${[[18, 20, 0], [100, 30, 1], [94, 60, 2]].map(([x, y, k]) => `<path class="sweat s${k}" d="M${x} ${y}q4 6 0 9q-4-3 0-9z" fill="#7FD3F0" stroke="#2A2420" stroke-width="1"/>`).join('')}<text class="flex" x="96" y="104" font-size="18">💪</text></g>`;
    case 'herzen': return `<g class="fxf fx-hearts">${[[6, 0], [28, 1], [92, 2], [108, 3], [50, 4]].map(([x, k]) => `<path class="h h${k}" d="M${x} 186c-8-6-10-12-6-15c2-2 5-1 6 1c1-2 4-3 6-1c4 3 2 9-6 15z" fill="${k % 2 ? '#FF5C8A' : '#FF9AC2'}" stroke="#2A2420" stroke-width="1.2"/>`).join('')}</g>`;
    case 'zucker': return `<g class="fxf fx-candy">${[[8, 0], [30, 1], [54, 2], [78, 3], [100, 4], [20, 5], [90, 6]].map(([x, k]) => `<g transform="translate(${x} 0)"><g class="drop" style="animation-delay:-${(k * 0.55).toFixed(2)}s"><rect x="-4" y="-1.5" width="8" height="3" rx="1.5" fill="${['#FF5C8A', '#7CF0FF', '#F5E642', '#5BE37D', '#B57BFF', '#FFFFFF', '#FF9A2E'][k]}"/></g></g>`).join('')}</g>`;
    case 'kruemel': return `<g class="fxf fx-crumbs">${[[8, 0], [30, 1], [54, 2], [78, 3], [100, 4], [20, 5], [90, 6]].map(([x, k]) => `<g transform="translate(${x} 0)"><g class="drop" style="animation-delay:-${(k * 0.55).toFixed(2)}s"><path d="M-3 -2l4-1 2 3-3 3-3-2z" fill="#C98B4A" stroke="#5B3A1E" stroke-width="1"/></g></g>`).join('')}</g>`;
    case 'kugeln': return `<g class="fxf fx-orbs"><g transform="translate(60 100)"><g class="orb2"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.4s" repeatCount="indefinite"/><circle cx="-52" cy="0" r="9" fill="#3B82F6" stroke="#BFE6FF" stroke-width="2"/><circle cx="52" cy="0" r="9" fill="#E23B3B" stroke="#FFC2C2" stroke-width="2"/></g></g></g>`;
    case 'kaese': return `<g class="fxf fx-cheese"><g class="flies" fill="#2A2420">${[[22, 120], [100, 96]].map(([x, y], k) => `<g class="fly f${k}" transform="translate(${x} ${y})"><circle r="2.4"/><path d="M-1 -2q-4-5-6-1M1 -2q4-5 6-1" fill="#FFFFFF" fill-opacity=".7" stroke="#2A2420" stroke-width=".8"/></g>`).join('')}</g></g>`;
    case 'blabla': return `<g class="fxf fx-blabla"><g class="bub b0" transform="translate(-6 10)"><path d="M0 0h34a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H14l-8 7 1-7H0a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z" fill="#FFFFFF" stroke="#2A2420" stroke-width="2"/><text x="17" y="15" text-anchor="middle" font-size="10" font-weight="900" fill="#2A2420" font-family="var(--font-head), sans-serif">BLA</text></g><g class="bub b1" transform="translate(84 34)"><path d="M0 0h34a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H14l-8 7 1-7H0a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z" fill="#FFFFFF" stroke="#2A2420" stroke-width="2"/><text x="17" y="15" text-anchor="middle" font-size="10" font-weight="900" fill="#2A2420" font-family="var(--font-head), sans-serif">BLA!</text></g><g class="bub b2" transform="translate(-4 96)"><path d="M0 0h34a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H14l-8 7 1-7H0a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z" fill="#FFFFFF" stroke="#2A2420" stroke-width="2"/><text x="17" y="15" text-anchor="middle" font-size="10" font-weight="900" fill="#2A2420" font-family="var(--font-head), sans-serif">bla</text></g></g>`;
    case 'wellen': return `<g class="fxf fx-waves">${[[10, 0], [40, 1], [84, 2], [110, 3]].map(([x, k]) => `<circle class="spr s${k}" cx="${x}" cy="182" r="${2 + (k % 2)}" fill="#FFFFFF" stroke="#7FD3F0"/>`).join('')}</g>`;
    case 'sonne': return `<g class="fxf fx-sun" fill="#F5D27A">${[[10, 0], [30, 1], [92, 2], [110, 3], [20, 4], [100, 5]].map(([x, k]) => `<circle class="sand s${k}" cx="${x}" cy="196" r="${k % 2 ? 1.6 : 2.4}"/>`).join('')}<g class="ankh a0" transform="translate(4 70)"><path d="M6 10v16M0 14h12M6 10q-6-4-6-10q0-5 6-5q6 0 6 5q0 6-6 10" fill="none" stroke="#F5C542" stroke-width="3" stroke-linecap="round"/></g><g class="ankh a1" transform="translate(104 96)"><path d="M6 10v16M0 14h12M6 10q-6-4-6-10q0-5 6-5q6 0 6 5q0 6-6 10" fill="none" stroke="#F5C542" stroke-width="3" stroke-linecap="round"/></g></g>`;
    case 'kopfweh': return `<g class="fxf fx-ouch"><g transform="translate(60 2) scale(1 .38)"><g class="orb"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.6s" repeatCount="indefinite"/>${[0, 1, 2, 3].map((k) => `<g transform="rotate(${k * 90}) translate(36 0) scale(1 2.6)"><path d="M0 -8l2.4 5 5.6.8-4 4 1 5.6L0 9.6-5 12.4l1-5.6-4-4 5.6-.8z" fill="${k % 2 ? '#FFE98A' : '#FFFFFF'}" stroke="#2A2420" stroke-width="1.4" stroke-linejoin="round"/></g>`).join('')}</g></g><g class="tweet" transform="translate(96 40)"><path d="M0 6q4-8 12-4q-2 8-12 4z" fill="#7FD3F0" stroke="#2A2420" stroke-width="1.5"/><path d="M12 2l4-1-3 3" fill="#FF8A1C"/></g></g>`;
    case 'schall': return `<g class="fxf fx-sound" font-family="var(--font-head), sans-serif" font-weight="900" fill="${c}" stroke="#2A2420" stroke-width="1.5" paint-order="stroke"><text class="shout w0" x="88" y="16" font-size="16">AAH!</text><text class="shout w1" x="-6" y="34" font-size="13">!!</text></g>`;
    case 'chill': return `<g class="fxf fx-chill" font-size="14">${[[8, 0], [104, 1], [56, 2]].map(([x, k]) => `<text class="float f${k}" x="${x}" y="150">${['👍', '😎', '🌴'][k]}</text>`).join('')}</g>`;
    case 'wasser': return `<g class="fxf fx-water">${[[22, 0], [46, 1], [80, 2], [100, 3], [64, 4]].map(([x, k]) => `<circle class="bub b${k}" cx="${x}" cy="184" r="${3 + (k % 3)}" fill="#DDF6FF" fill-opacity=".5" stroke="#FFFFFF" stroke-width="1.5"/>`).join('')}${[0, 1].map((k) => `<path class="spl s${k}" d="M${k ? 104 : 14} 184q${k ? 6 : -6}-14 ${k ? 14 : -14}-18" stroke="#7FD3F0" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
    case 'spirale': return `<g class="fxf fx-spiral" font-family="var(--font-head), sans-serif" font-weight="900" font-size="15" fill="#FFFFFF" stroke="#2A2420" stroke-width="1.4" paint-order="stroke">${[[6, 60, 0], [104, 44, 1], [96, 150, 2]].map(([x, y, k]) => `<text class="q q${k}" x="${x}" y="${y}">${['?', '@', '?'][k]}</text>`).join('')}</g>`;
    case 'glanz': return `<g class="fxf fx-shine" fill="#FFFFFF">${[[16, 50], [104, 40], [22, 150], [100, 160], [60, -8]].map(([x, y], k) => `<path class="tw t${k}" d="M${x} ${y - 7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${k % 2 ? c : '#FFFFFF'}"/>`).join('')}</g>`;
    default: return '';
  }
}
export function partArt(id) { return PARTS[id] || null; }
// v2.9.4 (Alp): Gegenstände dürfen nicht über den Kopf ragen – Sense gespiegelt (Klinge nach rechts), Hammer/Axt etwas nach rechts
Object.assign(DING_ART, { 'laser-rot': laser('#FF5A5A', '#D10F2F'), 'laser-gruen': laser('#6BFF8E', '#12B544'), 'laser-lila': laser('#C58BFF', '#7A2CFF'), 'laser-gold': laser('#FFE27A', '#F0A800') }); // v2.18.4 Laser in 5 Farben
// v2.18 (Alp): Zweihand-Waffen – Hauptteil rechts (DING_ART), zweites Teil in der linken Hand (DING_OFF, im Rechte-Hand-Rahmen gezeichnet und gespiegelt)
const heater = (field, rim, extra = '') => `<g ${S}><path d="M76 104h30v12q0 18-15 27q-15-9-15-27z" fill="${field}"/><path d="M80 108h22v8q0 13-11 20q-11-7-11-20z" fill="none" stroke="${rim}" stroke-width="2"/>${extra}</g>`;
const axe2 = (head, edge) => `<g ${S}><path d="M89 136L104 74" stroke="#5B3A2E" stroke-width="5" fill="none"/><path d="M101 80q22-8 21 16q-9-6-19-3z" fill="${head}"/><path d="M118 82q4 6 3 12" stroke="${edge}" stroke-width="2" fill="none"/></g>`;
const dagger = (blade, edge, guard) => `<g ${S}><path d="M89 134l4-10" stroke="#2A2420" stroke-width="5"/><path d="M85 122l14 5" stroke="${guard}" stroke-width="4"/><path d="M93 121L105 86l4 2-1 4-11 30z" fill="${blade}"/><path d="M96 119L107 89" stroke="${edge}" stroke-width="1.3" fill="none"/></g>`;
const STARS = '<g stroke="none" fill="#FFF3B0"><circle cx="104" cy="92" r="1.3"/><circle cx="110" cy="74" r="1.1"/><circle cx="100" cy="106" r="1"/><circle cx="114" cy="62" r="1.2"/></g>';
Object.assign(DING_ART, {
  ritterwacht: sword('#E9EEF2', '#9AA3AA', '#5B3A2E'),
  zwillingsklingen: DING_ART.katana,
  zwillingsaexte: axe2('#B8C0C6', '#FFFFFF'),
  schattendolche: dagger('#3A2A5A', '#B07CFF', '#7A4BD6'),
  bauernkrieger: `<g ${S}><path d="M88 136L101 94" stroke="#7A5230" stroke-width="5" fill="none"/><path d="M101 94l3-7 3-7 3-6" stroke="#6B6F75" stroke-width="2.5" stroke-dasharray="3 2" fill="none"/><path d="M112 58l3 6 6-1-3 6 5 4-6 2 1 6-6-3-4 5-2-6-6 1 3-6-5-4 6-2-1-6 6 3z" fill="#6B6F75"/><circle cx="112" cy="68" r="7" fill="#8A9096"/></g>`,
  sternenklingen: sword('#1B1F5A', '#8FB7FF', '#2A2420', STARS),
  drachenwacht: sword('#C8343A', '#FFB02E', '#2A2420', '<g class="flick"><path d="M110 80q8-8 4-16q8 6 4 16" fill="#FF6A1C" stroke="#B74A27" stroke-width="1.2"/></g>'),
});
const DING_OFF = {
  ritterwacht: heater('#2B5BD7', '#F5C542', '<path d="M91 110v26M81 119h20" stroke="#F5C542" stroke-width="3.5" fill="none"/>'),
  zwillingsklingen: DING_ART.katana,
  zwillingsaexte: axe2('#B8C0C6', '#FFFFFF'),
  schattendolche: dagger('#3A2A5A', '#B07CFF', '#7A4BD6'),
  bauernkrieger: `<g ${S}><circle cx="91" cy="120" r="17" fill="#A8743C" stroke="#6B6F75" stroke-width="4"/><path d="M80 110v20M91 104v32M102 110v20" stroke="#7A5230" stroke-width="1.5" fill="none"/><circle cx="91" cy="120" r="4.5" fill="#8A9096"/></g>`,
  sternenklingen: sword('#1B1F5A', '#8FB7FF', '#2A2420', STARS),
  drachenwacht: heater('#7A1E2A', '#FFB02E', '<path d="M83 114q4-4 8 0q4-4 8 0M83 122q4-4 8 0q4-4 8 0M86 130q3-3 5 0q2-3 5 0" stroke="#FFB02E" stroke-width="1.6" fill="none"/><circle cx="91" cy="110" r="3" fill="#7CF5FF"/>'),
};
// v2.21 (Alp): Laser kombinieren – 2× Blau = zwei blaue im Rückhandgriff (nach hinten), 2× Rot = roter Doppel-Laser-Stab,
// zwei verschiedene Farben = in jeder Hand einer; 2× Grün/Lila/Gold = zwei gleiche
export const LASER_COL = { blau: ['ding:lasersaebel', 'Blau', '#7CF0FF', '#1FA8FF'], rot: ['ding:laser-rot', 'Rot', '#FF5A5A', '#D10F2F'], gruen: ['ding:laser-gruen', 'Grün', '#6BFF8E', '#12B544'], lila: ['ding:laser-lila', 'Lila', '#C58BFF', '#7A2CFF'], gold: ['ding:laser-gold', 'Gold', '#FFE27A', '#F0A800'] };
export const LASER2 = {}; // id → { a, b, out-Name }
{ const ks = Object.keys(LASER_COL); const rev = (art) => `<g transform="rotate(-12 90 128)">${art}</g>`; // v2.22 (Alp, Bild Force Unleashed): Klingen hinter dem Körper, schräg nach hinten oben außen
  ks.forEach((x, i) => ks.slice(i).forEach((y) => {
    const id = x === y ? `laser2-${x}` : `laser2-${x}-${y}`; const A = LASER_COL[x], B = LASER_COL[y];
    const rar = BOX_ITEMS[A[0]].rarity === 'legendaer' || BOX_ITEMS[B[0]].rarity === 'legendaer' ? 'legendaer' : 'episch';
    const name = x === y ? (x === 'blau' ? 'Zwei Blaue (Rückhand)' : x === 'rot' ? 'Roter Laser-Stab' : `Zwei Laser ${A[1]}`) : `Laser ${A[1]} & ${B[1]}`;
    BOX_ITEMS['ding:' + id] = { slot: 'ding', name, rarity: rar, forge: true, laser2: true }; // nur aus der Schmiede (nicht in Truhe/Sammelbuch)
    LASERS.add('ding:' + id);
    if (x === 'rot' && y === 'rot') DING_ART[id] = `${laser(A[2], A[3])}<g transform="rotate(180 92 124)">${laser(A[2], A[3])}</g>`; // Doppel-Stab
    else if (x === 'blau' && y === 'blau') { DING_ART[id] = rev(laser(A[2], A[3])); DING_OFF[id] = rev(laser(A[2], A[3])); }
    else { DING_ART[id] = laser(A[2], A[3]); DING_OFF[id] = laser(B[2], B[3]); }
    LASER2['ding:' + id] = { a: A[0], b: B[0] };
  })); }
DING_ART.galaxielaser = laser('#FFB8F6', '#C51FFF'); DING_OFF.galaxielaser = laser('#9FF6FF', '#1F7BFF'); LASERS.add('ding:galaxielaser'); // v2.25 mythisch, in jeder Hand eine
export function dingOff(id) { const k = String(id || '').replace(/^ding:/, ''); const a = DING_OFF[k] || '';
  if (a && BOX_ITEMS['ding:' + k]?.rarity === 'mythisch') { const u = ++RBW_N; return a + `<g class="wrbw${/laser/.test(k) ? ' lz' : ''}" style="--rbw:url(#rbw-myth-${u})"><defs>${lavaFill(u)}</defs>${a}</g>`; } // v2.33.2: zweite Waffe ebenfalls Lava
  return a; }
const DING_FIX = { donnerhammer: 'translate(7 0)', drachenaxt: 'translate(6 0)' };
// v2.9.6 (Alp): mythische Gegenstände tragen einen Regenbogen-Farbverlauf – man sieht sofort, dass sie mythisch sind
// v2.12.1 (Alp: Variante A): ein Band aus drei Farben (Pink → Lila → Cyan) wandert ruhig durch die Waffe – edler als der bunte Regenbogen
// v2.14 (Alp): Mythisch – edler Farbverlauf, der langsam durch Blau → Rot → Lila wandert (jede Farbe geht weich in die nächste über)
let RBW_N = 0;
const RBW = '<linearGradient id="rbw-myth" gradientUnits="userSpaceOnUse" spreadMethod="reflect" x1="70" y1="30" x2="120" y2="80"><stop offset="0" stop-color="#2F5BFF"/><stop offset=".5" stop-color="#E0115F"/><stop offset="1" stop-color="#8A2BE2"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="100 100" dur="5s" repeatCount="indefinite"/></linearGradient>';
const SHINE = '<linearGradient id="rbw-shine" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="160" y2="180"><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset=".58" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-150 -190;-150 -190;150 190" keyTimes="0;.7;1" dur="4s" repeatCount="indefinite"/></linearGradient>'; // seltener Glanz-Streifen
// v2.33.2 (Alp: „mystisch soll wie Lava in der Waffe fließen, verschwinden, verschwimmen – nicht statisch pink-blau“):
// dunkles Violett als Grund, darin glühende Lava-Blasen (gold → orange → magenta), die langsam aufsteigen, sich mischen und verglühen
function lavaFill(u) {
  const blobs = [[70, 150, 44, 'h', 6.5, 0], [115, 120, 40, 'p', 5.2, -1.4], [92, 90, 48, 'h', 7.4, -3.1], [60, 60, 36, 'p', 4.6, -2.2], [125, 50, 42, 'h', 6.1, -4.4], [95, 20, 38, 'p', 5.6, -0.7], [80, 175, 34, 'h', 4.9, -2.9], [105, 140, 30, 'p', 3.9, -1.9], [85, 45, 30, 'h', 4.3, -3.6]];
  return `<pattern id="rbw-myth-${u}" patternUnits="userSpaceOnUse" x="20" y="-20" width="160" height="220"><radialGradient id="lvh-${u}"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".3" stop-color="#FFA21F"/><stop offset=".62" stop-color="#FF2E6E" stop-opacity=".85"/><stop offset="1" stop-color="#FF2E6E" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="lvp-${u}"><stop offset="0" stop-color="#FF5FD2"/><stop offset=".45" stop-color="#B026FF" stop-opacity=".9"/><stop offset="1" stop-color="#5B12C9" stop-opacity="0"/></radialGradient>`
    + `<rect x="20" y="-20" width="160" height="220" fill="#2E0850"/>`
    + blobs.map(([x, y, r, c, d, dl]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#lv${c}-${u})"><animate attributeName="cy" values="${y + 26};${y - 34}" dur="${d}s" begin="${dl}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x + 14};${x - 10};${x}" dur="${(d * 1.3).toFixed(1)}s" begin="${dl}s" repeatCount="indefinite"/><animate attributeName="r" values="${r * .55};${r};${r * .7};${r * .4}" dur="${d}s" begin="${dl}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;.9;0" dur="${d}s" begin="${dl}s" repeatCount="indefinite"/></circle>`).join('')
    + `</pattern>`;
}
export function dingArt(id) { const k = String(id || '').replace(/^ding:/, ''); let a = DING_ART[k] || ''; if (a && DING_FIX[k]) a = `<g transform="${DING_FIX[k]}">${a}</g>`;
  if (a && BOX_ITEMS['ding:' + k]?.rarity === 'mythisch') { const u = ++RBW_N; a += `<g class="wrbw${/laser/.test(k) ? ' lz' : ''}" style="--rbw:url(#rbw-myth-${u})"><defs>${lavaFill(u)}${SHINE.replace('id="rbw-shine"', `id="rbw-shine-${u}"`)}</defs>${a}</g><g class="wshine" style="--rbs:url(#rbw-shine-${u})">${a}</g>`; } // v2.16.1: eigene IDs je Bild (Safari nimmt sonst ein verstecktes)
  return a; }
export function itemInfo(id) { return BOX_ITEMS[id] || null; }
export function boxPool(rarity) { return Object.entries(BOX_ITEMS).filter(([, it]) => it.rarity === rarity).map(([id]) => id); }

// Welche Teile hat jemand? Avatar gekauft → kopf:/brust:/beine:<avatar>; Kiste → Inventar
export function ownedParts(purchased = [], inventory = []) {
  const out = new Set(inventory);
  for (const av of purchased) for (const s of ['kopf', 'brust', 'beine']) out.add(`${s}:${av}`);
  return out;
}
// Outfit ausgehend vom aktiven Avatar ergänzen (leere Fächer = Teil des aktiven Avatars)
export function fullOutfit(active, outfit = {}) {
  const o = outfit || {};
  return { kopf: o.kopf || (active ? `kopf:${active}` : null), brust: o.brust || (active ? `brust:${active}` : null), beine: o.beine || (active ? `beine:${active}` : null), ding: o.ding || null }; // v2.7: Set-Effekt nur mit vollem Set (kein „Nur Effekt“ mehr)
}
// Set komplett? → Avatar-ID des Sets
export function setOf(o) {
  const av = (k) => (String(o?.[k] || '').startsWith(`${k}:`) ? String(o[k]).slice(k.length + 1) : null);
  const a = av('kopf'); if (a && a === av('brust') && a === av('beine') && SET_FX[a]) return a;
  for (const s of Object.keys(BOX_SETS)) if (BOX_SETS[s].parts && BOX_SETS[s].parts.every((p, i) => o?.[['kopf', 'brust', 'beine'][i]] === p)) return s; // v1.0.1
  return null;
}
// v0.93 Sammel-Sets aus der Kiste (Kopf + Brust + Beine) → Fortschritt in der Garderobe, Hinweis beim Ziehen
export const BOX_SETS = { ritter: { name: 'Ritter', icon: '🛡️' }, samurai: { name: 'Samurai', icon: '⛩️' }, astronaut: { name: 'Astronaut', icon: '🚀' }, weihnachtsmann: { name: 'Weihnachtsmann', icon: '🎅' },
  // v1.0.1: Sets mit Teilen anderer Namen (Goldene Kuh = vorhandener Kopf + Goldrüstung + neue Hufe)
  goldkuh: { name: 'Goldene Kuh', icon: '👑', parts: ['kopf:goldkuh', 'brust:goldruestung', 'beine:goldhufe'] },
  // v2.1 (Alp): drei neue Sets
  rennmaus: { name: 'Rennfahrer-Maus', icon: '🏁', neu: true, parts: ['kopf:rennmaus', 'brust:rennanzug', 'beine:rennauto'] },
  bergziege: { name: 'Bergziege', icon: '🏔️', neu: true, parts: ['kopf:bergziege', 'brust:kletterweste', 'beine:bergschuhe'] },
  djfrosch: { name: 'DJ-Frosch', icon: '🎧', neu: true, parts: ['kopf:djfrosch', 'brust:hawaiihemd', 'beine:plateauschuhe'] },
  pharao: { name: 'Pharao', icon: '🏺' } };
// v2.1.1 (Alp 29.11.): jedes Kisten-Set kaufbar – man zahlt nur die fehlenden Teile nach Seltenheit (= shop_buy_set in supabase/v2.1.1-shop-preise.sql)
export const PART_PRICE = { gewoehnlich: 50, selten: 100, episch: 200, legendaer: 350 };
export const SET_NOT_FOR_SALE = ['goldkuh']; // Goldene Kuh bleibt Kisten-Trophäe
export function setPrice(set, inventory, month = new Date().getMonth() + 1) {
  if (!BOX_SETS[set] || SET_NOT_FOR_SALE.includes(set)) return null;
  const inv = inventory instanceof Set ? inventory : new Set(inventory || []); const parts = boxSetParts(set);
  if (parts.some((p) => BOX_ITEMS[p]?.month && BOX_ITEMS[p].month !== month)) return null; // Monats-Sets nur in ihrem Monat
  const miss = parts.filter((p) => !inv.has(p)); if (!miss.length) return 0;
  return miss.reduce((a, p) => a + (PART_PRICE[BOX_ITEMS[p]?.rarity] || 0), 0);
}
export const boxSetParts = (set) => BOX_SETS[set]?.parts || ['kopf', 'brust', 'beine'].map((k) => `${k}:${set}`);
export function boxSetOf(id) { return Object.keys(BOX_SETS).find((s) => boxSetParts(s).includes(String(id || ''))) || null; }
export function boxSetProgress(set, inventory) { const inv = inventory instanceof Set ? inventory : new Set(inventory || []); const parts = boxSetParts(set); return { have: parts.filter((p) => inv.has(p)), parts }; }
// Kurzname eines Teils für Listen
export function partName(id, avatarName) {
  if (BOX_ITEMS[id]) return BOX_ITEMS[id].name;
  const [slot, av] = String(id).split(':');
  const s = SLOTS.find((x) => x.id === slot);
  return `${s ? s.name : slot}: ${avatarName ? avatarName(av) : av}`;
}

// v1.7 Gags je Gegenstand: wer ein Tier bekommt, dessen Gegenstand „macht was“ (statt nur 🎉)
const GAGS = {
  egitarre: ['🎸', '🎵', '🎶'], trompete: ['🎺', '🎵', '🎶'], zauberstab: ['✨', '⭐', '✨'], fliegenklatsche: ['💥', '🪰', '💥'], kochloeffel: ['🍲', '😋', '🥄'],
  baguette: ['🥖', '🇫🇷', '🥐'], regenschirm: ['☔', '💧', '💧'], steinschleuder: ['🎯', '💫', '🎯'], fernrohr: ['🔭', '👀', '⭐'], dreizack: ['🌊', '🔱', '💧'],
  lasersaebel: ['⚡', '✨', '⚡'], bumerang: ['🪃', '💨', '🪃'], koenigszepter: ['👑', '✨', '💎'], drachenaxt: ['🔥', '🐉', '🔥'], sternenbogen: ['🌟', '✨', '🌠'],
  sense: ['🌾', '✨', '🌾'], gummihuhn: ['🐔', '🎵', '🐔'], melkeimer: ['🥛', '🐄', '🥛'], donnerhammer: ['⚡', '💥', '⚡'], heugabel: ['🌾', '🌾', '💨'],
  karotte: ['🥕', '🐰', '🥕'], auktionshammer: ['🔨', '💰', '🔨'], kuhglocke: ['🔔', '🎵', '🐄'], lasso: ['🤠', '💨', '🤠'], goldhammer: ['🔨', '🪙', '✨'],
  geldkoffer: ['💰', '💸', '💵'], gurkensaebel: ['🥒', '⚔️', '🥒'], kristallglocke: ['🔔', '💎', '✨'], holzschwert: ['🪵', '⚔️', '💨'], eisenschwert: ['⚔️', '✨', '⚔️'],
  lanze: ['🏇', '💨', '✨'], katana: ['🗡️', '🌸', '💨'],
  regenbogenklinge: ['🌈', '✨', '🌈'], kosmoshammer: ['🪐', '🌠', '💫'], einhornlanze: ['🦄', '🌈', '✨'], flammenschwert: ['🔥', '🔥', '✨'], kristallschwert: ['💎', '✨', '💎'],
};
export function itemGag(dingId) { const k = String(dingId || '').split(':')[1]; return GAGS[k] || null; }
// höchste Seltenheit, die jemand trägt (für den Rahmen am Tisch)
const RANK = { gewoehnlich: 1, selten: 2, episch: 3, legendaer: 4, mythisch: 5 };
export function topRarity(o) { let best = null; for (const id of Object.values(o || {})) { const r = BOX_ITEMS[id]?.rarity; if (r && (!best || RANK[r] > RANK[best])) best = r; } return best && RANK[best] >= 3 ? best : null; }

// v2.3.3 (Alp): Waffen-Effekt je Plus-Stufe (+1 Blitz, +2 Eis, +3 Lava, +4 Plasma, +5 blaues Feuer mit Blitzen, +6 schwarze Blitze, Leuchten wechselt)
const WB = (x, y, s, cls, f, st = 'none') => `<path class="wb ${cls}" transform="translate(${x} ${y}) scale(${s})" d="M1 -14L6 -3L1 -1L5 12L-8 -2L-2 -4z" fill="${f}" stroke="${st}" stroke-width=".7" stroke-linejoin="round"/>`;
const WD = (x, y, r, cls, f) => `<circle class="wd ${cls}" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const WFL = (x, y, s, cls, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="wfl ${cls}" d="M0 0C-7 -8 -3 -15 0 -24C5 -15 7 -8 0 0z" fill="${a}"/><path class="wfl ${cls}" d="M0 0C-3 -5 -1 -9 0 -13C2 -9 3 -5 0 0z" fill="${b}"/></g>`;
export function weaponFx(level) {
  const L = Number(level) || 0; if (L < 1) return ''; // v2.9.2 (Alp): +1 springende Funken, +2 Frost, +3 Glut …
  const cx = 92, cy = 122; let body = '';
  if (L === 1) body = [[78, 100, -14, -12], [112, 112, 14, -8], [84, 140, -16, 6], [116, 146, 15, 10], [96, 84, 3, -16]].map(([x, y, dx, dy], k) => `<circle class="wjump" style="--dx:${dx}px;--dy:${dy}px;animation-delay:-${(k * 0.62).toFixed(2)}s" cx="${x}" cy="${y}" r="${k % 2 ? 1.5 : 2}" fill="#FFF6A8"/>`).join(''); // v2.9.2: ab und zu springen Funken raus
  else if (L === 2) body = [[72, 84], [112, 98], [118, 140], [68, 128], [92, 70], [100, 160], [80, 112], [124, 118]].map(([x, y], k) => `<path class="wd ice t${k % 3}" transform="translate(${x} ${y}) scale(${k % 2 ? 1.2 : 1.8})" d="M0 -6L1.2 -1.2L6 0L1.2 1.2L0 6L-1.2 1.2L-6 0L-1.2 -1.2z" fill="#E6FAFF" stroke="#7FE0FF" stroke-width=".7"/>`).join('') + '<g class="wfrost"><path d="M70 96l-6-4M70 96l-2-7M118 132l6 3M118 132l3 6M66 130l-6 1M66 130l-3 5" stroke="#CFF3FF" stroke-width="1.4" stroke-linecap="round"/></g>'; // v2.9.2: mehr Frost
  else if (L === 3) body = [[74, 150], [92, 158], [110, 150], [84, 140], [102, 142]].map(([x, y], k) => WD(x, y, k % 2 ? 2.2 : 3, 'ember e' + k, k % 2 ? '#FFD23F' : '#FF5A1F')).join('') + '<ellipse class="wdrip" cx="76" cy="112" rx="2" ry="3.2" fill="#FF7A1F"/><ellipse class="wdrip d2" cx="110" cy="118" rx="2" ry="3.2" fill="#FF4A1C"/>';
  else if (L === 4) body = [[70, 96], [116, 104], [62, 136], [122, 140], [94, 72], [104, 164]].map(([x, y], k) => WD(x, y, k % 2 ? 1.8 : 2.4, 'spk s' + (k % 3), k % 2 ? '#7DF9FF' : '#E040FB')).join(''); // v2.9.1: Funkeln statt Kreis
  else if (L === 5) body = ''; // v2.9.2: Flammen sitzen jetzt an der Spitze (weaponAura)
  else body = ''; // v2.14 (Alp): kein Funkeln mehr bei +6; +7 … +10 haben eigene Extras (hiddenFx)
  return `<g class="wfx wf-${L}" transform="translate(114 84) scale(1.5) translate(-92 -122)">${body}</g>`;
}

// v2.3.5 (Alp, Vorbild 4Story): Aura direkt an der Waffen-Silhouette – Umriss wird aufgeweitet, mit bewegtem Rauschen zerrissen (Blitze/Flammen/Frost), darüber Glühsaum
const AURA = {
  1: { c: '#FFF3A0', core: '#FFFFFF', r: 2.6, sc: 9, f: .11, dur: .35, glow: '#FFE45C' },
  2: { c: '#7FE0FF', core: '#EAFBFF', r: 3, sc: 6, f: .05, dur: 1.1, glow: '#38BDF8' },
  3: { c: '#FF5A1F', core: '#FFD23F', r: 3, sc: 8, f: .035, dur: .7, glow: '#FF7A1F' },
  4: { c: '#E040FB', core: '#7DF9FF', r: 3.2, sc: 9, f: .06, dur: .5, glow: '#B57BFF' },
  5: { c: '#2E7BFF', core: '#CFE6FF', r: 3.4, sc: 11, f: '.03 .13', dur: .4, glow: '#3B82F6' }, // v2.11: senkrechte Zungen = Flammen-Aura
  6: { c: '#FFD34E', core: '#FFFFFF', r: 3.6, sc: 10, f: .07, dur: .3, glow: '#FFE9A0' }, // v2.9.2: golden
  // v2.14 (Alp): geheime Stufen – +7 Giftgrün-Laser, +8 Plasma, +9 Höllenfeuer, +10 Kosmos (übertrifft alles)
  7: { c: '#39FF6A', core: '#E9FFE0', f: .09 },
  8: { c: '#FF3CE0', core: '#FFFFFF', f: .05 },
  9: { c: '#FF2A00', core: '#FFD23F', f: '.03 .14' },
  10: { c: '#9B4DFF', core: '#FFFFFF', f: .03 },
};
const wfilter = (id, col, r, sc, f, dur, seeds, blur) => `<filter id="${id}" x="-60%" y="-50%" width="220%" height="220%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="${r}" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="ring"/><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="1" seed="1" result="n"><animate attributeName="seed" values="${seeds}" dur="${dur}s" calcMode="discrete" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="ring" in2="n" scale="${sc}" xChannelSelector="R" yChannelSelector="G" result="arc"/><feFlood flood-color="${col}"/><feComposite in2="arc" operator="in" result="col"/><feGaussianBlur in="col" stdDeviation="${blur}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="col"/></feMerge></filter>`;
// v2.14 (Alp): +5 enge, kräftige blaue Flammen – Zungen nach oben, weich flackernd (kein Sprung-Rauschen = kein „Gekritzel“)
const flameFilter = (id, col, r, sc, dur) => `<filter id="${id}" x="-80%" y="-60%" width="260%" height="300%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="${r.toFixed(2)}" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.11 0.028" numOctaves="2" seed="3" result="n"><animate attributeName="baseFrequency" values="0.11 0.028;0.13 0.036;0.1 0.03;0.11 0.028" dur="${dur * 2}s" repeatCount="indefinite"/></feTurbulence><feOffset in="n" dy="0" result="nn"><animate attributeName="dy" values="0;-6;0" dur="${dur}s" repeatCount="indefinite"/></feOffset><feDisplacementMap in="d" in2="nn" scale="${sc.toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="f"/><feFlood flood-color="${col}"/><feComposite in2="f" operator="in" result="c"/><feGaussianBlur in="c" stdDeviation=".6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="c"/></feMerge></filter>`;
const wglow = (id, col, r, b) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="${r}"/><feGaussianBlur stdDeviation="${b}"/><feFlood flood-color="${col}"/><feComposite in2="SourceAlpha" operator="in" result="x"/><feFlood flood-color="${col}" flood-opacity=".85"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
// v2.9.2 (Alp 03.12. 22:17): wieder die knalligen bewegten Auren – aber Stufe für Stufe stärker.
// +1 eine schmale Aura, langsam; +2 breiter; +3 dazu heißer Kern; +4 groß; +5 dazu blaue Flammen an der Spitze + Bodenlicht; +6 golden, riesig, aufsteigende Funken.
// Darunter immer ein filterfreier Leuchtrand (sichtbar auch auf dem iPhone). „✨ Effekte aus“ blendet alles Bewegte aus.
const GLOW = { 1: '#FFE45C', 2: '#38BDF8', 3: '#FF7A1F', 4: '#C04CFD', 5: '#2E7BFF', 6: '#0B0B14', 7: '#B6FFC8', 8: '#2BD2FF', 9: '#FFB020', 10: 'url(#kosmos-rb)' }; // v2.12.1: +6 innen schwarz (Schwarz – Gelb – Schwarz + weiße Funken)
const AURA2 = { 1: [1.8, 6, 1.2], 2: [2.8, 10, 1.1], 3: [3.6, 15, .8], 4: [3.9, 15.5, .9], 5: [4.2, 17, .85], 6: [2.8, 12, .8], 7: [4.8, 16, .5], 8: [4.6, 18, .5], 9: [4.9, 20, .45], 10: [5.4, 22, .9] }; // v2.12.1: +6 schmaleres Gelb, breiterer schwarzer Blitzrand // Radius, Zerreißen, Takt (s)
export const WTOP = {'ding:gummihuhn':[105,68],'ding:heugabel':[103,44],'ding:melkeimer':[93,124],'ding:karotte':[107,85],'ding:auktionshammer':[106,63],'ding:kuhglocke':[90,102],'ding:lasso':[104,76],'ding:goldhammer':[108,48],'ding:geldkoffer':[94,118],'ding:gurkensaebel':[102,62],'ding:donnerhammer':[108,40],'ding:kristallglocke':[91,91],'ding:fliegenklatsche':[107,55],'ding:kochloeffel':[104,60],'ding:regenschirm':[104,46],'ding:baguette':[105,68],'ding:trompete':[112,58],'ding:zauberstab':[108,56],'ding:steinschleuder':[100,86],'ding:fernrohr':[108,85],'ding:dreizack':[109,44],'ding:egitarre':[101,45],'ding:lasersaebel':[120,52],'ding:bumerang':[107,84],'ding:koenigszepter':[106,44],'ding:drachenaxt':[111,52],'ding:sternenbogen':[111,44],'ding:sense':[112,48],'ding:regenbogenklinge':[108,40],'ding:kosmoshammer':[109,48],'ding:einhornlanze':[102,22],'ding:holzschwert':[104,50],'ding:eisenschwert':[104,50],'ding:lanze':[102,20],'ding:kristallschwert':[107,45],'ding:katana':[107,58],'ding:flammenschwert':[104,50],'ding:laser-rot':[120,52],'ding:laser-gruen':[120,52],'ding:laser-lila':[120,52],'ding:laser-gold':[120,52],'ding:ritterwacht':[118,52],'ding:zwillingsklingen':[118,60],'ding:zwillingsaexte':[112,84],'ding:schattendolche':[107,88],'ding:bauernkrieger':[112,60],'ding:sternenklingen':[118,52],'ding:drachenwacht':[118,52]}; // Spitze je Gegenstand (Mitte x, oberes y) – gemessen
for (const id of Object.keys(LASER2)) WTOP[id] = WTOP['ding:lasersaebel'] || [120, 52]; // v2.21 Doppel-Laser WTOP['ding:galaxielaser'] = WTOP['ding:lasersaebel'] || [120, 52];
{ const [x, y] = WTOP['ding:laser2-blau'], a = -12 * Math.PI / 180, dx = x - 90, dy = y - 128; WTOP['ding:laser2-blau'] = [90 + dx * Math.cos(a) - dy * Math.sin(a), 128 + dx * Math.sin(a) + dy * Math.cos(a)]; } // +10-Zacken folgen der gedrehten Klinge
const BEHIND = new Set(['ding:laser2-blau']);
export const dingBehind = (id) => BEHIND.has(id); // v2.22: Waffe hinter dem Körper zeichnen
// v2.22.2 (Alp: „Lichtschwerter-Sockel muss auch hinter den Charakter“): vorne nichts mehr – Griff und Klinge komplett hinter dem Körper
// v2.29.1 (Alp: „sehen nicht mehr so aus, als kämen sie aus den Händen – Sockel soll zu sehen sein“): Griff wieder VOR der Hand, Klinge hinter dem Körper
const HILT = `<clipPath id="kh-hiltclip"><path d="M74 152L89 112L103 115L98 154Z"/></clipPath><g clip-path="url(#kh-hiltclip)">${laser('#7CF0FF', '#1FA8FF')}</g>`;
const HILT_ROT = `<g transform="rotate(-12 90 128)">${HILT}</g>`;
export const dingFront = (id) => (BEHIND.has(id) ? HILT_ROT : dingArt(id));
export const dingOffFront = (id) => (BEHIND.has(id) ? HILT_ROT : dingOff(id));
// ---------- v2.15 Sprite-Cache für Waffen-Auren ----------
// Die animierten SVG-Filter (Rauschen, Verzerren) sind teuer: jedes Bild wird neu berechnet. Hier wird jede Aura einmal
// als Bildstreifen mit N festen Zuständen gezeichnet (gleiche Filter, gleiche Werte) und dann nur noch verschoben – sieht gleich aus, kostet fast nichts.
export let SPRITES = true; export function setSprites(on) { SPRITES = !!on; }
const SPR = new Map(); const SX = 22, SY = -24, SW = 150, SH = 230; // Bereich um die Waffe (Waffen-Koordinaten)
const num = (v) => String(v).trim().split(/[\s,]+/).map(Number);
function freezeAt(str, frac, k) { // <animate> in Filtern auf einen festen Zeitpunkt setzen
  return str.replace(/<(feTurbulence|feOffset)([^>]*)>(<animate [^>]*\/>)<\/\1>/g, (m, tag, attrs, an) => {
    const g = (n) => (new RegExp(n + '="([^"]*)"').exec(an) || [])[1]; const name = g('attributeName'); const vals = (g('values') || '').split(';');
    let v; if (g('calcMode') === 'discrete') v = vals[k % vals.length];
    else { const f = frac * (vals.length - 1); const i = Math.min(vals.length - 2, Math.floor(f)); const t = f - i; const a = num(vals[i]), b = num(vals[i + 1]); v = a.map((x, q) => +(x + (b[q] - x) * t).toFixed(4)).join(' '); }
    const re = new RegExp(`\\s${name}="[^"]*"`); const at = re.test(attrs) ? attrs.replace(re, ` ${name}="${v}"`) : `${attrs} ${name}="${v}"`;
    return `<${tag}${at}/>`;
  });
}
// v2.58.2 (Alp: „höhere Effekte kosten viele FPS“): der Bildstreifen war selbst noch ein SVG mit Filtern – der Browser musste ihn
// bei jedem Bild neu berechnen. Jetzt wird er einmal in ein fertiges Pixelbild (PNG) umgewandelt und nur noch verschoben.
function rasterSprite(key, svgUrl, w, h) {
  if (typeof document === 'undefined' || typeof Image === 'undefined') return;
  const img = new Image();
  img.onload = () => {
    try {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      c.toBlob((b) => {
        if (!b) return; const png = URL.createObjectURL(b); SPR.set(key, png);
        document.querySelectorAll('image.wsheet').forEach((im) => { if (im.getAttribute('href') === svgUrl) im.setAttribute('href', png); });
      }, 'image/png');
    } catch { /* Browser erlaubt es nicht → SVG-Streifen bleibt */ }
  };
  img.src = svgUrl;
}
function auraSprite(key, defs, live, n, cyc) {
  let url = SPR.get(key);
  if (!url) {
    const frames = Array.from({ length: n }, (_, k) => { const sfx = '_' + k; const d = freezeAt(defs, k / n, k).replace(/id="([^"]+)"/g, `id="$1${sfx}"`); const body = live.replace(/url\(#([^)]+)\)/g, (m, id) => (defs.includes(`id="${id}"`) ? `url(#${id}${sfx})` : m));
      return `<svg x="${k * SW}" y="0" width="${SW}" height="${SH}" viewBox="${SX} ${SY} ${SW} ${SH}" overflow="hidden"><defs>${d}</defs>${body}</svg>`; }).join(''); // v2.33.2: jedes Bild für sich beschnitten (hohe Flammen bluten sonst ins Nachbarbild)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SW * n * 2}" height="${SH * 2}" viewBox="0 0 ${SW * n} ${SH}"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient></defs>${frames}</svg>`;
    url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); SPR.set(key, url);
    rasterSprite(key, url, SW * n * 2, SH * 2);
  }
  // v2.58.2: zusätzlich hart beschneiden – sonst zeigte Chrome den ganzen Bildstreifen (alle Einzelbilder quer über den Tisch)
  return `<g class="wfa" clip-path="url(#kh-wsclip)"><clipPath id="kh-wsclip" clipPathUnits="userSpaceOnUse"><rect x="${SX}" y="${SY}" width="${SW}" height="${SH}"/></clipPath><svg class="wspr" x="${SX}" y="${SY}" width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}" overflow="hidden"><image class="wsheet n${n}" href="${url}" width="${SW * n}" height="${SH}" preserveAspectRatio="none" style="--sw:-${SW * n}px;animation-duration:${(+cyc).toFixed(2)}s"/></svg></g>`;
}

export function weaponAura(level, art, id = null, tag = '') {
  const L = Number(level) || 0; const A = AURA[L]; const G = GLOW[L]; const Q = AURA2[L]; if (!A || !G) return { defs: '', back: '', front: '' };
  const S1 = '1;4;8;2;6;3;9;5', S2 = '7;2;5;9;1;6;3;8';
  // v2.9.5 (Alp): Seltenheit bestimmt die Wucht – gleicher Effekt je Stufe, aber Größe/Wildheit/Tempo nach Seltenheit (grau +6 < mythisch +6)
  const RK = { gewoehnlich: .45, selten: .62, episch: .8, legendaer: 1, mythisch: 1.22 }; const rar = (id && BOX_ITEMS[id]?.rarity) || 'legendaer'; const k = RK[rar] || 1; const sfx = rar.slice(0, 2);
  const q0 = Q[0] * k, q1 = Q[1] * k * (LASERS.has(id) ? .22 : 1), q2 = Q[2] / Math.min(1, k + .15); // v2.18.4: Laser-Klingen bleiben gerade
  const defs = (L === 5 ? flameFilter('wa5' + sfx, '#2E7BFF', q0 * 1.05, q1 * 1.35, .55) + flameFilter('wc5' + sfx, '#CFE6FF', Math.max(1.2, q0 * .45), q1 * .7, .4) : wfilter('wa' + L + sfx, A.c, q0, q1, A.f, q2, S1, .7)) + (L === 3 || L === 4 || L === 8 || L === 9 ? wfilter('wb' + L + sfx, A.core, Math.max(1.2, q0 - 1.6), q1 * .5, A.f * 1.4, q2 * 1.3, S2, .35) : '');
  // v2.9.2 (Alp): +5 zusätzlich ein weiter, hellblauer Außenschein; +6 schwarze Blitz-Umrandung außen (so erkennt man +6 sofort)
  const OUT = { 7: ['#0B7A2E', 3.0, 1.3, .06, .7, 1], 8: ['#2BD2FF', 3.6, 1.35, .04, .7, 1.6], 9: ['#1A0000', 4.4, 1.45, '.03 .12', .5, .4], /* v2.18.1 (Alp): Außengröße wächst Stufe für Stufe */ 10: ['#0A0220', 6, 1.6, .02, 1.6, 1.4] }[L];
  // v2.33.2 (Alp: „Zacken zu schwarzen Flammen, die stark blitzen und hoch brennen“): +10 = violetter Flammenrand + schwarze Flammenzungen darin
  const outer = (L === 10 ? flameFilter('wo10' + sfx, '#9B4DFF', q0 * .6 + 3.8 * k, q1 * 1.45, .45) + flameFilter('wk10' + sfx, '#05010C', q0 * .45 + 2.8 * k, q1 * 1.25, .38) : OUT ? wfilter('wo' + L + sfx, OUT[0], q0 + OUT[1] * k, q1 * OUT[2], OUT[3], OUT[4], '3;7;1;9;5;2;8;4', OUT[5]) : L === 6 ? wfilter('wo6' + sfx, '#0B0B14', q0 + 4.4 * k, q1 * 1.35, .16, .55, '3;7;1;9;5;2;8;4', .15).replace('numOctaves="1"', 'numOctaves="2"') : '')
    .replace('x="-60%" y="-50%" width="220%" height="220%"', 'x="-70%" y="-55%" width="240%" height="240%"'); // Außenschicht braucht mehr Platz
  const W = [0, 1, 1.3, 1.6, 1.8, 2, 2.3, 2.2, 2.4, 2.4, 2.8][L] * (.55 + .45 * k);
  const rim = `<g class="wgl" style="--gc:${G}">${(L === 6 ? [[2.2, .95]] : L === 10 ? [[3.4, 1]] : L >= 7 ? [[2.6, .9]] : [[9, .14], [6, .28], [3.2, .55]]).map(([w, o]) => `<g class="wgs" style="--gw:${(w * W).toFixed(1)}px;opacity:${o}">${art}</g>`).join('')}</g>`;
  const auraLive = `<g class="wfa">${outer ? `<g filter="url(#wo${L}${sfx})"${L === 5 ? ' opacity=".75"' : ''}>${art}</g>` : ''}<g filter="url(#wa${L}${sfx})">${art}</g>${L === 3 || L === 4 || L === 8 || L === 9 ? `<g filter="url(#wb${L}${sfx})">${art}</g>` : ''}${L === 5 ? `<g filter="url(#wc5${sfx})">${art}</g>` : ''}${L === 10 ? `<g filter="url(#wk10${sfx})">${art}</g>` : ''}</g>`;
  // v2.15 (Alp: „flüssig ohne Abstriche“): die Filter-Aura wird einmal in Einzelbilder vorgerechnet und nur noch abgespielt
  const aura = SPRITES && typeof document !== 'undefined' ? auraSprite(`${L}|${rar}|${id || ''}${tag}`, defs + outer, auraLive, L === 5 || L === 10 ? 12 : 8, L === 5 ? 1.1 : L === 10 ? .9 : q2) : auraLive;
  const [tx, ty] = (id && WTOP[id]) || [100, 44];
  const flames = ''; // v2.11 (Alp): keine drei Flammen oben mehr – stattdessen brennt die Aura selbst (s. AURA[5].f) mit aufsteigender blauer Glut
  const ground = ''; // v2.9.4 (Alp): kein runder Bodenschein mehr unter der Waffe
  const zh = tag === '~zh' || tag === '~off'; // v2.19.6 (Alp): Zweihand – keine Bodenfunken unter Schild/Waffe
  const sparks = !zh && (L === 5 || L === 9) ? `<g class="wsp${L === 5 ? ' blue' : ' hell'}">${[[84, 150, 0], [104, 146, .5], [92, 158, 1], [110, 154, 1.5], [80, 140, 2], [98, 150, 2.5], [88, 146, 3], [106, 158, 3.5]].map(([x, y, d], k) => `<path class="sp" style="animation-delay:-${d}s" d="M${x} ${y - 3.5}L${x + 1.2} ${y - 1.2}L${x + 3.5} ${y}L${x + 1.2} ${y + 1.2}L${x} ${y + 3.5}L${x - 1.2} ${y + 1.2}L${x - 3.5} ${y}L${x - 1.2} ${y - 1.2}z" fill="${L === 5 ? (k % 3 ? '#BFE3FF' : '#2E7BFF') : (k % 3 ? '#FFB020' : '#FF4A1C')}"/>`).join('')}</g>` : '';
  // v2.14 geheime Stufen: Extras ohne Filter (laufen flüssig) – Scan-Laser, kreisendes Plasma, Sterne und Komet
  const hid = L >= 6 ? hiddenFx(L, art, sfx, id) : { defs: '', back: '' };
  // v2.33.2 (Alp): keine harten Zacken mehr bei +10 – die schwarzen Flammen (Aura) übernehmen; Blitze bleiben (w10z)
  return { defs: (aura === auraLive ? defs + outer : '') + hid.defs, back: (L >= 6 ? `${ground}${aura}${rim}${sparks}` : `${ground}${rim}${aura}${sparks}`) + hid.back, front: flames };
}
// v2.17.1 (Alp: „+10 muss böse aussehen, kein Krikelkrakel“): harte schwarze Kante mit lila Rand …
const shardFilter = (id, col, r, sc) => `<filter id="${id}" x="-60%" y="-30%" width="220%" height="160%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="${r.toFixed(1)}" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.09 0.05" numOctaves="2" seed="2" result="n"><animate attributeName="seed" values="2;5;8;3" dur=".6s" calcMode="discrete" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="d" in2="n" scale="${sc.toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="a"/><feComponentTransfer in="a" result="h"><feFuncA type="discrete" tableValues="0 0 1 1"/></feComponentTransfer><feFlood flood-color="${col}"/><feComposite in2="h" operator="in" result="c"/><feMorphology in="h" operator="erode" radius="1" result="e"/><feComposite in="h" in2="e" operator="out" result="edge"/><feFlood flood-color="#7A2CFF"/><feComposite in2="edge" operator="in" result="ec"/><feMerge><feMergeNode in="c"/><feMergeNode in="ec"/></feMerge></filter>`;
// … plus schwarze Klingen (Variante A+B): schwarze Zacken brechen entlang der Waffe heraus, 3 Bilder im Wechsel (ohne Filter)
function thorns(id, k = 1) {
  // v2.18.1 (Alp: „Zacken müssen aus der Waffe herauswachsen“): schmale Dornen sitzen HINTER der Waffe auf ihrer Mittellinie,
  // ihr Fuß verschwindet unter dem Gegenstand – sichtbar wird nur, was aus der Kante herauswächst. Gleiche Plätze, 3 Längen im Wechsel (pulsieren nach außen).
  const [tx, ty] = (id && WTOP[id]) || [100, 44]; const gx = 93, gy = 128; const dx = tx - gx, dy = ty - gy, len = Math.hypot(dx, dy) || 1; const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const sp = Array.from({ length: 16 }, (_, i) => { const t = .06 + (i / 15) * .9; return { t, side: i % 2 ? 1 : -1, L: (17 + rnd() * 10) * k * (.8 + t * .5), lean: .25 + rnd() * .3, w: 2.6 + rnd() * 1.4 }; });
  const frame = (m) => { let d = '';
    for (const [j, q] of sp.entries()) { const bx = gx + dx * q.t + nx * q.side * 2.5, by = gy + dy * q.t + ny * q.side * 2.5; const L2 = q.L * m[j % 3];
      const px = bx + (nx * q.side + ux * q.lean) * L2, py = by + (ny * q.side + uy * q.lean) * L2;
      d += `M${(bx - ux * q.w).toFixed(1)} ${(by - uy * q.w).toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}L${(bx + ux * q.w).toFixed(1)} ${(by + uy * q.w).toFixed(1)}Z`; }
    const tp = 20 * k * m[0]; d += `M${(tx + nx * 3).toFixed(1)} ${(ty + ny * 3).toFixed(1)}L${(tx + ux * tp).toFixed(1)} ${(ty + uy * tp).toFixed(1)}L${(tx - nx * 3).toFixed(1)} ${(ty - ny * 3).toFixed(1)}Z`; return d; };
  const M = [[1, .7, .85], [.75, 1, .7], [.85, .75, 1]];
  return `<g class="wthorn">${M.map((m, f) => `<path d="${frame(m)}" fill="#05010C" stroke="#8A3BFF" stroke-width=".8" stroke-linejoin="miter" opacity="${f ? 0 : 1}"><animate attributeName="opacity" values="${['1;0;0', '0;1;0', '0;0;1'][f]}" dur=".45s" calcMode="discrete" repeatCount="indefinite"/></path>`).join('')}</g>`;
}
// v2.19.6 (Alp: „bei +10 muss der Effekt sich auch dem Schild anpassen“): Zacken strahlenförmig rund um den Schild
const SHIELD_OFF = new Set(['ding:ritterwacht', 'ding:bauernkrieger', 'ding:drachenwacht']);
function shieldThorns(k = 1) {
  const cx = 91, cy = 121, R = 17; let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const sp = Array.from({ length: 14 }, (_, i) => ({ a: (i / 14) * Math.PI * 2 + rnd() * .2, L: (14 + rnd() * 10) * k, w: .16 + rnd() * .08 }));
  const frame = (m) => sp.map((q, j) => { const L2 = q.L * m[j % 3]; const b1 = [cx + Math.cos(q.a - q.w) * R, cy + Math.sin(q.a - q.w) * R], b2 = [cx + Math.cos(q.a + q.w) * R, cy + Math.sin(q.a + q.w) * R], p = [cx + Math.cos(q.a) * (R + L2), cy + Math.sin(q.a) * (R + L2)];
    return `M${b1[0].toFixed(1)} ${b1[1].toFixed(1)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}L${b2[0].toFixed(1)} ${b2[1].toFixed(1)}Z`; }).join('');
  const M = [[1, .7, .85], [.75, 1, .7], [.85, .75, 1]];
  return `<g class="wthorn">${M.map((m, f) => `<path d="${frame(m)}" fill="#05010C" stroke="#8A3BFF" stroke-width=".8" stroke-linejoin="miter" opacity="${f ? 0 : 1}"><animate attributeName="opacity" values="${['1;0;0', '0;1;0', '0;0;1'][f]}" dur=".45s" calcMode="discrete" repeatCount="indefinite"/></path>`).join('')}</g>`;
}
const STAR4 = (x, y, r) => `M${x} ${y - r}L${x + r * .3} ${y - r * .3}L${x + r} ${y}L${x + r * .3} ${y + r * .3}L${x} ${y + r}L${x - r * .3} ${y + r * .3}L${x - r} ${y}L${x - r * .3} ${y - r * .3}z`;
// v2.14.3 (Alp): Blitze direkt an der Waffe – Punkte entlang Griff → Spitze, knapp neben der Silhouette
function zapPts(id, n) {
  const [tx, ty] = (id && WTOP[id]) || [100, 44]; const gx = 90, gy = 150; const dx = tx - gx, dy = ty - gy, len = Math.hypot(dx, dy) || 1; const nx = -dy / len, ny = dx / len;
  return Array.from({ length: n }, (_, k) => { const t = .12 + (k / Math.max(1, n - 1)) * .85; const side = k % 2 ? 1 : -1; const off = 9 + (k % 3) * 2;
    return [gx + dx * t + nx * off * side, gy + dy * t + ny * off * side, Math.atan2(ny * side, nx * side) * 180 / Math.PI, side > 0 ? 0 : 1]; });
}
const ZAP = (pts, col2, col1 = col2, w = 1.5) => pts.map(([x, y, r, f], k) => `<path class="z z${k % 6}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)}) scale(${f ? -1 : 1} 1)" d="M0 0l3 -4 2 3 4 -6 1 4 5 -5" fill="none" stroke="${k % 2 ? col1 : col2}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
function hiddenFx(L, art, sfx, id) {
  if (L === 6) return { defs: '', back: `<g class="w6z">${ZAP(zapPts(id, 6), '#C04CFD')}</g>` }; // v2.14 (Alp): ab und zu kleine lila Entladungen, direkt an der Waffe
  if (L === 7) return { defs: `<mask id="wm7${sfx}" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><g class="wmask">${art}</g></mask>`,
    back: `<g class="w7scan" mask="url(#wm7${sfx})"><rect class="sl" x="40" y="10" width="120" height="3" fill="#E9FFE0"/><rect class="sl b" x="40" y="10" width="120" height="2" fill="#39FF6A"/></g>`
      + `<g class="w7z">${ZAP(zapPts(id, 5), '#39FF6A', '#B6FFC8', 1.6)}</g>` };
  if (L === 8) return { defs: '', back: `<g class="w8orb">${[0, 1, 2, 3, 4].map((k) => `<circle class="o o${k}" cx="${96 + Math.cos(k * 1.2566) * 44}" cy="${92 + Math.sin(k * 1.2566) * 58}" r="${k % 2 ? 3 : 4.2}" fill="#fff" stroke="${k % 2 ? '#2BD2FF' : '#FF3CE0'}" stroke-width="2.2"/>`).join('')}</g>` };
  if (L === 9) return { defs: '', back: '' }; // v2.14.3 (Alp): keine wandernden roten Striche mehr – Glut steigt weiter auf (wsp hell)
  return { defs: `<linearGradient id="kosmos-rb" gradientUnits="userSpaceOnUse" spreadMethod="repeat" x1="60" y1="20" x2="130" y2="90"><stop offset="0" stop-color="#FF3CAC"/><stop offset=".33" stop-color="#784BFF"/><stop offset=".66" stop-color="#2BD2FF"/><stop offset="1" stop-color="#FF3CAC"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="70 70" dur="2s" repeatCount="indefinite"/></linearGradient>`,
    back: `<g class="w10st">${[[56, 40, 5], [138, 54, 4], [62, 150, 4], [134, 156, 5.5], [98, 18, 4.5], [48, 98, 3.5], [146, 108, 4], [118, 26, 3]].map(([x, y, r], k) => `<path class="st s${k % 4}" d="${STAR4(x, y, r)}" fill="#fff"/>`).join('')}</g><g class="w6z w10z">${ZAP(zapPts(id, 8), '#C9A6FF', '#FFFFFF', 1.7)}</g>` };
}

// v2.7 (Alp 03.12.): Wirtschaft nur mit Dublonen – gleich wie supabase/v2.7-wirtschaft.sql (Test prüft)
// Uppen: Kosten je Versuch, Chance (%), Bruchgefahr ohne Trank (%). Trank: +20 %; bei Fehlschlag bleibt die Stufe – ab +3 fällt sie mit 25 % eine Stufe (v2.9.6).
export const ENH = {
  dub: [10, 20, 40, 60, 100, 150, 150, 150, 150, 150], chance: [90, 65, 50, 40, 25, 15, 15, 15, 15, 15], brk: [0, 0, 10, 20, 30, 50, 50, 50, 50, 50], luck: 20, luckBig: 40, luckDrop: 25, luckDropFrom: 3,
  shown: 6, max: 10, // v2.14 (Alp): +7 … +10 sind geheim – gleiche Kosten/Chancen wie +6, nirgends angekündigt
};
export const SALVAGE = { // Verwerten: Dublonen und Trank-Chance (%) je Seltenheit
  dub: { gewoehnlich: 2, selten: 5, episch: 10, legendaer: 25, mythisch: 60 },
  trank: { gewoehnlich: 5, selten: 5, episch: 10, legendaer: 20, mythisch: 35 },
};
export const LUCK_PRICE = 40;
// v2.7 Belohnungen je Partie (nur für Anzeige/Tutorial; gebucht wird in shop_credit_game)
export const EARN = { partie: 10, quartett: 5, quartettMax: 5, platz2: 10, sieg: 25, tag: 25, welcome: { dub: 100, boxes: 3, luck: 2 } };
export const RAR_ORDER = { mythisch: 5, legendaer: 4, episch: 3, selten: 2, gewoehnlich: 1 };
