import { SHOP_DESIGNS } from '../js/theme.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SHOP_AVATARS, shopAvatar, shopAvatarFull, SHOP_AVATAR_FULL_CSS } from '../js/shopavatars.js';
import { SHOP_SAYINGS, SHOP_EMOTES as ALL_EMOTES, SHOP_CUSTOM, renderShop } from '../js/shop.js';
const SHOP_EMOTES = ALL_EMOTES.filter((x) => !x.draft); // v2.19: Entwürfe (nur Admins) sind noch nicht im Verkauf


test('Shop enthält 23 eindeutige Avatare mit den vereinbarten Preisen', () => {
  assert.equal(SHOP_AVATARS.length, 26);
  assert.equal(new Set(SHOP_AVATARS.map((item) => item.id)).size, 26);
  for (const item of SHOP_AVATARS) {
    assert.ok(item.id && item.name);
    assert.ok(['selten', 'episch', 'legendaer', 'kult'].includes(item.tier));
    assert.equal(item.price, { selten: 60, episch: 90, legendaer: 150, kult: 120 }[item.tier]);
  }
});

test('Jeder Shop-Avatar rendert eigenständiges SVG-Markup', () => {
  for (const item of SHOP_AVATARS) {
    const html = shopAvatar(item.id);
    assert.match(html, /<svg\b/);
    assert.match(html, new RegExp('data-avatar="' + item.id + '"'));
  }
});

test('Shop-Sprüche entsprechen exakt dem freigegebenen Katalog und den Preisen', () => {
  assert.deepEqual(SHOP_SAYINGS.map(({text,price})=>[text,price]), [
    ['👍👍',10],
    ['Passt schon, passt schon!',10],
    ['BLABLABLABLA!!',10],
    ['Nico, schrei nicht!',10],
    ['Das ist eine gute Idee!',10],
    ['IHH, du Ekliger!',10],
    ['Bastard',10],
    ['Ich habe nur gute Ideen',20],
    ['Ich bin das dicke Huhn und gehe heute schwimmen',10],
    ['Hey, du bist eine dumme Kuh!',10],
    ['Ich habe Hunger',10],
    ['Bau mal einen',10],
    ['Lass uns auf einen Kurzen zu den ukrainischen Nachbarn',10],
    ['Schmatz nicht!!',10],
    ['Can I ask you by any chance how old you are? 📱',10]
  ]);
  assert.equal(new Set(SHOP_SAYINGS.map((item) => item.id)).size, 15);
});

test('Shop-Modul exportiert den vereinbarten renderShop-Einstieg', () => {
  assert.equal(typeof renderShop, 'function');
});


test('Shop-Demo verwendet die echten Artikel-IDs und Preise statt einer veralteten Kopie', () => {
  const demo = readFileSync(new URL('../shop-demo.html', import.meta.url), 'utf8');
  assert.ok(demo.includes("import { renderShop, SHOP_SAYINGS } from './js/shop.js';"));
  assert.ok(demo.includes("import { SHOP_AVATARS } from './js/shopavatars.js';"));
  assert.ok(demo.includes('Object.fromEntries([...SHOP_AVATARS,...SHOP_SAYINGS]'));
  assert.match(demo, /spruch-nico/);
  assert.match(demo, /spruch-gute-ideen/);
});

test('Shop-SQL beschränkt Schreib-RPCs auf angemeldete Nutzer', () => {
  const sql = readFileSync(new URL('../supabase/v0.48-shop.sql', import.meta.url), 'utf8');
  assert.ok(sql.includes('revoke all on function public.record_results(uuid, jsonb) from public, anon, authenticated;'));
  assert.ok(sql.includes('grant execute on function public.record_results(uuid, jsonb) to authenticated;'));
  assert.ok(sql.includes('revoke all on function public.shop_credit_game_winners(uuid) from public, anon, authenticated;'));
});

test('Datenbank-Preisliste kennt jeden Shop-Artikel mit demselben Preis wie die App', () => {
  const sql = readFileSync(new URL('../supabase/v2.1.4-designs.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v0.48-shop.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v0.58-neue-charaktere.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v0.67-emotes.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.1.4-designs.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.10-waffenschaden.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.11-waffenschaden-plus.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.19-spezialattacke.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.19.3-spezial-preis.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.20-flaechenschaden.sql', import.meta.url), 'utf8');
  for (const item of [...SHOP_AVATARS, ...SHOP_SAYINGS, ...SHOP_EMOTES]) assert.ok(sql.includes(`when '${item.id}' then ${item.price}`), `${item.id} fehlt oder falscher Preis in der SQL`);
  for (const item of SHOP_AVATARS) assert.ok(sql.includes(`'${item.id}'`), `${item.id} fehlt in shop_set_avatar`);
  for (const d of SHOP_DESIGNS.filter((x) => x.price)) assert.ok(sql.includes(`when '${d.id}' then ${d.price}`), `${d.id} fehlt oder falscher Preis in der SQL`); // v2.1.4
});

test('Jeder Avatar hat einen ganzen Körper (Shop + Startseite) mit Kopf, Körper und Bewegung', () => {
  for (const item of SHOP_AVATARS) {
    const html = shopAvatarFull(item.id);
    assert.match(html, /viewBox="0 0 120 200"/, item.id);
    assert.match(html, /class="sa-body"[^>]*>\s*\S/, `${item.id}: Körper fehlt`);
    assert.match(html, /class="sa-head"/, item.id);
    assert.match(html, new RegExp(`data-motion="${item.motion}"`), item.id);
  }
  assert.match(SHOP_AVATAR_FULL_CSS, /\.shop-avatar-full \.sa-low\{display:none\}/);
  assert.equal(shopAvatarFull('gibt-es-nicht'), '');
});

test('v0.55 Dublonen-SQL: Wächter, Revanche per RPC, Beträge und Tagesgrenze passen zur App', () => {
  const sql = readFileSync(new URL('../supabase/v0.55-dublonen-sicherheit.sql', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const game = readFileSync(new URL('../js/game.js', import.meta.url), 'utf8');
  // Wächter auf games: Insert nur im Warteraum, Mitspieler nur per RPC, beendete Spiele fest
  assert.match(sql, /create trigger games_guard before insert or update on public\.games/);
  assert.match(sql, /Neue Spiele beginnen im Warteraum/);
  assert.match(sql, /Mitspieler ändern sich nur über Beitreten\/Verlassen/);
  assert.match(sql, /Beendete Spiele sind abgeschlossen/);
  // echte Partie: ≥ 3 Konten, ≥ 6 Minuten (Serverzeit), ≥ 25 Züge
  assert.match(sql, />= 3\s/); assert.match(sql, /now\(\) - g\.created_at >= interval '6 minutes'/); assert.match(sql, />= 25;/);
  // Beträge + Tagesgrenze
  assert.match(sql, /\('partie', 2\)/); assert.match(sql, /\('quartett', 5 \* least\(v_q, 5\)\)/); assert.match(sql, /then 10 else 0/); assert.match(sql, /select 60 - /);
  // Revanche läuft über die Server-Funktion (mit Rückfall, solange das SQL fehlt)
  assert.match(sql, /grant execute on function public\.create_rematch\(uuid, uuid, text, jsonb, jsonb\) to authenticated/);
  assert.match(app, /sb\.rpc\('create_rematch'/);
  // Siegertreppchen kennt alle Buchungsarten aus dem SQL
  for (const kind of ['partie', 'quartett', 'sieg']) { assert.match(sql, new RegExp(`'${kind}'`)); assert.match(game, new RegExp(`${kind}: '`)); }
  assert.match(app, /sb\.rpc\('shop_my_rewards'/);
});

test('v0.58: zwei Gratis-Sprüche – nur Sprüche, höchstens 2, App und SQL passen zusammen', () => {
  const sql = readFileSync(new URL('../supabase/v0.58-neue-charaktere.sql', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(sql, /function public\.shop_claim_free\(p_item_id text\)/);
  assert.match(sql, /if v_used >= 2 then/);
  assert.match(sql, /not like 'spruch-%'/);
  assert.match(sql, /check \(price >= 0\)/);
  for (const item of SHOP_SAYINGS) assert.ok(sql.includes(`'${item.id}'`), item.id);
  assert.match(app, /sb\.rpc\('shop_claim_free'/);
  assert.match(app, /2 - freeUsed/);
});

test('v0.61: Emote „Verprügeln“ – im Shop, SQL-Preis aktuell, App erlaubt es Käufern und Admins', () => {
  assert.deepEqual(SHOP_EMOTES.map(({ id, price }) => [id, price]).slice(0, 1), [['emote-pruegel', 100]]);
  const sql = readFileSync(new URL('../supabase/v0.67-emotes.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.1.4-designs.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.10-waffenschaden.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.11-waffenschaden-plus.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.19-spezialattacke.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.19.3-spezial-preis.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.20-flaechenschaden.sql', import.meta.url), 'utf8');
  // die neue shop_buy kennt weiterhin alle Avatare und Sprüche (sie ersetzt die Funktion komplett)
  for (const item of [...SHOP_AVATARS, ...SHOP_SAYINGS, ...SHOP_EMOTES]) assert.ok(sql.includes(`when '${item.id}' then ${item.price}`), item.id);
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /function canPunch\(\) \{ return !!ui\.isAdmin \|\| shopMe\.owned\.has\('emote-pruegel'\); \}/);
});

test('v0.63: Eigener Spruch – Preis in shop_buy, nur mit Kauf speicherbar, max. 40 Zeichen, Mitspieler sehen nur den hinterlegten Text', () => {
  assert.deepEqual([SHOP_CUSTOM.id, SHOP_CUSTOM.price, SHOP_CUSTOM.max], ['spruch-eigener', 50, 40]);
  const sql = readFileSync(new URL('../supabase/v0.63-eigener-spruch.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.1.4-designs.sql', import.meta.url), 'utf8');
  for (const item of [...SHOP_AVATARS, ...SHOP_SAYINGS, ...SHOP_EMOTES.filter((x) => !x.scene), SHOP_CUSTOM]) assert.ok(sql.includes(`when '${item.id}' then ${item.price}`), item.id); // Stand v0.63 (Theater-Emotes kamen mit v0.67)
  assert.match(sql, /item_id = 'spruch-eigener'/);
  assert.match(sql, /char_length\(v\) > 40/);
  assert.match(sql, /revoke all on public\.shop_custom_sayings from public, anon, authenticated/);
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /sb\.rpc\('shop_set_custom_saying'/);
  assert.match(app, /customSayings\.get\(userOfSeat\(payload\.seat\)\) === payload\.text/);
});

test('v0.67: Figuren-Theater-Emotes im Shop – teurer als Sprüche, SQL kennt sie, App schaltet nur Käufer/Admins frei', () => {
  const theater = SHOP_EMOTES.filter((x) => x.scene);
  assert.deepEqual(theater.map((x) => x.scene).sort(), ['baum', 'flaeche', 'laugh', 'schleim', 'spezial', 'torte', 'verschwoerung', 'waffe', 'waffe2']);
  const maxSaying = Math.max(...SHOP_SAYINGS.map((x) => x.price));
  for (const e of theater) assert.ok(e.price > maxSaying, `${e.id} muss teurer sein als Sprüche`);
  const sql = readFileSync(new URL('../supabase/v0.67-emotes.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.1.4-designs.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.10-waffenschaden.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.11-waffenschaden-plus.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.19-spezialattacke.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.19.3-spezial-preis.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.20-flaechenschaden.sql', import.meta.url), 'utf8');
  for (const item of [...SHOP_AVATARS, ...SHOP_SAYINGS, ...SHOP_EMOTES, SHOP_CUSTOM]) assert.ok(sql.includes(`when '${item.id}' then ${item.price}`), item.id);
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /function canScene\(kind\) \{ return !!ui\.isAdmin \|\| shopMe\.owned\.has\(SCENE_ITEM\[kind\]\); \}/);
  assert.match(app, /if \(!SCENE_OK\.includes\(kind\) \|\| !canScene\(kind\)\) return;/);
});

test('v2.7 Wirtschaft: Uppen, Verwerten, Kiste, Trank und Belohnungen in App und SQL gleich', async () => {
  const { ENH, SALVAGE, RARITIES, LUCK_PRICE, EARN } = await import('../js/outfits.js');
  const sql = readFileSync(new URL('../supabase/v2.7-wirtschaft.sql', import.meta.url), 'utf8');
  const sqlE = readFileSync(new URL('../supabase/v2.14-geheime-stufen.sql', import.meta.url), 'utf8'); // v2.14: Uppen bis +10
  const arr = (name) => (new RegExp(name + " int\\[\\] := '\\{([0-9,]+)\\}'").exec(sqlE) || [])[1];
  assert.equal(arr('dubs'), ENH.dub.join(','));
  assert.equal(arr('chances'), ENH.chance.join(','));
  assert.equal(arr('breaks'), ENH.brk.join(','));
  assert.match(sql, new RegExp('case when p_luck then ' + ENH.luck + ' else 0'));
  const rar = (o) => "'gewoehnlich' then " + o.gewoehnlich + " when 'selten' then " + o.selten + " when 'episch' then " + o.episch + " when 'legendaer' then " + o.legendaer + ' else ' + o.mythisch;
  assert.match(sql, new RegExp('v_dub := case v_rar when ' + rar(SALVAGE.dub)));
  assert.match(sql, new RegExp(rar(SALVAGE.trank)));
  assert.match(sql, new RegExp("v_ref := case v_rar when 'gewoehnlich' then " + RARITIES.gewoehnlich.refund + " when 'selten' then " + RARITIES.selten.refund + " when 'episch' then " + RARITIES.episch.refund + ' else ' + RARITIES.legendaer.refund));
  assert.match(sql, new RegExp('balance - ' + LUCK_PRICE + ', luck = luck \\+ 1'));
  assert.match(sql, new RegExp("\\('partie', " + EARN.partie + '\\)'));
  assert.match(sql, new RegExp("\\('quartett', " + EARN.quartett + ' \\* least\\(v_q, ' + EARN.quartettMax + '\\)\\)'));
  assert.match(sql, new RegExp('then ' + EARN.platz2 + ' else 0'));
  assert.match(sql, new RegExp("\\('sieg', case when v_win then " + EARN.sieg));
  assert.match(sql, new RegExp("\\('tag', case when v_first then " + EARN.tag));
  assert.match(sql, new RegExp('values \\(new.id, ' + EARN.welcome.dub + ', ' + EARN.welcome.boxes + ', ' + EARN.welcome.luck + '\\)'));
});

test('v2.8 Tutorial: alle Karten rendern, letzte hat Fertig, keine Spielregeln', async () => {
  const { tutorialBody, TUT_STEPS } = await import('../js/tutorial.js');
  assert.equal(TUT_STEPS.length, 8);
  TUT_STEPS.forEach((_, k) => { const h = tutorialBody(k); assert.match(h, /class="tut"/); assert.doesNotMatch(h, /undefined|NaN/); });
  assert.match(tutorialBody(7), /data-m="tutDone"/);
  assert.match(tutorialBody(0), /Überspringen/);
});

test('v2.9.6 Trank ab +3: Absturz-Chance in App und SQL gleich', async () => {
  const { ENH } = await import('../js/outfits.js');
  const sql = readFileSync(new URL('../supabase/v2.9.6-uppen-trank.sql', import.meta.url), 'utf8');
  assert.match(sql, new RegExp('p_luck and inv.plus >= ' + ENH.luckDropFrom + ' and random\\(\\) \\* 100 < ' + ENH.luckDrop));
});

test('v2.16 Kiste neu, Wrack, Doppelte: App und SQL gleich', async () => {
  const { WAFFE_BOX_PRICE, BOX_BONUS, DUPE_MAX, REPAIR } = await import('../js/outfits.js');
  const sql = readFileSync(new URL('../supabase/v2.16-kiste-neu.sql', import.meta.url), 'utf8') + readFileSync(new URL('../supabase/v2.17-grosser-trank.sql', import.meta.url), 'utf8');
  assert.match(sql, new RegExp(`v_cost := ${WAFFE_BOX_PRICE}`));
  assert.match(sql, /since_wlegend \+ 1 >= 15/);
  { const t = readFileSync(new URL('../supabase/v2.18.5-truhe.sql', import.meta.url), 'utf8'); const { BOX_PRICE, BOX_WEAPON, RARITIES } = await import('../js/outfits.js'); // v2.18.5 eine Truhe
    assert.match(t, new RegExp(`r < ${(BOX_BONUS.trank1 / 100).toFixed(2)} then v_bonus := 'trank'`));
    assert.match(t, new RegExp(`r < ${((BOX_BONUS.trank1 + BOX_BONUS.trankGross) / 100).toFixed(2)} then v_bonus := 'trankgross'`));
    assert.match(t, new RegExp(`r < ${((BOX_BONUS.trank1 + BOX_BONUS.trankGross + BOX_BONUS.dub) / 100).toFixed(2)} then v_bonus := 'dub'`));
    assert.match(t, new RegExp(`v_cost int := ${BOX_PRICE};`)); assert.match(t, new RegExp(`random\\(\\) < ${(BOX_WEAPON / 100).toFixed(2)} then`));
    const L = RARITIES.legendaer.chance / 100, E = L + RARITIES.episch.chance / 100, S = E + RARITIES.selten.chance / 100;
    assert.match(t, new RegExp(`r < ${L.toFixed(2)} then 'legendaer' when r < ${E.toFixed(2)} then 'episch' when r < ${S.toFixed(2)} then 'selten'`)); }
  assert.match(sql, new RegExp(`inv.plus >= ${DUPE_MAX} then raise`));
  assert.match(sql, new RegExp(`'gewoehnlich' then ${REPAIR.gewoehnlich} when 'selten' then ${REPAIR.selten} when 'episch' then ${REPAIR.episch} when 'legendaer' then ${REPAIR.legendaer} else ${REPAIR.mythisch}`));
  assert.match(sql, /revoke all on function public\.shop_repair\(text\) from public, anon/);
  assert.match(sql, /revoke all on function public\.shop_upgrade_dupe\(text\) from public, anon/);
});

test('v2.17 großer Glückstrank: Preis und Bonus in App und SQL gleich', async () => {
  const { LUCK_BIG_PRICE, ENH } = await import('../js/outfits.js');
  const sql = readFileSync(new URL('../supabase/v2.17-grosser-trank.sql', import.meta.url), 'utf8');
  assert.match(sql, new RegExp(`balance - ${LUCK_BIG_PRICE}, luck_big = luck_big \\+ 1`));
  assert.match(sql, new RegExp(`case when p_big then ${ENH.luckBig} else 0 end`));
  assert.match(sql, /elsif p_big then v_new := inv\.plus; v_res := 'safe'/);
  assert.match(sql, /revoke all on function public\.shop_buy_luck_big\(\) from public, anon/);
});

test('v2.18.4 Rezepte: App (RECIPES) = Datenbank (kh_recipe), Episch → Legendär, Legendär → Mythisch', async () => {
  const fs = await import('node:fs'); const O = await import('../js/outfits.js');
  const sql = fs.readFileSync(new URL('../supabase/v2.18.4-rezepte.sql', import.meta.url), 'utf8') + fs.readFileSync(new URL('../supabase/v2.19.2-kiste-zweihand.sql', import.meta.url), 'utf8'); // v2.19.2: + Zweihand-Rezepte
  const inSql = Object.fromEntries([...sql.matchAll(/when '(ding:[a-z-]+)' then '(ding:[a-z-]+)'/g)].map((m) => [m[1], m[2]]));
  assert.deepEqual(inSql, O.RECIPES);
  for (const [a, b] of Object.entries(O.RECIPES)) { const ra = O.BOX_ITEMS[a].rarity, rb = O.BOX_ITEMS[b].rarity; assert.ok((ra === 'episch' && rb === 'legendaer') || (ra === 'legendaer' && rb === 'mythisch'), a + ' → ' + b); }
  assert.match(sql, /when 'episch' then 4 else 2/);
  assert.deepEqual(O.RECIPE_NEED, { episch: 4, legendaer: 2 });
});

test('v2.19: Spezialattacke – im Shop (600), Szene je Stufe', async () => {
  const d = ALL_EMOTES.find((x) => x.id === 'emote-spezial'); assert.ok(d && !d.draft && d.scene === 'spezial' && d.price === 400);
  const { sceneScript } = await import('../js/theater.js');
  for (let L = 0; L <= 10; L++) { const sc = sceneScript({ kind: 'spezial', from: 'a', to: 'b', seed: 1, lvl: L, k: 1, order: ['a', 'b', 'c'] }); assert.ok(sc.ms >= 5000 && sc.ms <= 12000, `Stufe ${L}`); assert.ok(sc.props.includes('spcharge'), `Aufladen ${L}`); }
});

test('v2.21 Rezepte: App (recipeList) = Datenbank (kh_recipes), Doppel-Laser + Zweihand', async () => {
  const fs = await import('node:fs'); const O = await import('../js/outfits.js');
  const sql = fs.readFileSync(new URL('../supabase/v2.25-schmiede.sql', import.meta.url), 'utf8'); // v2.25: neueste kh_recipes
  const inSql = [...sql.matchAll(/\('(ding:[a-z0-9-]+)', '(ding:[a-z0-9-]+)', (\d+), '(ding:[a-z0-9-]+)', '([a-z]+)'\)/g)].map((m) => `${m[1]}|${m[2]}|${m[3]}|${m[4]}|${m[5]}`).sort();
  const inApp = O.recipeList().map((r) => `${r.a}|${r.b}|${r.n}|${r.out}|${O.BOX_ITEMS[r.out].rarity}`).sort();
  assert.deepEqual(inSql, inApp);
  assert.equal(Object.keys(O.LASER2).length, 15);
  for (const id of Object.keys(O.LASER2)) { assert.ok(O.dingArt(id).length > 50, id); assert.ok(O.BOX_ITEMS[id].forge, id); }
  assert.ok(O.recipesFor('ding:katana').some((r) => r.out === 'ding:zwillingsklingen'));
  assert.ok(O.recipesFor('ding:laser-rot').some((r) => r.out === 'ding:laser2-rot' && r.n === 2));
});
