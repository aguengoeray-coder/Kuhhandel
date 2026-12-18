// Test-Spieler für den Debug-Modus: spielen zufällig, aber halbwegs sinnvoll
import {
  ANIMAL_BY_ID, possibleTrades, drawForAuction, bid, passAuction, closeAuction, buyPrice,
  pay, startTrade, acceptTrade, counterTrade, ANIMALS, RAT, scoreFor, kursValue,
  ratCurrent, ratLay, ratTake, isTeams, teamPool, teamOf, buzz, rpsPick, RPS, specialDecide, specialStage, specialNumber, specialResult, chooseBlock,
  isDuo, needOf, startPick, startTimeout, vetoDecide, vetoTimeout, duelPick, duelTimeout, duelTargets, playDuell, divideLook, divideChoose, divideTimeout, duoPass, isMoneyCard, isSpecialCard, specialAnimal, moneyValue,
} from '../src/engine.js';

const sum = (a) => a.reduce((x, y) => x + y, 0);
const pick = (arr, rand) => arr[Math.floor(rand() * arr.length)];
const randomCards = (money, n, rand) => {
  const idx = money.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, Math.min(n, money.length));
};

// Gibt den nächsten Spielzug eines Test-Spielers zurück – oder null, wenn gerade kein Test-Spieler dran ist
export function botStep(s, bots, now, rand = Math.random) {
  const isBot = (id) => bots.includes(id);
  const P = (id) => s.players.find((p) => p.id === id);
  // v2.0 Start-Schnick-Schnack-Schnuck: Test-Spieler wählen nach kurzer Bedenkzeit; Zeit um → automatisch
  if (s.phase === 'start' && s.start) {
    if (now >= s.start.until) return startTimeout(s, now);
    const b = s.start.players.find((id) => isBot(id) && !s.start.picks[id]);
    return b && now >= s.start.until - 8000 ? startPick(s, b, pick(RPS, rand), now) : null;
  }

  // v0.77 Zu zweit: Aufteilen – behalten, was zur eigenen Sammlung passt (oder viel Geld ist), sonst abgeben
  if (s.phase === 'divide') {
    if (s.divide.endsAt != null && now >= s.divide.endsAt) return divideTimeout(s, now);
    if (!isBot(s.divide.by)) return null;
    const c = s.divide.card; const me = P(s.divide.by);
    const an = isSpecialCard(c) ? specialAnimal(c) : c;
    const want = isMoneyCard(c) ? moneyValue(c) >= 100 : c === RAT ? false : (me.animals[an] || 0) > 0 || (ANIMAL_BY_ID[an]?.value || 0) >= 500;
    return divideChoose(s, me.id, rand() < (want ? 0.85 : 0.3));
  }
  if (s.phase === 'turn' && isDuo(s)) {
    const cur = s.players[s.turn];
    if (!isBot(cur.id)) return null;
    const trades = possibleTrades(s, cur.id);
    if (s.deck.length > 0 && (trades.length === 0 || rand() < 0.75)) return divideLook(s, cur.id, now);
    if (!trades.length || (s.deck.length === 0 && rand() < 0.2)) return s.deck.length === 0 ? duoPass(s, cur.id) : null;
    const t = pick(trades, rand);
    return startTrade(s, cur.id, t.target, t.animal, randomCards(cur.money, 1 + Math.floor(rand() * 3), rand));
  }
  if (s.phase === 'turn') {
    const cur = s.players[s.turn];
    if (!isBot(cur.id)) return null;
    const trades = possibleTrades(s, cur.id);
    if (!s.mustDraw && (s.hands?.[cur.id] || []).includes('duell') && rand() < 0.3) { const dt = duelTargets(s, cur.id); if (dt.length) { const t = pick(dt, rand); return playDuell(s, cur.id, t.target, t.animal, now); } } // v2.33
    if (s.deck.length > 0 && (s.mustDraw || trades.length === 0 || rand() < 0.75)) return drawForAuction(s, cur.id, now);
    if (!trades.length) return null;
    const t = pick(trades, rand);
    return startTrade(s, cur.id, t.target, t.animal, randomCards(cur.money, 1 + Math.floor(rand() * 3), rand));
  }

  if (s.phase === 'auction') {
    const a = s.auction;
    const running = a.endsAt != null && now < a.endsAt;
    if (a.opensAt != null && now < a.opensAt) return null; // Karte wird noch aufgedeckt
    if (a.holdUntil != null && now < a.holdUntil) return null; // alle schauen noch die Scheine an
    if (running) {
      const high = a.high ? a.high.amount : 0;
      // v0.89: Haben alle anderen gepasst, beendet der führende Test-Spieler die Versteigerung („Beenden“)
      if (a.high && isBot(a.high.player) && s.players.filter((p) => p.id !== a.auctioneer && p.id !== a.high.player).every((p) => a.passed.includes(p.id))) return rand() < 0.6 ? passAuction(s, a.high.player, now) : null;
      const candidates = s.players.filter((p) => isBot(p.id) && p.id !== a.auctioneer && !a.passed.includes(p.id) && (!a.high || a.high.player !== p.id));
      if (!candidates.length || rand() > 0.45) return null; // nicht jede Runde reagieren
      const p = pick(candidates, rand);
      const worth = kursValue(a.animal, s.kurse) * 0.5 + 40; // Börsen-Chaos: aktueller Kurs
      const limit = Math.min(worth, sum(p.money) + (rand() < 0.15 ? 60 : 0)); // ab und zu bluffen
      const amt = high + pick([10, 10, 20, 50], rand);
      const cap = a.caps[p.id];
      if (amt <= limit && (cap == null || amt <= cap)) return bid(s, p.id, amt, now);
      return passAuction(s, p.id, now);
    }
    if (!isBot(a.auctioneer)) return null;
    const me = P(a.auctioneer);
    const canBuy = a.high && !a.forced && sum(me.money) >= buyPrice(a);
    return closeAuction(s, a.auctioneer, canBuy && rand() < 0.3 ? 'buy' : 'sell', now);
  }

  if (s.phase === 'rat') {
    const id = ratCurrent(s);
    if (!isBot(id)) return null;
    const p = P(id);
    if (p.money.length === 0 || s.rat.pot.length * 12 > 30 + rand() * 60) return ratTake(s, id);
    const zero = p.money.indexOf(0);
    return ratLay(s, id, zero >= 0 && rand() < 0.7 ? zero : Math.floor(rand() * p.money.length));
  }

  if (s.phase === 'special') {
    const sp = s.special;
    const st = specialStage(s, now);
    if (st === 'countdown') {
      const n = specialNumber(s, now);
      const top = Object.values(sp.buzzes).length ? Math.max(...Object.values(sp.buzzes)) : 0;
      if (!n || n < top) return null;
      const want = s.players.filter((p) => isBot(p.id) && p.id !== sp.revealer && sp.buzzes[p.id] == null
        && (sp.caps[p.id] == null || n <= sp.caps[p.id]) && n <= Math.max(1, Math.floor(p.money.length * 0.6)));
      if (want.length && rand() < 0.35) return buzz(s, pick(want, rand).id, now);
      return null;
    }
    if (st === 'rps') {
      const r = sp.rps;
      const top = Math.max(...Object.values(sp.buzzes));
      const ids = r ? r.players.filter((id) => !r.picks[id]) : Object.keys(sp.buzzes).filter((id) => sp.buzzes[id] === top);
      const bot = ids.find(isBot);
      return bot ? rpsPick(s, bot, pick(RPS, rand), now) : null;
    }
    if (st === 'decide' && isBot(sp.revealer)) {
      const res = specialResult(s);
      const me = P(sp.revealer);
      const buy = res && me.money.length >= res.count && rand() < 0.4;
      return specialDecide(s, sp.revealer, buy ? 'buy' : 'sell', now);
    }
    return null;
  }

  if (s.phase === 'duel' && s.duel) { // v2.33 Duell: Test-Spieler wählen nach kurzer Bedenkzeit, Zeit um → automatisch
    const d = s.duel;
    if (d.until != null && now >= d.until) return duelTimeout(s, now);
    const b = [d.by, d.target].find((id) => isBot(id) && !d.picks[id]);
    return b && (d.until == null || now >= d.until - 8000) && (d.openAt == null || now >= d.openAt) ? duelPick(s, b, pick(RPS, rand), now) : null;
  }
  if (s.phase === 'veto') { // v2.25: Test-Spieler legen ab Kurs 250 Einspruch ein
    if (s.veto.until != null && now >= s.veto.until) return vetoTimeout(s, now);
    if (s.veto.kind === 'geruecht') { const b = s.veto.askers.find((id) => isBot(id) && !s.veto.declined.includes(id)); return b ? vetoDecide(s, b, rand() < 0.3, now) : null; } // v2.57
    if (!isBot(s.veto.target)) return null;
    return vetoDecide(s, s.veto.target, kursValue(s.veto.animal, s.kurse) >= 250, now);
  }
  if (s.phase === 'block') {
    if (!isBot(s.block.player)) return null;
    const p = P(s.block.player);
    const q = isTeams(s) ? teamPool(s, teamOf(s, p.id)) : p; // v0.83 Teams: Quartett des Teams
    const best = ANIMALS.filter((a) => q.animals[a.id] === needOf(s, a.id)).sort((x, y) => scoreFor(q, y.id, false, null, s.need).score - scoreFor(q, x.id, false, null, s.need).score)[0]; // v2.26 Kapitalerhöhung
    return chooseBlock(s, p.id, best.id);
  }

  if (s.phase === 'payment' && s.payment.special) {
    const pm = s.payment;
    if (!isBot(pm.payer)) return null;
    const p = P(pm.payer);
    const order = p.money.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]); // kleinste zuerst
    return pay(s, p.id, order.slice(0, pm.count).map(([, i]) => i));
  }

  if (s.phase === 'payment') {
    const pm = s.payment;
    if (!isBot(pm.payer)) return null;
    const p = P(pm.payer);
    const order = p.money.map((v, i) => [v, i]).sort((x, y) => y[0] - x[0]);
    const idx = [];
    let total = 0;
    for (const [v, i] of order) { if (total >= pm.amount) break; idx.push(i); total += v; }
    return pay(s, p.id, idx);
  }

  if (s.phase === 'trade') {
    const t = s.trade;
    if (!isBot(t.target)) return null;
    const p = P(t.target);
    if (p.money.length === 0 || (t.animal !== RAT && rand() < 0.35) || (t.animal === RAT && rand() < 0.1)) return acceptTrade(s, p.id);
    return counterTrade(s, p.id, randomCards(p.money, 1 + Math.floor(rand() * 3), rand));
  }
  return null;
}

// Wer muss gerade etwas tun? (für den automatischen Sichtwechsel)
export function whoMustAct(s, now) {
  if (s.phase === 'start' && s.start) return s.start.players.find((id) => !s.start.picks[id]) || null;
  if (s.phase === 'turn') return s.players[s.turn].id;
  if (s.phase === 'payment') return s.payment.payer;
  if (s.phase === 'trade') return s.trade.target;
  if (s.phase === 'auction') {
    const running = s.auction.endsAt != null && now < s.auction.endsAt;
    return running ? null : s.auction.auctioneer;
  }
  if (s.phase === 'rat') return ratCurrent(s);
  if (s.phase === 'block') return s.block.player;
  if (s.phase === 'veto') return s.veto.target;
  if (s.phase === 'duel' && s.duel) return [s.duel.by, s.duel.target].find((id) => !s.duel.picks[id]) || null; // v2.33
  if (s.phase === 'divide') return s.divide.by;
  if (s.phase === 'special') {
    const st = specialStage(s, now);
    if (st === 'decide') return s.special.revealer;
    if (st === 'rps') {
      const r = s.special.rps;
      const top = Math.max(...Object.values(s.special.buzzes));
      const ids = r ? r.players.filter((id) => !r.picks[id]) : Object.keys(s.special.buzzes).filter((id) => s.special.buzzes[id] === top);
      return ids[0] || null;
    }
  }
  return null;
}
