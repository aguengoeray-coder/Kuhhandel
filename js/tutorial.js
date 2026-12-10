// v2.8 (Alp 03.12.): Tutorial „Wie werde ich der Beste?“ – Stil B: Pergament-Karten, Börsen-Berta erzählt.
// Erklärt NICHT das Spiel, nur Belohnungen, Kiste, Schmiede/+6, Trank, Prestige und Ranglisten.
import { EARN, ENH, LUCK_PRICE, dingArt, weaponAura } from './outfits.js';

// Börsen-Berta: Kuh mit Zylinder, Monokel und Goldmünze. mood: 'happy' | 'wow' | 'smug' | 'wink'
export function berta(mood = 'happy') {
  const mouth = mood === 'wow' ? '<ellipse cx="60" cy="96" rx="7" ry="8" fill="#5a2330"/>'
    : mood === 'smug' ? '<path d="M50 94 q12 6 22 -3" stroke="#5a2330" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    : '<path d="M48 92 q12 12 24 0" stroke="#5a2330" stroke-width="3.5" fill="#c0475a" stroke-linecap="round"/>';
  const eyeL = mood === 'wink' ? '<path d="M38 66 q6 -5 12 0" stroke="#2b1a10" stroke-width="3.5" fill="none" stroke-linecap="round"/>' : '<circle cx="44" cy="66" r="5" fill="#2b1a10"/><circle cx="45.5" cy="64.5" r="1.6" fill="#fff"/>';
  const brow = mood === 'wow' ? '<path d="M36 54 l14 -4 M68 50 l14 4" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"/>' : '';
  return `<svg class="berta b-${mood}" viewBox="0 0 120 150" aria-hidden="true">
    <ellipse cx="60" cy="146" rx="38" ry="4" fill="rgba(0,0,0,.18)"/>
    <path d="M30 150 q-4 -34 30 -38 q34 4 30 38z" fill="#3b2a4a"/><path d="M52 114 l8 10 l8 -10z" fill="#fff"/><path d="M57 118 h6 l-1 14 h-4z" fill="#c9302c"/>
    <path d="M18 56 q-14 -6 -14 6 q8 6 20 2z" fill="#f4e7d4" stroke="#3b2210" stroke-width="2.5"/><path d="M102 56 q14 -6 14 6 q-8 6 -20 2z" fill="#f4e7d4" stroke="#3b2210" stroke-width="2.5"/>
    <path d="M26 40 q-8 -14 0 -20 q2 10 8 14z M94 40 q8 -14 0 -20 q-2 10 -8 14z" fill="#f2e3b3" stroke="#3b2210" stroke-width="2.5"/>
    <rect x="22" y="34" width="76" height="80" rx="34" fill="#fbf4ea" stroke="#3b2210" stroke-width="3"/>
    <path d="M70 38 q22 2 26 24 q-14 4 -22 -6 q-8 -8 -4 -18z" fill="#6b4226"/><path d="M26 74 q4 -14 14 -12 q2 10 -6 16z" fill="#6b4226"/>
    <ellipse cx="60" cy="94" rx="26" ry="18" fill="#f7b7c3" stroke="#3b2210" stroke-width="3"/><ellipse cx="50" cy="88" rx="3.5" ry="4.5" fill="#8b4a58"/><ellipse cx="70" cy="88" rx="3.5" ry="4.5" fill="#8b4a58"/>
    ${mouth}${brow}${eyeL}
    <circle cx="76" cy="66" r="5" fill="#2b1a10"/><circle cx="77.5" cy="64.5" r="1.6" fill="#fff"/>
    <circle cx="76" cy="66" r="10" fill="rgba(200,230,255,.25)" stroke="#d9a441" stroke-width="2.5"/><path d="M85 72 q6 14 -2 30" stroke="#d9a441" stroke-width="1.5" fill="none"/>
    <g class="b-hat"><rect x="36" y="2" width="48" height="30" rx="4" fill="#2a1c14" stroke="#120b07" stroke-width="2"/><rect x="36" y="22" width="48" height="6" fill="#c9302c"/><ellipse cx="60" cy="33" rx="36" ry="6" fill="#2a1c14" stroke="#120b07" stroke-width="2"/></g>
    <g class="b-coin"><circle cx="104" cy="118" r="12" fill="#ffd34e" stroke="#a46a00" stroke-width="2.5"/><text x="104" y="123" text-anchor="middle" font-size="14" font-weight="900" fill="#a46a00">€</text></g>
  </svg>`;
}

const w = (lvl) => { const art = dingArt('ding:donnerhammer'); const a = lvl ? weaponAura(lvl, art, 'ding:donnerhammer') : null;
  return `<span class="tut-w"><svg viewBox="62 16 68 146" aria-hidden="true"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient>${a ? a.defs : ''}</defs><g class="sa-ding${lvl ? ' plus-glow pl-' + lvl : ''}">${a ? a.back : ''}${art}${a ? a.front : ''}</g></svg><b class="pl-t pl-${lvl}">+${lvl}</b></span>`; };
const chip = (ic, txt, val, cls = '') => `<li class="${cls}"><i>${ic}</i><span>${txt}</span>${val ? `<b>${val}</b>` : ''}</li>`;

export const TUT_STEPS = [
  { mood: 'happy', title: 'Muuuh! Ich bin Börsen-Berta 🎩',
    say: 'Die Regeln kennt ihr. Jetzt geht es um die einzig wichtige Frage:',
    body: () => `<p class="tut-big">Wer von euch ist <b>der Beste</b>?</p><p>In einer Minute zeig ich dir, wie du zu Reichtum, Ruhm und einer <b>glühenden +6</b> kommst.</p><div class="tut-icons"><span>🪙</span><span>📦</span><span>⚒️</span><span>🧪</span><span>🏆</span></div>` },
  { mood: 'smug', title: 'Wo kommt die Kohle her? 🪙',
    say: 'Auch Verlierer kriegen was. Gewinner kriegen mehr. So ist die Börse.',
    body: () => `<ul class="tut-list">${chip('🎲', 'Jede Partie', '+' + EARN.partie)}${chip('🐄', 'Jedes Quartett', '+' + EARN.quartett + ' (bis +' + EARN.quartett * EARN.quartettMax + ')')}${chip('🥈', 'Platz 2 (ab 3 Spielern)', '+' + EARN.platz2)}${chip('🏆', 'Sieg', '+' + EARN.sieg + ' & 🧪', 'gold')}${chip('☀️', 'Erste Partie des Tages', '+' + EARN.tag, 'gold')}</ul><p class="tut-sm">Alles siehst du nach jeder Partie auf dem Siegerpodest.</p>` },
  { mood: 'wink', title: 'Die Mystische Truhe 🔮',
    say: 'Eine Truhe voller Runen. Ich frag lieber nicht, wer die gebaut hat.',
    body: () => `<ul class="tut-list">${chip('🎁', 'Jeden Tag 1 Kiste gratis', '')}${chip('🔥', '7 Tage am Stück', '5 📦 + 🧪', 'gold')}${chip('🔀', 'Doppelte verschmelzen', 'Stufe höher')}${chip('📖', 'Sammelbuch: Belohnungen bei 25 / 50 / 75 / 100 %', '')}</ul><p class="tut-sm">Seltenheit: Gewöhnlich · Selten · Episch · <b>Legendär</b> – und ganz oben 🌈 Mythisch (nur aus der Schmiede).</p>` },
  { mood: 'wow', title: 'Oh mein Gott … die Schmiede ⚒️',
    say: 'Hier hat man schon erwachsene Männer weinen sehen.',
    body: () => `<p>Waffen <b>uppen</b> von +1 bis <b>+6</b>. Jeder Versuch kostet Dublonen – je höher, desto teurer und riskanter.</p><div class="tut-odds">${ENH.chance.slice(0, ENH.shown).map((c, i) => `<span class="${ENH.brk[i] ? 'risk' : ''}"><i style="height:${Math.round(c * 0.6)}px"></i><b>${c}%</b><small>+${i + 1}</small><em>${ENH.dub[i]}🪙</em></span>`).join('')}</div><p class="tut-warn">💥 Ab +3 kann deine Waffe <b>ohne Trank zerbrechen</b>.</p>` },
  { mood: 'happy', title: 'Der Glückstrank 🧪',
    say: 'Profi-Tipp von Berta: Ab +3 nie ohne Trank.',
    body: () => `<div class="tut-pot"><span class="tut-flask">🧪</span><div><p><b>+${ENH.luck} %</b> Erfolgschance</p><p><b>Daneben? Nichts bricht</b> – ab +3 kann sie mit ${ENH.luckDrop} % eine Stufe fallen.</p></div></div><ul class="tut-list">${chip('🏆', 'Jeder Sieg', '+1')}${chip('🔥', '7 Tage Kisten-Serie', '+1')}${chip('♻️', 'Mit Glück beim Verwerten', '')}${chip('🛒', 'Im Shop kaufen', LUCK_PRICE + ' 🪙')}</ul>` },
  { mood: 'wow', title: 'Prestige ✨',
    say: 'Glänzen ist alles. Fragt meine Hörner.',
    body: () => `<div class="tut-ws">${w(1)}${w(3)}${w(5)}${w(6)}</div><p>Je höher die Stufe, desto krasser leuchtet deine Waffe – <b>überall</b>: Startseite, Spieltisch, Podest.</p><p>Ab <b>+4</b> erfahren es alle im 📰 Laufband. Auch wenn sie zerbricht. 😬</p><p class="tut-goal">Größtes Ziel: <b>+6</b> 🌈</p>` },
  { mood: 'smug', title: 'Wer ist der Beste? 🏆',
    say: 'Ich führe übrigens. Ich bin eine Kuh. Ich führe immer.',
    body: () => `<ul class="tut-list">${chip('🏆', '<b>Bestenliste</b> – Siege, Quote, Rekord, Ø Quartette', '')}${chip('📊', '<b>Statistik</b> – deine Partien, Rückblicke und Duell-Bilanz gegen jeden', '')}${chip('📰', '<b>Laufband</b> – wer gewinnt, wer uppt, wer weint', '')}</ul><p class="tut-sm">Alles unten auf der Startseite. Tipp auf einen Namen in der Bestenliste für seine Statistik.</p>` },
  { mood: 'wink', title: 'Los geht’s! 🚀',
    say: 'Und jetzt raus mit euch. Die Börse wartet nicht.',
    body: () => `<p class="tut-big">Gewinnen → Dublonen → Uppen → <b>Prestige</b>.</p><p>Neue Spieler bekommen ein Startpaket: <b>${EARN.welcome.dub} 🪙</b>, <b>${EARN.welcome.boxes} 📦</b> und <b>${EARN.welcome.luck} 🧪</b>.</p><p class="tut-sm">Dieses Tutorial findest du jederzeit unter ⚙️ Einstellungen – perfekt, um es zusammen nochmal anzuschauen.</p>` },
];

export function tutorialBody(step = 0) {
  const n = TUT_STEPS.length; const k = Math.max(0, Math.min(n - 1, step | 0)); const s = TUT_STEPS[k]; const last = k === n - 1;
  return `<div class="tut" data-step="${k}">
    <div class="tut-berta">${berta(s.mood)}<div class="tut-say">${s.say}</div></div>
    <div class="tut-card"><h2>${s.title}</h2><div class="tut-body">${s.body()}</div>
      <div class="tut-nav"><div class="tut-dots">${TUT_STEPS.map((_, i) => `<i class="${i === k ? 'on' : i < k ? 'done' : ''}"></i>`).join('')}</div>
        ${k ? '<button type="button" class="abtn" data-m="tutPrev">‹ Zurück</button>' : '<button type="button" class="abtn ghost" data-m="tutDone">Überspringen</button>'}
        ${last ? '<button type="button" class="abtn primary" data-m="tutKiste">🔮 Zur Truhe</button><button type="button" class="abtn" data-m="tutDone">Fertig</button>' : '<button type="button" class="abtn primary" data-m="tutNext">Weiter ›</button>'}
      </div></div></div>`;
}
