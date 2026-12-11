import { dingBehind, dingFront, dingOffFront, fullOutfit, partArt, dingArt, dingOff, weaponFx, weaponAura, itemInfo, setOf, SET_FX, fxBack, fxFront } from './outfits.js';
// Vierzehn eigenständige Shop-Avatare (11 + 3 Kult) im Comic-Stil der Tier Börse.
// Reine SVG-Illustrationen; keine fremden Figuren, Logos oder Bilddateien.

const INK = '#2A2420';
const eye = (x, y, r = 5) => `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r + 1}" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${x + 1}" cy="${y + 1}" r="${r * .48}" fill="${INK}"/><circle cx="${x + 2}" cy="${y - 1}" r="1.4" fill="#fff"/></g>`;
const shell = (body, extra = '') => `<svg class="shop-avatar-art" viewBox="0 0 120 120" role="img" aria-hidden="true" focusable="false"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient></defs><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</g>${extra}</svg>`;
const face = (color, ears = '') => `<path d="M31 48Q20 27 28 14Q43 17 47 36Q60 29 73 36Q80 17 94 14Q101 31 88 51Q94 79 76 96Q60 111 44 96Q25 80 31 48Z" fill="${color}" stroke="${INK}" stroke-width="3"/>${ears}<path d="M43 77Q60 87 77 77" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
const baseEyes = (y = 59) => eye(47, y, 5) + eye(73, y, 5);

const AVATARS = [
  { id:'noergler', name:'Der Nörgler', tier:'selten', price:60, animal:'Uhu', motion:'sigh', art: () => shell(`
    <path d="M25 49Q14 29 30 20Q42 21 45 42M95 49Q106 29 90 20Q78 21 75 42" fill="#A98B65"/>
    <ellipse cx="60" cy="66" rx="38" ry="43" fill="#B99B75"/>
    <ellipse cx="45" cy="57" rx="17" ry="19" fill="#F8E9C9"/><ellipse cx="75" cy="57" rx="17" ry="19" fill="#F8E9C9"/>
    ${eye(46,57,6)}<path d="M69 57q7-6 13 0" fill="none" stroke="#2A2420" stroke-width="3"/>
    <path d="M60 68l-8 9h16z" fill="#E8A13C"/><path d="M47 88q13-9 26 0" fill="none"/>
    <path d="M17 92h25l-4 8H21z" fill="#D5D0C5"/><path d="M25 88v-8h9v8" fill="#B9C7CC"/>
    <path d="M17 76q-9-8-3-16M103 76q9-8 3-16" fill="none" stroke="#B8B8B8" stroke-width="4"/>
  `, '<g class="sa-steam" fill="none" stroke="#D5E0E0" stroke-width="3" stroke-linecap="round"><path d="M16 58q-8-8 0-15q8-7 0-14M104 58q8-8 0-15q-8-7 0-14"/></g>') },
  { id:'opa-ratte', name:'Opa Ratte', tier:'selten', price:60, animal:'Ratte', motion:'rock', art: () => shell(`
    <path d="M29 52Q4 29 12 16Q32 9 43 43M91 52Q116 29 108 16Q88 9 77 43" fill="#E7A6B4"/>
    <ellipse cx="60" cy="67" rx="34" ry="40" fill="#9D98A8"/>
    <path d="M38 56q10-9 19 0M65 56q10-9 19 0" fill="none" stroke="#2A2420" stroke-width="4"/>
    <ellipse cx="60" cy="73" rx="7" ry="5" fill="#E77E91"/><path d="M48 87q12 8 24 0" fill="none"/>
    <path d="M36 43q24-17 48 0l-4 8H40z" fill="#F4F0E8"/><path d="M34 42h52" stroke="#554C48" stroke-width="4"/>
    <path d="M83 65l19 4v16l-19-4z" fill="#E7C84C"/><path d="M88 70l8 2M88 75l8 2" stroke="#554C48" stroke-width="1.5"/>
    <g class="sa-low"><path d="M24 105l5-29 6 1-1 28M29 104h9" fill="none" stroke="#805B3D" stroke-width="5"/></g>
  `, '<g class="sa-hearing" fill="none" stroke="#F3D36A" stroke-width="2"><path d="M99 52q9-6 13 2M101 57q6-3 9 2"/></g>') },
  { id:'business-huhn', name:'Gestresstes Business-Huhn', tier:'selten', price:60, animal:'Huhn', motion:'shake', art: () => shell(`
    <path d="M42 30q-9-19 3-22q7 0 9 14q8-17 17-10q7 7-3 20" fill="#E64B3B"/>
    <ellipse cx="60" cy="65" rx="34" ry="39" fill="#FFF1D5"/>
    <path d="M39 56l17 4M81 56l-17 4" stroke="#2A2420" stroke-width="4"/>
    ${eye(47,64,5)}${eye(73,64,5)}
    <path d="M53 75l7-5 7 5-7 8z" fill="#F0A52E"/><path d="M47 91q13-9 26 0" fill="none"/>
    <path d="M24 91l13-8 23 13 23-13 13 8-36 22z" fill="#4D688B"/>
    <path d="M57 97l7 7-5 7-5-7z" fill="#D9E4F0"/>
    <path d="M83 26q9-12 14 0q-8 2-8 10" fill="none" stroke="#73B9D9" stroke-width="3"/>
    <path d="M16 20l8 5M19 13l7 1M100 18l-5 7" stroke="#E6A13C" stroke-width="3"/>
  `, '<g class="sa-sweat" fill="#79C9E8"><path d="M99 39q-7 10 0 12q7-2 0-12z"/></g>') },
  { id:'spar-schwein', name:'Spar-Schwein', tier:'selten', price:60, animal:'Schwein', motion:'coin', art: () => shell(`
    <path d="M31 40L24 17 46 29M89 40l7-23-22 12" fill="#F4A7B8"/>
    <ellipse cx="60" cy="67" rx="38" ry="39" fill="#F6B7C5"/>
    <path d="M34 55h52" stroke="#2A2420" stroke-width="4"/>
    <rect x="35" y="48" width="20" height="13" rx="5" fill="#292B31"/><rect x="65" y="48" width="20" height="13" rx="5" fill="#292B31"/>
    <path d="M55 54h10" stroke="#292B31" stroke-width="4"/>
    <ellipse cx="60" cy="75" rx="17" ry="11" fill="#E887A0"/><ellipse cx="54" cy="75" rx="3" ry="4" fill="#963B54"/><ellipse cx="66" cy="75" rx="3" ry="4" fill="#963B54"/>
    <path d="M49 91q11 7 22 0" fill="none"/>
    <path d="M47 31h26" stroke="#2A2420" stroke-width="4"/>
    <path d="M60 23v-7" stroke="#D99B24" stroke-width="4"/>
  `, '<g class="sa-coins" fill="#F7C84B" stroke="#8C5A13" stroke-width="2"><circle cx="96" cy="23" r="8"/><path d="M93 23h6M96 20v6" stroke="#8C5A13"/></g>') },
  { id:'boersen-gauner', name:'Börsen-Gauner', tier:'episch', price:90, animal:'Fuchs', motion:'grin', art: () => shell(`
    <path d="M28 46L18 13 47 31M92 46l10-33-29 18" fill="#C8793C"/>
    <path d="M30 46q30-29 60 0v34q-30 37-60 0z" fill="#D98A49"/>
    <path d="M39 59q8-10 16 0M65 59q8-10 16 0" fill="none" stroke="#2A2420" stroke-width="3"/>
    <path d="M36 76q24 27 48 0q-24 8-48 0z" fill="#FFF8E8"/>
    <path d="M54 70l6-6 6 6-6 5z" fill="#F3E5D1"/>
    <path d="M46 89q14 6 28 0" fill="none"/>
    <path d="M68 72l7 1-4 5-7-1z" fill="url(#gold-glow)"/>
    <rect x="5" y="80" width="27" height="30" rx="4" fill="#70462D"/><path d="M10 88h17M10 95h17" stroke="#E9C15D" stroke-width="3"/>
    <path d="M15 74l-7-9M103 74l7-9" stroke="#5FA86B" stroke-width="3"/>
  `, '<g class="sa-notes" fill="#76B96E" stroke="#326A3C" stroke-width="1.5"><path d="M7 29l15-5 4 13-15 5zM91 15l16 3-2 13-16-3z"/></g>') },
  { id:'disco-kuh', name:'Disco-Kuh', tier:'episch', price:90, animal:'Kuh', motion:'dance', art: () => shell(`
    <path d="M30 45q-16-18-8-27q15-5 28 17M90 45q16-18 8-27q-15-5-28 17" fill="#FFFDF5"/>
    <path d="M30 47q30-26 60 0v37q-30 32-60 0z" fill="#FFFDF5"/>
    <path d="M35 49q-4-18 14-16q11 10-1 20zM76 66q17-8 14 11q-12 14-20 2z" fill="#302D2C"/>
    ${baseEyes(61)}
    <ellipse cx="60" cy="81" rx="21" ry="13" fill="#F1A9B8"/><circle cx="53" cy="80" r="3" fill="#A74760"/><circle cx="67" cy="80" r="3" fill="#A74760"/>
    <path d="M30 26q30-24 60 0q-9 17-30 17T30 26z" fill="#4A2C73"/>
    <circle cx="60" cy="20" r="17" fill="#5C3D84"/><path d="M45 15q15-12 30 0M45 23q15 12 30 0" fill="none" stroke="#DFA7FF" stroke-width="3"/>
    <path d="M18 38l-8-7M102 38l8-7" stroke="#F5D75B" stroke-width="3"/>
  `, '<g class="sa-lights"><path d="M18 13l5 9M101 12l-5 10M10 70l10-2M110 70l-10-2" stroke="#F4D34E" stroke-width="3" stroke-linecap="round"/></g>') },
  { id:'raketen-esel', name:'Raketen-Esel', tier:'episch', price:90, animal:'Esel', motion:'rocket', art: () => shell(`
    <path d="M36 43L24 5Q18 0 15 10L27 54M84 43L96 5Q102 0 105 10L93 54" fill="#9AA3AD"/>
    <path d="M31 48q29-26 58 0v36q-29 32-58 0z" fill="#AEB7C0"/>
    <path d="M35 18q25-22 50 0l-5 32H40z" fill="#80B8D8" fill-opacity=".35" stroke="#DCEBF4" stroke-width="5"/>
    ${baseEyes(61)}
    <ellipse cx="60" cy="81" rx="20" ry="12" fill="#E6E2DA"/><path d="M52 80h16" stroke="#514B4A" stroke-width="3"/>
    <path d="M31 37l-8-10M89 37l8-10" stroke="#E2E5E8" stroke-width="4"/>
    <path d="M38 94l-8 16 16-5M82 94l8 16-16-5" fill="#E65D32"/>
    <path d="M60 4v-5M12 56l-7-4M108 56l7-4" stroke="#F6D35C" stroke-width="3"/>
  `, '<g class="sa-flame"><path d="M44 106q-5 10 1 13q5-5 4-13M72 106q5 10-1 13q-5-5-4-13" fill="#F18A2D" stroke="#B74A27" stroke-width="2"/></g>') },
  { id:'piraten-papagei', name:'Piraten-Papagei', tier:'episch', price:90, animal:'Papagei', motion:'sway', art: () => shell(`
    <path d="M30 43Q15 18 36 10Q52 9 52 39M90 43Q105 18 84 10Q68 9 68 39" fill="#2E9B69"/>
    <path d="M30 43q30-25 60 0v41q-30 31-60 0z" fill="#35A978"/>
    <path d="M35 49q25-23 50 0" fill="none" stroke="#F4D44F" stroke-width="8"/>
    <circle cx="45" cy="61" r="9" fill="#FFF"/><circle cx="45" cy="61" r="4" fill="#2A2420"/>
    <path d="M67 54q19-12 21 5q-7 9-20 7" fill="#292B31" stroke="#2A2420" stroke-width="2"/>
    <path d="M55 70q25-2 18 20q-16 9-24-4z" fill="#E8A52F"/>
    <path d="M57 74l12 7-13 4" fill="#F7C34D"/>
    <path d="M32 29q28-19 56 0l-8 10H40z" fill="#69442B"/>
    <path d="M37 28q23-12 46 0" stroke="#E9C65A" stroke-width="4" fill="none"/>
    <path d="M20 96q40 20 80 0" fill="none" stroke="#7A5131" stroke-width="5"/>
  `, '<g class="sa-doubloon"><circle cx="96" cy="22" r="10" fill="#F5C84B" stroke="#8A5A12" stroke-width="2"/><path d="M93 17v10m-3-7h9" stroke="#8A5A12" stroke-width="2"/></g>') },
  { id:'daemonenritter', name:'Dämonenritter', tier:'legendaer', price:150, animal:'Fabelwesen', motion:'flame', art: () => shell(`
    <path d="M33 42Q7 20 23 3Q41 8 48 33M87 42Q113 20 97 3Q79 8 72 33" fill="#642D39"/>
    <path d="M30 47q30-25 60 0v41q-30 29-60 0z" fill="#4A3B49"/>
    <path d="M34 48l-8-13 17 5M86 48l8-13-17 5" fill="#A83B3B"/>
    <path d="M38 59l17 4M82 59l-17 4" stroke="#FF5A43" stroke-width="5"/>
    <path d="M48 77l12-8 12 8-12 14z" fill="#29232B"/>
    <path d="M42 91l18-8 18 8-18 18z" fill="#7B3438"/>
    <path d="M48 32l12-8 12 8-12 6z" fill="#D9B45A"/>
    <path d="M60 27v-9M48 31l-9-10M72 31l9-10" stroke="#D9B45A" stroke-width="4"/>
    <path d="M17 70l10-9M103 70l-10-9" stroke="#B84536" stroke-width="4"/>
  `, '<g class="sa-embers" fill="#FF9A3C"><circle cx="17" cy="38" r="3"/><circle cx="103" cy="45" r="4"/><circle cx="22" cy="88" r="2.5"/><circle cx="98" cy="91" r="2.5"/></g>') },
  { id:'cyborg-hahn', name:'Cyborg-Hahn', tier:'legendaer', price:150, animal:'Hahn', motion:'spark', art: () => shell(`
    <path d="M40 33q-10-25 3-28q10 3 9 20q12-24 22-14q6 9-8 25" fill="#D9443C"/>
    <path d="M30 47q30-23 60 0v42q-30 29-60 0z" fill="#D9E0E6"/>
    <path d="M31 52l25 8-19 18zM89 52l-25 8 19 18z" fill="#687A8C"/>
    <path d="M39 57h16v9H39zM65 57h16v9H65z" fill="#182D43" stroke="#34E8EF" stroke-width="2"/>
    <path d="M42 61h10M68 61h10" stroke="#E9FFFF" stroke-width="2"/>
    <path d="M56 72l4-5 4 5-4 6z" fill="#F1A82E"/>
    <path d="M47 90h26" stroke="#344B5F" stroke-width="4"/>
    <path d="M25 46l-7-8M95 46l7-8M24 80l-8 7M96 80l8 7" stroke="#42DCE8" stroke-width="3"/>
    <path d="M60 18v-9" stroke="#34E8EF" stroke-width="3"/>
  `, '<g class="sa-electric" stroke="#57F5F1" stroke-width="2.5" fill="none"><path d="M14 28l8 5-4 7M106 61l-8 5 5 6M14 91l7-5"/></g>') },
  { id:'kuh-kaiser', name:'Kuh-Kaiser', tier:'legendaer', price:150, animal:'Kuh', motion:'royal', art: () => shell(`
    <path d="M30 45q-15-20-8-29q16-3 27 23M90 45q15-20 8-29q-16-3-27 23" fill="#FFFDF5"/>
    <path d="M30 48q30-25 60 0v38q-30 32-60 0z" fill="#FFFDF5"/>
    <path d="M34 50q-5-14 11-15q12 7 2 19zM79 68q15-9 15 8q-10 13-20 3z" fill="#302D2C"/>
    ${baseEyes(61)}
    <ellipse cx="60" cy="81" rx="21" ry="13" fill="#F0A9B8"/><circle cx="53" cy="80" r="3" fill="#A74760"/><circle cx="67" cy="80" r="3" fill="#A74760"/>
    <path d="M25 36l10-22 12 13 13-22 13 22 12-13 10 22z" fill="url(#gold-glow)" stroke="#8B5B12" stroke-width="3"/>
    <circle cx="60" cy="12" r="5" fill="#E64D4D"/><circle cx="36" cy="27" r="4" fill="#4CA5D8"/><circle cx="84" cy="27" r="4" fill="#4CA5D8"/>
    <path d="M18 105h84" stroke="#C58B25" stroke-width="5"/>
  `, '<g class="sa-crown-glint" fill="#FFF5B5"><path d="M17 16l3-8 3 8-3 8zM101 48l3-8 3 8-3 8zM13 78l3-6 3 6-3 6z"/></g>') },
  // Kult: unsere eigenen Leute (eigene Comic-Tiere)
  { id:'bennet-verletzt', name:'Der verletzte Bennet', tier:'kult', price:120, animal:'Esel', motion:'limp', art: () => shell(`
    <path d="M38 44L26 8Q40 6 48 38M82 44l12-36q-14-2-22 30" fill="#A9A6B0"/><path d="M33 16l9 24M87 16l-9 24" stroke="#E7A6B4" stroke-width="5"/>
    <ellipse cx="60" cy="66" rx="33" ry="40" fill="#B7B4BE"/>
    <path d="M40 54q7-5 14 0M66 54q7-5 14 0" fill="none" stroke-width="3.5"/>
    <path d="M45 61l-3 7M77 61l3 7" stroke="#6FB6E8" stroke-width="3"/>
    <ellipse cx="60" cy="84" rx="20" ry="14" fill="#DCD8E0"/><ellipse cx="53" cy="83" rx="3" ry="4" fill="#5B5761"/><ellipse cx="67" cy="83" rx="3" ry="4" fill="#5B5761"/>
    <path d="M51 94q9-5 18 0" fill="none"/>
    <path d="M70 33l14 6-4 7-14-6z" fill="#F3E2C2"/><path d="M75 36l2 5M79 37l-3 4" stroke="#C9A06A" stroke-width="2"/>
    <g class="sa-low"><path d="M96 114l6-62" stroke="#8A6340" stroke-width="5"/><path d="M94 56h14" stroke="#8A6340" stroke-width="6"/>
    <path d="M12 116l8-22 12 0 6 22" fill="#B7B4BE"/><rect x="15" y="98" width="22" height="9" rx="3" fill="#FFFFFF"/><path d="M18 100l16 5M18 105l16-5" stroke="#E46A6A" stroke-width="2"/></g>
  `, '<g class="sa-ouch" fill="#FFD34E" stroke="#8A5A00" stroke-width="1.5"><path d="M30 86l3-6 3 6-3 6zM8 82l2-4 2 4-2 4z"/></g>') },
  { id:'nico-schreit', name:'Der schreiende Nico', tier:'kult', price:120, animal:'Schwein', motion:'shout', art: () => shell(`
    <path d="M31 42L22 17 46 30M89 42l9-25-24 13" fill="#F09AAE"/>
    <ellipse cx="60" cy="64" rx="38" ry="40" fill="#F5A3B6"/>
    <path d="M36 44l15 7M84 44l-15 7" stroke-width="4.5"/>
    ${eye(45,57,5)}${eye(75,57,5)}
    <ellipse cx="60" cy="70" rx="13" ry="8" fill="#E57E98"/><ellipse cx="55" cy="70" rx="2.5" ry="3.5" fill="#8E3550"/><ellipse cx="65" cy="70" rx="2.5" ry="3.5" fill="#8E3550"/>
    <path d="M42 82q18-6 36 0q-2 22-18 22q-16 0-18-22z" fill="#7A1F33"/><path d="M47 98q13 7 26 0" fill="#F27C94" stroke="none"/>
    <path d="M45 83h30" stroke="#FFFFFF" stroke-width="4"/>
  `, '<g class="sa-shout" fill="none" stroke="#FF5A5A" stroke-width="4" stroke-linecap="round"><path d="M100 70q8 10 0 22M108 64q12 16 0 34M20 70q-8 10 0 22M12 64q-12 16 0 34"/></g>') },
  { id:'alp-quasselt', name:'Der quasselnde Alp', tier:'kult', price:120, animal:'Pferd', motion:'chatter', art: () => shell(`
    <path d="M40 40L34 14 52 32M80 40l6-26-18 18" fill="#8E5A34"/>
    <path d="M44 18q16-10 32 0q-8 10-16 8q-8 2-16-8z" fill="#3B2A22"/>
    <path d="M36 50q24-26 48 0v30q-2 26-24 26q-22 0-24-26z" fill="#A86D42"/>
    ${eye(47,56,5)}${eye(73,56,5)}
    <path d="M42 46q5-3 10 0M68 46q5-3 10 0" fill="none" stroke-width="3"/>
    <ellipse cx="60" cy="86" rx="20" ry="16" fill="#C99470"/><circle cx="52" cy="80" r="2.5" fill="#5A3520"/><circle cx="68" cy="80" r="2.5" fill="#5A3520"/>
    <ellipse cx="60" cy="94" rx="11" ry="8" fill="#7A2A2A"/><path d="M52 98q8-5 16 0q-8 5-16 0z" fill="#E87A8C" stroke="none"/><path d="M50 89h20" stroke="#FFFFFF" stroke-width="3"/>
  `, '<g class="sa-chatter"><path d="M86 18h28v16h-18l-6 6v-6h-4z" fill="#FFFFFF" stroke="#2A2420" stroke-width="2"/><text x="100" y="30" font-size="9" font-weight="800" text-anchor="middle" fill="#2A2420" font-family="sans-serif">bla</text><path d="M4 30h26v14h-6v6l-6-6H4z" fill="#FFFFFF" stroke="#2A2420" stroke-width="2"/><text x="17" y="41" font-size="8" font-weight="800" text-anchor="middle" fill="#2A2420" font-family="sans-serif">bla</text></g>') },
  // v0.58: neue Charaktere (Wunschliste Alp)
  { id:'mr-passt-schon', name:'Mr. Passt Schon', tier:'kult', price:120, animal:'Hund', motion:'grin', art: () => shell(`
    <path d="M30 44Q12 40 14 72Q26 78 34 62M90 44Q108 40 106 72Q94 78 86 62" fill="#8C5A34"/>
    <ellipse cx="60" cy="64" rx="32" ry="38" fill="#C98E58"/>
    <rect x="34" y="28" width="52" height="12" rx="6" fill="#2A2420"/><rect x="38" y="30" width="18" height="8" rx="4" fill="#6FB6E8" stroke="none"/><rect x="64" y="30" width="18" height="8" rx="4" fill="#6FB6E8" stroke="none"/>
    <path d="M40 58q7 4 14 0M66 58q7 4 14 0" fill="none" stroke-width="3.5"/>
    <ellipse cx="60" cy="80" rx="17" ry="12" fill="#E8C49A"/><ellipse cx="60" cy="74" rx="6" ry="4.5" fill="#2A2420"/>
    <path d="M48 87q12 9 24 0" fill="none"/>
  `, '<g class="sa-notes"><path d="M84 6h32v18H96l-6 6v-6h-6z" fill="#fff" stroke="#2A2420" stroke-width="2"/><text x="100" y="19" font-size="9" font-weight="800" text-anchor="middle" fill="#2A2420" font-family="sans-serif">passt!</text></g>') },
  { id:'mama-sports', name:'Mama Sports', tier:'selten', price:60, animal:'Pferd', motion:'dance', art: () => shell(`
    <path d="M40 40L34 14 52 32M80 40l6-26-18 18" fill="#B07A4E"/>
    <path d="M36 50q24-26 48 0v30q-2 26-24 26q-22 0-24-26z" fill="#C98E62"/>
    <path d="M34 36q26-12 52 0l-2 10q-24-10-48 0z" fill="#FF5C8A"/><path d="M40 38h40" stroke="#fff" stroke-width="2"/>
    <path d="M44 22q16-14 32 0q-6 8-16 8q-10 0-16-8z" fill="#E8B83F"/>
    ${eye(48,58,5)}${eye(72,58,5)}<path d="M43 51l9-2M77 51l-9-2" stroke-width="2.5"/>
    <ellipse cx="60" cy="86" rx="18" ry="14" fill="#E2B790"/><circle cx="53" cy="82" r="2.5" fill="#5A3520"/><circle cx="67" cy="82" r="2.5" fill="#5A3520"/>
    <path d="M52 92q8 6 16 0" fill="none"/>
  `, '<g class="sa-notes"><circle cx="102" cy="78" r="7" fill="#C9D3DB" stroke="#2A2420" stroke-width="2"/><path d="M95 78l-12-14" stroke="#2A2420" stroke-width="2"/><path d="M12 22l6 6M18 22l-6 6" stroke="#FF5C8A" stroke-width="3"/></g>') },
  { id:'dumme-kuh', name:'Die dumme Kuh', tier:'legendaer', price:150, animal:'Kuh', motion:'rock', art: () => shell(`
    <path d="M30 42q-16-22-6-30q14 4 22 26M90 42q16-22 6-30q-14 4-22 26" fill="url(#gold-glow)"/>
    <path d="M30 47q30-26 60 0v37q-30 32-60 0z" fill="#FFFDF5"/>
    <path d="M36 48q-4-16 12-15q10 9-1 18zM74 66q16-8 15 10q-12 12-20 1z" fill="#302D2C"/>
    <g><ellipse cx="47" cy="60" rx="6" ry="7" fill="#fff" stroke="#2A2420" stroke-width="2"/><circle cx="51" cy="61" r="3" fill="#2A2420"/><ellipse cx="73" cy="60" rx="6" ry="7" fill="#fff" stroke="#2A2420" stroke-width="2"/><circle cx="69" cy="61" r="3" fill="#2A2420"/></g>
    <ellipse cx="60" cy="81" rx="21" ry="13" fill="#F1A9B8"/><circle cx="53" cy="79" r="3" fill="#A74760"/><circle cx="67" cy="79" r="3" fill="#A74760"/>
    <path d="M52 90q8 4 16 0" fill="none"/><path d="M60 91q4 10 10 6q2-4-3-7" fill="#F27C94"/>
    <path d="M44 104h32l-4 10H48z" fill="url(#gold-glow)" stroke="#8B5B12"/>
  `, '<g class="sa-crown-glint" font-family="sans-serif" font-weight="800" fill="#FFD34E" stroke="#8B5B12" stroke-width="1"><text x="10" y="30" font-size="20">?</text><text x="100" y="24" font-size="16">?</text><text x="104" y="60" font-size="12">?</text></g>') },
  { id:'dickes-huhn', name:'Dickes Huhn', tier:'selten', price:60, animal:'Huhn', motion:'sway', art: () => shell(`
    <path d="M44 26q-8-18 4-20q7 2 8 14q8-16 17-9q6 7-4 18" fill="#E64B3B"/>
    <ellipse cx="60" cy="68" rx="42" ry="40" fill="#FFF4DE"/>
    <path d="M28 52q16-8 28 0M64 52q16-8 28 0" fill="none" stroke="#4CA5D8" stroke-width="5"/>
    <ellipse cx="44" cy="58" rx="10" ry="8" fill="#BDE7FA" stroke="#2A72A8" stroke-width="3"/><ellipse cx="76" cy="58" rx="10" ry="8" fill="#BDE7FA" stroke="#2A72A8" stroke-width="3"/>
    <circle cx="45" cy="59" r="3" fill="#2A2420"/><circle cx="75" cy="59" r="3" fill="#2A2420"/>
    <path d="M52 72l8-6 8 6-8 8z" fill="#F0A52E"/><path d="M56 86q4 5 8 0" fill="#E64B3B"/>
    <ellipse cx="60" cy="104" rx="38" ry="10" fill="#FF8A3D"/><ellipse cx="60" cy="104" rx="24" ry="5" fill="#FFF4DE"/>
  `, '<g class="sa-notes" fill="#79C9E8"><circle cx="102" cy="30" r="4"/><circle cx="110" cy="18" r="3"/><circle cx="16" cy="34" r="3"/></g>') },
  { id:'bontje-lebkuchen', name:'Bontje Lebkuchen', tier:'selten', price:60, animal:'Lebkuchen', motion:'dance', art: () => shell(`
    <circle cx="60" cy="60" r="44" fill="#B5703A"/>
    <path d="M24 60q4-30 36-36q32 6 36 36" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 5"/>
    ${eye(46,56,5)}${eye(74,56,5)}
    <circle cx="38" cy="72" r="5" fill="#F27C94" stroke="none"/><circle cx="82" cy="72" r="5" fill="#F27C94" stroke="none"/>
    <path d="M44 78q16 14 32 0" fill="none" stroke="#fff" stroke-width="4"/>
    <circle cx="60" cy="96" r="4" fill="#E64B3B"/><circle cx="48" cy="34" r="3" fill="#5BC0EB" stroke="none"/><circle cx="74" cy="32" r="3" fill="#8BD448" stroke="none"/>
  `, '<g class="sa-notes"><path d="M100 18l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#FFD34E" stroke="#8B5B12" stroke-width="1"/></g>') },
  { id:'schmatz-zwillinge', name:'Die schmatzenden Zwillinge', tier:'selten', price:60, animal:'Schwein', motion:'grin', art: () => shell(`
    <path d="M14 46l-4-18 14 8M48 46l4-18-14 8M72 46l-4-18 14 8M106 46l4-18-14 8" fill="#F4A7B8"/>
    <ellipse cx="31" cy="66" rx="25" ry="28" fill="#F6B7C5"/><ellipse cx="89" cy="66" rx="25" ry="28" fill="#F6B7C5"/>
    ${eye(23,58,4)}${eye(39,58,4)}${eye(81,58,4)}${eye(97,58,4)}
    <ellipse cx="31" cy="72" rx="9" ry="6" fill="#E887A0"/><ellipse cx="89" cy="72" rx="9" ry="6" fill="#E887A0"/>
    <circle cx="28" cy="72" r="1.8" fill="#963B54" stroke="none"/><circle cx="34" cy="72" r="1.8" fill="#963B54" stroke="none"/><circle cx="86" cy="72" r="1.8" fill="#963B54" stroke="none"/><circle cx="92" cy="72" r="1.8" fill="#963B54" stroke="none"/>
    <path d="M22 84q9 6 18 0q-9 4-18 0zM80 84q9 6 18 0q-9 4-18 0z" fill="#7A1F33"/>
    <circle cx="44" cy="84" r="3" fill="#E8B84F" stroke="none"/><circle cx="76" cy="86" r="2.5" fill="#E8B84F" stroke="none"/>
  `, '<g class="sa-notes" fill="#E8B84F" stroke="#8B5B12" stroke-width="1"><circle cx="10" cy="98" r="3"/><circle cx="18" cy="106" r="2"/><circle cx="108" cy="100" r="3"/><circle cx="102" cy="108" r="2"/></g>') },
  { id:'nacht-gohan', name:'Nacht-Gohan', tier:'selten', price:60, animal:'Katze', motion:'sigh', art: () => shell(`
    <path d="M28 52L24 16 50 34M92 52l4-36-26 18" fill="#4A4E57"/><path d="M30 44l-2-20 14 12M90 44l2-20-14 12" fill="#7A6F8A" stroke="none"/>
    <ellipse cx="60" cy="66" rx="36" ry="36" fill="#565B66"/>
    <ellipse cx="46" cy="60" rx="7" ry="8" fill="#FFD34E" stroke="#2A2420" stroke-width="2"/><ellipse cx="74" cy="60" rx="7" ry="8" fill="#FFD34E" stroke="#2A2420" stroke-width="2"/>
    <rect x="44.5" y="54" width="3" height="12" rx="1.5" fill="#2A2420" stroke="none"/><rect x="72.5" y="54" width="3" height="12" rx="1.5" fill="#2A2420" stroke="none"/>
    <path d="M56 74l4 4 4-4z" fill="#F4A7B8"/><path d="M50 82q10 6 20 0" fill="none"/>
    <path d="M22 76h18M22 82h16M80 76h18M82 82h16" stroke="#C9CCD3" stroke-width="2"/>
  `, '<g class="sa-notes"><path d="M100 14a10 10 0 1 0 8 16a8 8 0 1 1-8-16z" fill="#FFE98A" stroke="#8B5B12" stroke-width="1.5"/><path d="M14 20l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFF5B5"/></g>') },
  { id:'mogli-schielt', name:'Der schielende Mogli', tier:'selten', price:60, animal:'Katze', motion:'rock', art: () => shell(`
    <path d="M28 52L24 16 50 34M92 52l4-36-26 18" fill="#FFFFFF"/><path d="M30 44l-2-20 14 12M90 44l2-20-14 12" fill="#F4C6D0" stroke="none"/>
    <ellipse cx="60" cy="66" rx="36" ry="36" fill="#FAFAF7"/>
    <ellipse cx="46" cy="60" rx="8" ry="9" fill="#BFE6FF" stroke="#2A2420" stroke-width="2"/><ellipse cx="74" cy="60" rx="8" ry="9" fill="#BFE6FF" stroke="#2A2420" stroke-width="2"/>
    <circle cx="50" cy="61" r="4" fill="#2D7BD8" stroke="none"/><circle cx="70" cy="61" r="4" fill="#2D7BD8" stroke="none"/><circle cx="51" cy="61" r="1.8" fill="#2A2420" stroke="none"/><circle cx="69" cy="61" r="1.8" fill="#2A2420" stroke="none"/>
    <path d="M56 74l4 4 4-4z" fill="#F4A7B8"/><path d="M52 82q4 4 8 0q4 4 8 0" fill="none"/>
    <path d="M22 76h18M22 82h16M80 76h18M82 82h16" stroke="#C9CCD3" stroke-width="2"/>
  `, '<g class="sa-notes" fill="none" stroke="#6FB6E8" stroke-width="2.5"><path d="M98 30q8-8 0-14q-8 6 0 14M14 30q-6-6 2-12"/></g>') },
  { id:'dicker-gojo', name:'Der dicke Gojo', tier:'selten', price:60, animal:'Katze', motion:'grin', art: () => shell(`
    <path d="M26 50L24 22 46 36M94 50l2-28-22 14" fill="#E8B07A"/>
    <ellipse cx="60" cy="70" rx="46" ry="38" fill="#F0BE88"/>
    <path d="M44 34q6 8 0 14M60 32v14M76 34q-6 8 0 14" stroke="#C98A4E" stroke-width="4"/>
    <path d="M38 60q8-6 16 0M66 60q8-6 16 0" fill="none" stroke-width="3.5"/>
    <ellipse cx="34" cy="74" rx="8" ry="5" fill="#F4A7B8" stroke="none"/><ellipse cx="86" cy="74" rx="8" ry="5" fill="#F4A7B8" stroke="none"/>
    <path d="M56 72l4 4 4-4z" fill="#E77E91"/><path d="M48 82q12 8 24 0" fill="none"/>
    <path d="M30 96q30 18 60 0" fill="none" stroke="#C98A4E" stroke-width="3"/>
    <path d="M14 76h20M16 84h18M86 76h20M86 84h18" stroke="#8A6340" stroke-width="2"/>
  `, '<g class="sa-notes"><path d="M96 12q10 0 10 8t-10 8q4-8 0-16z" fill="#F7C34D" stroke="#8B5B12" stroke-width="1.5"/><circle cx="18" cy="22" r="3" fill="#E8B84F"/><circle cx="24" cy="14" r="2" fill="#E8B84F"/></g>') },
  // v1.9 (Alp 28.11.): Klimmzug Mina, turnende Linda, quengelnde Nila
  { id:'klimmzug-mina', name:'Klimmzug Mina', tier:'kult', price:120, animal:'Pferd', motion:'pullup', art: () => shell(`
    <path d="M40 40L34 12 54 32M80 40l6-28-20 20" fill="#7A4A2A"/>
    <path d="M44 26q8-18 16-14q8-4 16 14q-8-6-16-4q-8-2-16 4z" fill="#2A2420"/>
    <path d="M36 50q24-28 48 0v30q-2 28-24 28q-22 0-24-28z" fill="#9A5E36"/>
    <path d="M34 40q26-12 52 0l-2 9q-24-10-48 0z" fill="#3FA34D"/><path d="M40 42h40" stroke="#FFFFFF" stroke-width="2"/>
    ${eye(48,60,5)}${eye(72,60,5)}<path d="M42 52l10 1M78 52l-10 1" stroke-width="3"/>
    <ellipse cx="60" cy="88" rx="19" ry="15" fill="#C48A5E"/><circle cx="53" cy="84" r="2.6" fill="#4A2A18"/><circle cx="67" cy="84" r="2.6" fill="#4A2A18"/>
    <path d="M50 94q10 5 20 0" fill="none"/><path d="M52 94l3 3M68 94l-3 3" stroke-width="2"/>
  `, '<g class="sa-notes"><path d="M100 16q4 8 0 12q-4-4 0-12z" fill="#7FD3F0" stroke="#2A2420" stroke-width="1.5"/><path d="M14 30q3 6 0 9q-3-3 0-9z" fill="#7FD3F0" stroke="#2A2420" stroke-width="1.5"/></g>') },
  { id:'turn-linda', name:'Die turnende Linda', tier:'kult', price:120, animal:'Flamingo', motion:'dance', art: () => shell(`
    <path d="M60 104q-20 0-20-26q0-34 26-40q22-4 26 18" fill="none" stroke="#F58AB0" stroke-width="16"/>
    <path d="M60 104q-20 0-20-26q0-34 26-40q22-4 26 18" fill="none" stroke-width="3" opacity="0"/>
    <ellipse cx="72" cy="44" rx="22" ry="20" fill="#F7A1C1"/>
    <path d="M86 50q18 2 22 14q2 8-6 10q-2-12-16-14z" fill="#FFF4DE"/><path d="M101 66q5 2 3 8q-4-1-5-6z" fill="#2A2420"/>
    ${eye(72,40,5)}<path d="M64 30l14-2" stroke-width="2.5"/>
    <path d="M52 30q4-14 14-10q-6 2-6 10" fill="#FF5C8A"/><circle cx="60" cy="26" r="4" fill="#F5E642"/>
    <ellipse cx="62" cy="52" rx="5" ry="3" fill="#FF7AA8" stroke="none"/>
  `, '<g class="sa-notes"><path d="M12 30q10-14 20 0t20 0" fill="none" stroke="#FF5C8A" stroke-width="3" stroke-linecap="round"/></g>') },
  { id:'quengel-nila', name:'Die quengelnde Nila', tier:'kult', price:120, animal:'Schildkröte', motion:'whine', art: () => shell(`
    <ellipse cx="60" cy="68" rx="38" ry="36" fill="#8FCB6B"/>
    <path d="M30 46q30-26 60 0" fill="none" stroke="#5E9A44" stroke-width="3"/>
    <path d="M40 30q8-10 14-2M80 30q-8-10-14-2" fill="none" stroke-width="2.5"/>
    <circle cx="60" cy="30" r="6" fill="#FF7AA8"/><path d="M54 30l-8-6v12zM66 30l8-6v12z" fill="#FF7AA8"/>
    <ellipse cx="46" cy="62" rx="9" ry="10" fill="#fff"/><ellipse cx="74" cy="62" rx="9" ry="10" fill="#fff"/>
    <circle cx="47" cy="65" r="5" fill="#2A2420"/><circle cx="73" cy="65" r="5" fill="#2A2420"/><circle cx="49" cy="62" r="1.8" fill="#fff" stroke="none"/><circle cx="75" cy="62" r="1.8" fill="#fff" stroke="none"/>
    <path d="M36 52l16 4M84 52l-16 4" stroke-width="2.5"/>
    <path d="M50 88q10-8 20 0" fill="#C8243A"/><path d="M53 86q7-3 14 0" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
    <path d="M38 74q-2 8 2 12q4-4 2-12z" fill="#7FD3F0" stroke-width="1.5"/><path d="M82 74q2 8-2 12q-4-4-2-12z" fill="#7FD3F0" stroke-width="1.5"/>
    <ellipse cx="38" cy="80" rx="6" ry="3.5" fill="#F4A7B8" stroke="none" opacity=".7"/><ellipse cx="82" cy="80" rx="6" ry="3.5" fill="#F4A7B8" stroke="none" opacity=".7"/>
  `, '<g class="sa-notes" font-family="var(--font-head), sans-serif" font-weight="900" font-size="11" fill="#2A2420"><text x="88" y="20">Nööö!</text></g>') },
  // v2.1 (Alp): Köpfe der neuen Kisten-Sets (nicht einzeln kaufbar, nur über die Kuh-Kiste)
  { id:'rennmaus', hidden:true, name:'Rennfahrer-Maus', tier:'kult', animal:'Maus', motion:'bob', art: () => shell(`
    <circle cx="26" cy="44" r="17" fill="#B8B4C2"/><circle cx="26" cy="44" r="10" fill="#F4A7B8" stroke="none"/>
    <circle cx="94" cy="44" r="17" fill="#B8B4C2"/><circle cx="94" cy="44" r="10" fill="#F4A7B8" stroke="none"/>
    <ellipse cx="60" cy="70" rx="32" ry="34" fill="#C9C5D3"/>
    <path d="M28 58Q28 22 60 22Q92 22 92 58z" fill="#E23B3B"/><path d="M40 26q20-8 40 0" fill="none" stroke="#FFFFFF" stroke-width="4"/><path d="M60 22v36" stroke="#FFFFFF" stroke-width="5"/>
    <path d="M30 56h60l-4 12H34z" fill="#7FD3F0" fill-opacity=".85"/><path d="M36 59h18" stroke="#FFFFFF" stroke-width="2.5"/>
    ${eye(48,76,4.5)}${eye(72,76,4.5)}
    <ellipse cx="60" cy="90" rx="5" ry="4" fill="#E77E91"/><path d="M50 97q10 6 20 0" fill="none"/>
    <path d="M36 90l-14-3M36 94l-14 3M84 90l14-3M84 94l14 3" stroke-width="1.5"/>
    <circle cx="82" cy="36" r="8" fill="#FFFFFF"/><text x="82" y="40" text-anchor="middle" font-size="11" font-weight="900" fill="#2A2420" stroke="none" font-family="sans-serif">7</text>
  `, '<g class="sa-notes" stroke="#9AA3AA" stroke-width="3" stroke-linecap="round" fill="none"><path d="M2 40h12M0 50h10M4 60h8"/></g>') },
  { id:'bergziege', hidden:true, name:'Bergziege', tier:'kult', animal:'Ziege', motion:'bob', art: () => shell(`
    <path d="M38 40Q22 22 32 6Q36 22 46 32M82 40Q98 22 88 6Q84 22 74 32" fill="#CDBBA0"/>
    <path d="M30 56l-18-6q4 12 18 14M90 56l18-6q-4 12-18 14" fill="#EDE6DA"/>
    <path d="M36 50Q36 28 60 28Q84 28 84 50v30q0 22-24 26q-24-4-24-26z" fill="#F4EFE6"/>
    <path d="M34 46Q34 18 60 18Q86 18 86 46z" fill="#C8243A"/><path d="M34 44h52" stroke="#FFFFFF" stroke-width="6"/><circle cx="60" cy="14" r="7" fill="#FFFFFF"/>
    <g><ellipse cx="48" cy="60" rx="6" ry="5" fill="#F5D27A"/><rect x="44" y="58.5" width="8" height="3" rx="1.5" fill="#2A2420" stroke="none"/></g>
    <g><ellipse cx="72" cy="60" rx="6" ry="5" fill="#F5D27A"/><rect x="68" y="58.5" width="8" height="3" rx="1.5" fill="#2A2420" stroke="none"/></g>
    <ellipse cx="60" cy="82" rx="12" ry="9" fill="#E8D9C4"/><path d="M55 80l2 2M65 80l-2 2" stroke-width="2"/><path d="M54 88q6 4 12 0" fill="none"/>
    <path d="M52 100q8 18 16 0" fill="#EDE6DA"/>
  `, '<g class="sa-notes" fill="#FFFFFF" stroke="#9AA3AA" stroke-width="1"><path d="M100 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M14 30l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/></g>') },
  { id:'dj-frosch', hidden:true, name:'DJ-Frosch', tier:'kult', animal:'Frosch', motion:'dance', art: () => shell(`
    <ellipse cx="60" cy="72" rx="40" ry="32" fill="#6CC04A"/>
    <circle cx="40" cy="42" r="15" fill="#6CC04A"/><circle cx="80" cy="42" r="15" fill="#6CC04A"/>
    <circle cx="40" cy="42" r="9" fill="#FFFFFF"/><circle cx="80" cy="42" r="9" fill="#FFFFFF"/><circle cx="42" cy="44" r="4.5" fill="#2A2420" stroke="none"/><circle cx="82" cy="44" r="4.5" fill="#2A2420" stroke="none"/>
    <path d="M26 66Q60 0 94 66" fill="none" stroke="#2A2420" stroke-width="6"/>
    <rect x="12" y="58" width="16" height="24" rx="7" fill="#F5E642"/><rect x="92" y="58" width="16" height="24" rx="7" fill="#F5E642"/>
    <path d="M36 84q24 20 48 0" fill="#C8243A"/><path d="M40 86q20 10 40 0" fill="none" stroke="#FFFFFF" stroke-width="2"/>
    <circle cx="44" cy="70" r="2" fill="#2E7D3A" stroke="none"/><circle cx="76" cy="70" r="2" fill="#2E7D3A" stroke="none"/>
    <ellipse cx="34" cy="80" rx="6" ry="3.5" fill="#FF9AC2" stroke="none" opacity=".7"/><ellipse cx="86" cy="80" rx="6" ry="3.5" fill="#FF9AC2" stroke="none" opacity=".7"/>
  `, '<g class="sa-notes" fill="#2A2420"><path d="M104 14v14a4 4 0 1 1-2-3.5V16l8-2v10a4 4 0 1 1-2-3.5V12z"/></g>') },
];

export const SHOP_AVATARS = AVATARS.filter((a) => !a.hidden).map(({ art, ...meta }) => ({ ...meta, render: art }));
export const SHOP_AVATAR_CSS = `
.shop-avatar-art{display:block;width:100%;height:100%;overflow:visible}
.shop-avatar{--ring:#9B8A72;position:relative;display:grid;place-items:center;isolation:isolate;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff8e8,#d8c7a5 72%,#8d7655);border:3px solid var(--ring);box-shadow:0 5px 0 #0002,inset 0 2px 7px #fff9;overflow:visible}
.shop-avatar::before{content:"";position:absolute;inset:-7px;border:2px solid #fff7;border-radius:50%;pointer-events:none}
.shop-avatar[data-tier="episch"]{--ring:#A66AD2;background:radial-gradient(circle at 35% 25%,#fff2ff,#c9a6e6 72%,#70439b)}
.shop-avatar[data-tier="legendaer"]{--ring:#E8B83F;background:radial-gradient(circle at 35% 25%,#fff9ce,#e8c45e 72%,#9d6b19);box-shadow:0 0 0 3px #f9e7a0,0 0 18px #f3cb56aa,inset 0 2px 7px #fff}
.shop-avatar[data-tier="legendaer"]::before{border-color:#fff2b8;box-shadow:0 0 12px #ffdc64}
.shop-avatar[data-tier="selten"]{--ring:#71A98A}
.shop-avatar[data-tier="kult"]{--ring:#E2557A;background:radial-gradient(circle at 35% 25%,#fff0f4,#f5a9bf 72%,#a3284f);box-shadow:0 0 0 3px #ffc2d3,0 0 16px #ff6f9a88,inset 0 2px 7px #fff}
.shop-avatar[data-motion="limp"] .shop-avatar-art{animation:shop-limp 2.6s ease-in-out infinite}
.shop-avatar[data-motion="shout"] .sa-shout{animation:shop-pulse .5s ease-in-out infinite}
.shop-avatar[data-motion="shout"] .shop-avatar-art{animation:shop-shake 1.2s ease-in-out infinite}
.shop-avatar[data-motion="chatter"] .sa-chatter{animation:shop-pulse 1.4s ease-in-out infinite}
@keyframes shop-limp{0%,100%{transform:rotate(0)}30%{transform:rotate(-4deg) translateY(2px)}60%{transform:rotate(1deg)}}
.shop-avatar .shop-avatar-art{width:100%;height:100%;animation:shop-breathe 3.8s ease-in-out infinite;transform-origin:50% 72%}
.shop-avatar .sa-steam,.shop-avatar .sa-sweat,.shop-avatar .sa-coins,.shop-avatar .sa-notes,.shop-avatar .sa-lights,.shop-avatar .sa-flame,.shop-avatar .sa-doubloon,.shop-avatar .sa-embers,.shop-avatar .sa-electric,.shop-avatar .sa-crown-glint{transform-box:fill-box;transform-origin:center;animation:shop-float 2.5s ease-in-out infinite}
.shop-avatar .sa-hearing{animation:shop-pulse 1.1s ease-in-out infinite}
.shop-avatar[data-motion="sigh"] .shop-avatar-art{animation:shop-sigh 4s ease-in-out infinite}
.shop-avatar[data-motion="rock"] .shop-avatar-art{animation:shop-rock 3.5s ease-in-out infinite}
.shop-avatar[data-motion="shake"] .shop-avatar-art{animation:shop-shake 2.8s ease-in-out infinite}
.shop-avatar[data-motion="pullup"] .shop-avatar-art{animation:shop-pullup 1.6s ease-in-out infinite}
.shop-avatar[data-motion="whine"] .shop-avatar-art{animation:shop-whine .5s ease-in-out infinite}
@keyframes shop-pullup{0%,100%{transform:translateY(0)}45%,55%{transform:translateY(-4px)}}
@keyframes shop-whine{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}
.shop-avatar[data-motion="coin"] .sa-coins{animation:shop-drop 2.6s ease-in-out infinite}
.shop-avatar[data-motion="grin"] .shop-avatar-art{animation:shop-grin 3.6s ease-in-out infinite}
.shop-avatar[data-motion="dance"] .shop-avatar-art{animation:shop-dance 2.4s ease-in-out infinite}
.shop-avatar[data-motion="rocket"] .shop-avatar-art{animation:shop-rocket 2.2s ease-in-out infinite}
.shop-avatar[data-motion="sway"] .shop-avatar-art{animation:shop-rock 2.8s ease-in-out infinite}
.shop-avatar[data-motion="flame"] .sa-embers{animation:shop-fire .9s ease-in-out infinite alternate}
.shop-avatar[data-motion="spark"] .sa-electric{animation:shop-spark .8s steps(2,end) infinite}
.shop-avatar[data-motion="royal"] .sa-crown-glint{animation:shop-twinkle 1.7s ease-in-out infinite}
@keyframes shop-breathe{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-2px) scale(1.015)}}
@keyframes shop-float{0%,100%{opacity:.65;transform:translateY(0) rotate(-3deg)}50%{opacity:1;transform:translateY(-4px) rotate(3deg)}}
@keyframes shop-pulse{50%{opacity:.25}}
@keyframes shop-sigh{0%,80%,100%{transform:translateY(0)}88%{transform:translateY(2px) scaleY(.97)}}
@keyframes shop-rock{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes shop-shake{0%,90%,100%{transform:rotate(0)}92%{transform:rotate(-2deg)}96%{transform:rotate(2deg)}}
@keyframes shop-drop{0%,100%{transform:translateY(-2px)}55%{transform:translateY(6px)}}
@keyframes shop-grin{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}
@keyframes shop-dance{0%,100%{transform:rotate(-3deg) translateY(0)}50%{transform:rotate(3deg) translateY(-3px)}}
@keyframes shop-rocket{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes shop-fire{from{opacity:.45;transform:scale(.8)}to{opacity:1;transform:scale(1.15)}}
@keyframes shop-spark{0%,100%{opacity:.2}50%{opacity:1}}
@keyframes shop-twinkle{0%,100%{opacity:.35}50%{opacity:1}}
@media(prefers-reduced-motion:reduce){.shop-avatar *{animation:none!important}}
`;

export function shopAvatar(id, className = '') {
  const item = AVATARS.find((a) => a.id === id);
  if (!item) return '';
  return `<span class="shop-avatar ${className}" data-avatar="${item.id}" data-tier="${item.tier}" data-motion="${item.motion}" aria-label="${item.name}">${item.art()}</span>`;
}

export function shopAvatarCard(id) {
  const item = AVATARS.find((a) => a.id === id);
  if (!item) return '';
  return `<article class="shop-avatar-card"><div class="shop-avatar-stage" data-tier="${item.tier}">${shopAvatar(id)}</div><div class="shop-avatar-meta"><strong>${item.name}</strong><span>${item.tier === 'legendaer' ? 'Legendär' : item.tier[0].toUpperCase() + item.tier.slice(1)} · ${item.price} Dublonen</span><small>${item.animal}</small></div></article>`;
}

export function shopAvatarGallery() {
  return `<div class="shop-avatar-gallery">${AVATARS.filter((a) => !a.hidden).map((a) => shopAvatarCard(a.id)).join('')}</div>`;
}

// ---------- Ganzkörper (v0.52): Kopf wie oben + Körper mit Kleidung und Requisite ----------
// Nur für große Ansichten (Shop, Startseite). Am Tisch bleibt der runde Kopf.
const limb = (d, color, w = 11) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const ARM = {
  down: ['M36 96Q26 116 25 136', 'M84 96Q94 116 95 136', [25, 138], [95, 138]],
  hip: ['M36 96Q20 112 32 128', 'M84 96Q100 112 88 128', [33, 129], [87, 129]],
  up: ['M36 96Q20 84 18 62', 'M84 96Q100 84 102 62', [18, 60], [102, 60]],
  hold: ['M36 96Q24 112 30 126', 'M84 96Q96 112 90 126', [30, 128], [90, 128]],
};
// v0.92 (Alp): Füße mit Charakter – Hufe, Krallen, Pfoten, Plateau, Holzbein, Stachelstiefel, Düsen, Turnschuhe
const footX = (leg, dflt) => { const m = /(-?\d+(?:\.\d+)?)\s+188\s*$/.exec(leg || '') || /V188$/.exec(leg || ''); const n = /M(\d+)/.exec(leg || ''); return m && m[1] ? Number(m[1]) : n ? Number(n[1]) : dflt; };
function feetArt(kind, c, legL, legR, fur) {
  const xs = [footX(legL, 48), footX(legR, 72)];
  const sh = (d, f = c) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  return xs.map((x, i) => { const L = i === 0;
    switch (kind) {
      case 'huf': return sh(`M${x - 9} 194l2-9h14l2 9z`, '#4A3530') + `<path d="M${x} 186v8" stroke="${INK}" stroke-width="2"/><path d="M${x - 8} 186h16" stroke="${c}" stroke-width="4"/>`;
      case 'kuhhuf': return `<path d="M${x - 8} 180h16" stroke="${fur || '#FFFDF5'}" stroke-width="7" stroke-linecap="round"/>` + sh(`M${x - 9} 195l1-9h16l1 9z`, '#3A302B') + `<path d="M${x} 187v8" stroke="#6B5A50" stroke-width="2"/>`;
      case 'kralle': return `<g stroke="#E8A52F" stroke-width="4" stroke-linecap="round" fill="none"><path d="M${x} 186v8"/><path d="M${x} 192l${L ? -10 : 10} 3"/><path d="M${x} 192l${L ? 4 : -4} 4"/><path d="M${x} 192l${L ? -4 : 4} 5"/></g><path d="M${x} 186v8M${x} 192l${L ? -10 : 10} 3" stroke="${INK}" stroke-width="1" fill="none" opacity=".5"/>`;
      case 'pfote': return sh(`M${x - 10} 195q0-11 10-11t10 11z`, fur || c) + `<g fill="#E7A6B4"><circle cx="${x - 5}" cy="192" r="1.8"/><circle cx="${x}" cy="190" r="1.8"/><circle cx="${x + 5}" cy="192" r="1.8"/></g>`;
      case 'plateau': return sh(`M${x - 11} 196v-6q0-7 11-7t11 7v6z`, c) + `<rect x="${x - 11}" y="194" width="22" height="7" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><g fill="#FFFFFF"><circle cx="${x - 5}" cy="188" r="1.4"/><circle cx="${x + 4}" cy="190" r="1.4"/></g>`;
      case 'holzbein': return L ? sh(`M${x - 13} 194q1-9 15-9t14 9z`) : `<path d="M${x} 176v20" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/><path d="M${x} 176v20" stroke="${INK}" stroke-width="1.5" opacity=".4"/>`;
      case 'stachel': return sh(`M${x - 11} 195q0-12 11-12t11 12z`, '#3A3040') + `<path d="M${x - 8} 184l-3-6 6 3M${x + 8} 184l3-6-6 3M${x} 182l0-7 3 6" fill="#C9D3DB" stroke="${INK}" stroke-width="1.5"/>`;
      // v1.6 neue Schuhe
      case 'gummi': return sh(`M${x - 9} 194v-16h18v16z`, '#F5C542') + sh(L ? `M${x - 14} 195q0-6 6-6h17v6z` : `M${x - 9} 195v-6h17q6 0 6 6z`, '#F5C542') + `<path d="M${x - 9} 180h18" stroke="#E0A030" stroke-width="3"/>`;
      case 'cowboy': return sh(`M${x - 8} 190v-14h16v14z`, '#8A5A2B') + sh(L ? `M${x - 16} 196q2-7 10-7h14v7z` : `M${x - 8} 196v-7h14q8 0 10 7z`, '#8A5A2B') + `<path d="M${x - 7} 182q7 4 14 0" stroke="#E0B23C" stroke-width="2" fill="none"/><g class="spur"><circle cx="${L ? x + 10 : x - 10}" cy="192" r="3.5" fill="none" stroke="#C9D3DB" stroke-width="2" stroke-dasharray="2 1.5"/></g>`;
      case 'moon': return sh(`M${x - 13} 196q-2-16 13-18q15 2 13 18z`, '#E9EEF2') + `<path d="M${x - 12} 190h24" stroke="#5C8CFF" stroke-width="3"/><path d="M${x - 11} 196h22" stroke="#9AA3AA" stroke-width="4"/>`;
      case 'lava': return sh(L ? `M${x - 14} 195q1-10 14-10t13 10z` : `M${x - 13} 195q0-10 13-10t14 10z`, '#2A2420') + `<g class="lavaglow"><path d="M${x - 10} 192l4-5 3 4 4-6 3 5 4-3" fill="none" stroke="#FF6A1C" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${x}" cy="198" rx="12" ry="2.5" fill="#FF6A1C" opacity=".6"/></g>`;
      // v1.5 Raketenstiefel: Metallstiefel mit Düse + mehrlagige, flackernde Flamme und Rauch
      case 'duese': return `<g class="rkt">` + sh(L ? `M${x - 14} 190q0-10 14-10t13 10z` : `M${x - 13} 190q0-10 13-10t14 10z`, '#C9D3DB') +
        `<path d="M${x - 11} 186h22" stroke="#C8443A" stroke-width="3"/><path d="M${x - 8} 190h16l-3 7h-10z" fill="#5B6670" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
        `<g class="rkfire" transform="translate(${x} 197)"><path class="f1" d="M-9 0q9 38 18 0z" fill="#FF6A1C"/><path class="f2" d="M-6 0q6 26 12 0z" fill="#FFC23A"/><path class="f3" d="M-3 0q3 14 6 0z" fill="#FFF8D8"/></g>` +
        `<g class="rksmoke" fill="#E9EEF2" opacity=".7"><circle class="s1" cx="${x - 4}" cy="214" r="3"/><circle class="s2" cx="${x + 5}" cy="216" r="2.5"/></g></g>`;
      case 'sneaker': return sh(L ? `M${x - 14} 194q1-9 15-9t14 9z` : `M${x - 13} 194q0-9 14-9t15 9z`, '#FFFFFF') + `<path d="M${x - 12} 193h26" stroke="${c}" stroke-width="3"/><path d="M${x - 2} 187l4 3M${x + 2} 186l4 3" stroke="${INK}" stroke-width="1.5"/>`;
      default: return sh(L ? `M${x - 15} 194q1-9 15-9t14 9z` : `M${x - 14} 194q0-9 14-9t15 9z`);
    } }).join('');
}
// Untergründe aus der Kuh-Kiste: die Figur steht/fährt auf etwas
const RIDE_ART = { // v1.6: mit Bewegung (Räder drehen, Rauch, Blinklicht, Federn, Regenbogen)
  // v2.1 neue Fahrzeuge
  rennauto: `<g class="ride racecar"><path d="M6 200q0-14 18-16h22l8-10h22l6 10h18q16 2 16 16z" fill="#E23B3B" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 184h28" stroke="#FFFFFF" stroke-width="4"/><rect x="100" y="182" width="14" height="6" rx="2" fill="#2A2420"/><circle cx="64" cy="192" r="6" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/><text x="64" y="195" text-anchor="middle" font-size="8" font-weight="900" fill="#2A2420" font-family="sans-serif">7</text>${[[26, 0], [96, 1]].map(([x]) => `<g transform="translate(${x} 204)"><g class="wheel"><circle r="10" fill="#2A2420"/><circle r="4" fill="#9AA3AA"/><path d="M0 -8v16M-8 0h16" stroke="#5B6168" stroke-width="2"/></g></g>`).join('')}<g class="puffs" fill="#D9DEE4" stroke="${INK}" stroke-width="1"><circle class="pf" cx="-2" cy="196" r="4"/><circle class="pf p2" cx="-8" cy="192" r="3"/></g></g>`,
  bobbycar: `<g class="ride bobby"><path d="M16 198q0-12 14-14h40q6-12 18-12q12 0 14 12q8 2 8 14z" fill="#E23B3B" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M88 172l-4-10M80 162h10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="190" r="3" fill="#F5E642"/>${[[30, 0], [94, 1]].map(([x]) => `<g transform="translate(${x} 204)"><g class="wheel"><circle r="9" fill="#2A2420"/><circle r="4" fill="#FFFFFF"/></g></g>`).join('')}</g>`,
  einrad: `<g class="ride unicycle"><path d="M60 176v24" stroke="#9AA3AA" stroke-width="4"/><rect x="48" y="170" width="24" height="7" rx="3" fill="#2A2420"/><g transform="translate(60 204)"><g class="wheel"><circle r="13" fill="none" stroke="#2A2420" stroke-width="5"/><path d="M0 -11v22M-11 0h22M-8 -8l16 16M8 -8l-16 16" stroke="#9AA3AA" stroke-width="1.5"/></g></g></g>`,
  skateboard: `<g class="ride sk"><rect x="18" y="195" width="84" height="8" rx="4" fill="#2A2440" stroke="${INK}" stroke-width="2.5"/><path d="M24 199q8-6 12 0q6-7 12 0q6-7 12 0" fill="none" stroke="#FF6A1C" stroke-width="3"/><path d="M26 199q8-4 10 0q6-5 10 0" fill="none" stroke="#FFC23A" stroke-width="1.5"/><g class="whl"><circle cx="34" cy="207" r="5" fill="#7CF0FF" stroke="${INK}" stroke-width="2"/><path d="M31 207h6" stroke="${INK}" stroke-width="1.2"/></g><g class="whl"><circle cx="86" cy="207" r="5" fill="#7CF0FF" stroke="${INK}" stroke-width="2"/><path d="M83 207h6" stroke="${INK}" stroke-width="1.2"/></g></g>`,
  rollschuhe: `<g class="ride"><g fill="#FF5C8A" stroke="${INK}" stroke-width="2"><rect x="32" y="192" width="30" height="7" rx="2"/><rect x="58" y="192" width="30" height="7" rx="2"/></g><path d="M34 195h26M60 195h26" stroke="#FFFFFF" stroke-width="1.5"/>${[37, 56, 63, 83].map((cx) => `<g class="whl"><circle cx="${cx}" cy="203" r="4" fill="#7FD3F0" stroke="${INK}" stroke-width="1.8"/><path d="M${cx - 2.5} 203h5" stroke="${INK}" stroke-width="1.2"/></g>`).join('')}</g>`,
  stelzen: `<g class="ride pogo"><path d="M44 170v40M76 170v40" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M40 200l8 2-8 2 8 2-8 2M72 200l8 2-8 2 8 2-8 2" fill="none" stroke="#9AA3AA" stroke-width="2"/><path d="M36 196h16M68 196h16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`,
  traktor: `<g class="ride"><path d="M14 196h92l-6-16H30z" fill="#3FA34D" stroke="${INK}" stroke-width="2.5"/><path d="M30 186h68" stroke="#2E7D3A" stroke-width="2"/><rect x="74" y="168" width="20" height="14" rx="2" fill="#BFE6FF" stroke="${INK}" stroke-width="2"/><circle class="beacon" cx="84" cy="164" r="3.5" fill="#FFB02E" stroke="${INK}" stroke-width="1.5"/><g class="whl"><circle cx="30" cy="204" r="10" fill="#2A2420"/><circle cx="30" cy="204" r="4" fill="#F5D75B"/><path d="M30 195v18M21 204h18" stroke="#5B4A44" stroke-width="2"/></g><g class="whl"><circle cx="94" cy="206" r="7" fill="#2A2420"/><circle cx="94" cy="206" r="3" fill="#F5D75B"/><path d="M94 200v12M88 206h12" stroke="#5B4A44" stroke-width="1.5"/></g><path d="M22 180v-10" stroke="${INK}" stroke-width="4"/><g class="exhaust" fill="#C9D3DB"><circle cx="22" cy="166" r="3"/><circle cx="19" cy="160" r="2.5"/></g></g>`,
  wolke: `<g class="ride cloud"><path d="M24 214q14-10 36-10t36 10" fill="none" stroke="#FF5C5C" stroke-width="2.5" opacity=".8"/><path d="M27 217q13-9 33-9t33 9" fill="none" stroke="#F5E642" stroke-width="2.5" opacity=".8"/><path d="M30 220q12-8 30-8t30 8" fill="none" stroke="#4FA8FF" stroke-width="2.5" opacity=".8"/><path d="M14 204q-10-14 8-16q0-14 18-10q8-12 24-3q16-9 24 5q16-2 16 12q8 12-6 14H20q-10 0-6-2z" fill="#FFFFFF" stroke="#BFD3E6" stroke-width="2.5"/><path d="M28 194q7-5 14 0M66 191q7-5 14 0M46 198q6-4 12 0" stroke="#D6E4F0" stroke-width="2" fill="none"/><g class="drops" fill="#BFE6FF"><circle cx="38" cy="210" r="1.6"/><circle cx="74" cy="212" r="1.6"/></g></g>`,
  hoverboard: `<g class="ride hover-b"><ellipse cx="60" cy="211" rx="34" ry="3" fill="#7CF0FF" opacity=".45"/><rect x="18" y="194" width="84" height="9" rx="4.5" fill="#E9EEF2" stroke="${INK}" stroke-width="2.5"/><path d="M26 198h68" stroke="#7CF0FF" stroke-width="2.5" class="glowline"/><circle cx="30" cy="205" r="3" fill="#7CF0FF"/><circle cx="90" cy="205" r="3" fill="#7CF0FF"/></g>`,
};
const RIDE_OFF = { rennauto: -22, bobbycar: -20, einrad: -26, skateboard: -11, rollschuhe: -9, stelzen: -18, traktor: -22, wolke: -12, hoverboard: -16 };
const RIDE_SC = { rennauto: 1.2, bobbycar: 1.4, einrad: 1.15, skateboard: 1.35, rollschuhe: 1.25, stelzen: 1.1, traktor: 1.5, wolke: 1.4, hoverboard: 1.35 };
function figureBody(b) {
  const [aL, , hL] = [ARM[b.armL || 'down'][0], 0, ARM[b.armL || 'down'][2]];
  const aR = ARM[b.armR || 'down'][1], hR = ARM[b.armR || 'down'][3];
  const sleeve = b.sleeve || b.top;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${b.hand || b.fur}" stroke="${INK}" stroke-width="2.5"/>`;
  return `${b.back || ''}
    ${b.feet === 'holzbein' ? limb(b.legL || 'M48 150V188', b.pants, 13) + limb('M72 150V176', b.pants, 13) : limb(b.legL || 'M48 150V188', b.pants, 13) + limb(b.legR || 'M72 150V188', b.pants, 13)}
    ${feetArt(b.feet, b.shoes, b.legL, b.legR, b.fur)}
    <path d="M36 90Q60 80 84 90L90 152Q60 162 30 152Z" fill="${b.top}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${b.chest || ''}
    ${limb(aL, sleeve)}${limb(aR, sleeve)}${hand(...hL)}${hand(...hR)}
    ${b.front || ''}`;
}
const BODIES = {
  noergler: { feet: 'pfote', fur: '#B99B75', top: '#7B6A57', pants: '#5A5047', shoes: '#3B332E', armL: 'hold', armR: 'hip',
    chest: '<path d="M60 88v62" stroke="#2A2420" stroke-width="2"/><circle cx="64" cy="104" r="2.5" fill="#E8D8B5"/><circle cx="64" cy="118" r="2.5" fill="#E8D8B5"/><circle cx="64" cy="132" r="2.5" fill="#E8D8B5"/><path d="M44 96l16 14 16-14" fill="none" stroke="#5A4A3A" stroke-width="2"/>' },
  'opa-ratte': { feet: 'pfote', fur: '#9D98A8', hand: '#E7A6B4', top: '#6E8B5E', sleeve: '#D9D3C4', pants: '#8A7A66', shoes: '#5B4A3C', armL: 'hold',
    chest: '<path d="M44 98h32M42 112h36M41 126h38M40 140h40" stroke="#5B744D" stroke-width="2.5" stroke-dasharray="3 3"/>',
    front: '<path d="M30 130v62" stroke="#805B3D" stroke-width="5"/>' },
  'business-huhn': { feet: 'kralle', fur: '#FFF1D5', top: '#4D688B', pants: '#3E5573', shoes: '#22252B', armR: 'hold',
    chest: '<path d="M50 88l10 30 10-30z" fill="#E9EEF4"/><path d="M57 92l3 30 3-30z" fill="#C8443A"/>',
    front: '<rect x="80" y="128" width="26" height="20" rx="3" fill="#6B4A2E" stroke="#2A2420" stroke-width="2.5"/><path d="M88 128v-4h10v4" fill="none" stroke="#2A2420" stroke-width="2.5"/>' },
  'spar-schwein': { feet: 'huf', fur: '#F6B7C5', top: '#E7C84C', pants: '#4E6FA3', shoes: '#C1443A', armL: 'hold', armR: 'hold',
    chest: '<path d="M44 112h32" stroke="#B9982F" stroke-width="3"/>',
    front: '<ellipse cx="60" cy="130" rx="22" ry="15" fill="#F6B7C5" stroke="#2A2420" stroke-width="2.5"/><path d="M52 118h16" stroke="#2A2420" stroke-width="3"/><circle cx="74" cy="128" r="2" fill="#2A2420"/>' },
  'boersen-gauner': { fur: '#D98A49', top: '#3A3550', pants: '#2E2A40', shoes: '#151319', armL: 'hold', armR: 'up',
    chest: '<path d="M44 96v52M52 92v60M68 92v60M76 96v52" stroke="#55507A" stroke-width="1.5"/><path d="M50 90l10 26 10-26" fill="#FFF8E8"/><path d="M46 104q14 14 28 0" fill="none" stroke="#E9C15D" stroke-width="3"/>',
    front: '<rect x="94" y="44" width="22" height="13" rx="2" fill="#7FBF6E" stroke="#2A2420" stroke-width="2" transform="rotate(-12 105 50)"/><text x="105" y="54" font-size="9" font-weight="800" text-anchor="middle" fill="#2A5A30" font-family="sans-serif" transform="rotate(-12 105 50)">$</text>' },
  'disco-kuh': { feet: 'plateau', fur: '#FFFDF5', top: '#8E4FC2', pants: '#8E4FC2', shoes: '#F5D75B', armL: 'up', armR: 'hip',
    legL: 'M48 150Q44 172 40 188', legR: 'M72 150Q76 172 80 188',
    chest: '<g fill="#F5D75B"><circle cx="48" cy="104" r="2.5"/><circle cx="66" cy="112" r="2.5"/><circle cx="54" cy="128" r="2.5"/><circle cx="74" cy="136" r="2.5"/><circle cx="44" cy="142" r="2.5"/></g><path d="M44 92l16 22 16-22" fill="none" stroke="#F5D75B" stroke-width="3"/>' },
  'raketen-esel': { feet: 'duese', fur: '#AEB7C0', hand: '#DCE3EA', top: '#E9EEF2', pants: '#E9EEF2', shoes: '#5B6670', armL: 'hip', armR: 'up',
    back: '<rect x="28" y="96" width="64" height="44" rx="10" fill="#E2643A" stroke="#2A2420" stroke-width="3"/><path d="M34 140q-4 14 4 20q6-8 2-20M86 140q4 14-4 20q-6-8-2-20" fill="#F6B13A" stroke="#B74A27" stroke-width="2"/>',
    chest: '<rect x="48" y="104" width="24" height="16" rx="3" fill="#5B6670" stroke="#2A2420" stroke-width="2"/><circle cx="54" cy="112" r="2.5" fill="#E2643A"/><circle cx="62" cy="112" r="2.5" fill="#F5D75B"/><circle cx="70" cy="112" r="2.5" fill="#57F5F1"/><path d="M32 150h56" stroke="#E2643A" stroke-width="4"/>' },
  'piraten-papagei': { feet: 'holzbein', fur: '#35A978', hand: '#E8A52F', top: '#A2352E', pants: '#3B2A22', shoes: '#22201E', armL: 'hold', armR: 'up',
    chest: '<path d="M60 90v60" stroke="#2A2420" stroke-width="2"/><g fill="#F4D44F" stroke="#8A5A12" stroke-width="1.5"><circle cx="53" cy="104" r="2.5"/><circle cx="67" cy="104" r="2.5"/><circle cx="53" cy="120" r="2.5"/><circle cx="67" cy="120" r="2.5"/></g><rect x="31" y="132" width="58" height="8" fill="#3B2A22"/><rect x="54" y="130" width="12" height="12" rx="2" fill="#F4D44F" stroke="#8A5A12" stroke-width="2"/>',
    front: '<path d="M102 60L112 22" stroke="#C9D3DB" stroke-width="5"/><path d="M96 60h12" stroke="#8A5A12" stroke-width="5"/>' },
  daemonenritter: { feet: 'stachel', fur: '#4A3B49', hand: '#5A4E5C', top: '#5A4E5C', pants: '#4A4150', shoes: '#2A232B', armL: 'down', armR: 'hold',
    back: '<path d="M34 92Q16 150 22 192H98Q104 150 86 92Z" fill="#7B3438" stroke="#2A2420" stroke-width="3"/>',
    chest: '<path d="M38 100h44M36 120h48M34 140h52" stroke="#3A3040" stroke-width="2.5"/><path d="M52 104l8 18 8-18z" fill="#FF5A43"/>',
    front: '<path d="M90 132V76" stroke="#C9D3DB" stroke-width="6"/><path d="M80 134h20" stroke="#D9B45A" stroke-width="5"/><path d="M90 76l-4 6h8z" fill="#C9D3DB"/>' },
  'cyborg-hahn': { feet: 'kralle', fur: '#D9E0E6', hand: '#8796A6', top: '#8796A6', pants: '#687A8C', shoes: '#344B5F', armL: 'up', armR: 'hip',
    chest: '<rect x="46" y="100" width="28" height="22" rx="4" fill="#182D43" stroke="#34E8EF" stroke-width="2"/><path d="M50 112h6l3-6 4 12 3-6h4" fill="none" stroke="#57F5F1" stroke-width="2"/><path d="M40 136h40" stroke="#34E8EF" stroke-width="2.5" stroke-dasharray="5 4"/>' },
  'kuh-kaiser': { feet: 'kuhhuf', fur: '#FFFDF5', top: '#B3242E', pants: '#7A1820', shoes: '#C58B25', armL: 'hold', armR: 'down',
    back: '<path d="M34 92Q14 150 18 194H102Q106 150 86 92Z" fill="#8E1C26" stroke="#2A2420" stroke-width="3"/>',
    chest: '<path d="M36 90Q60 106 84 90L84 100Q60 116 36 100Z" fill="#FFFDF5" stroke="#2A2420" stroke-width="2"/><g fill="#2A2420"><circle cx="46" cy="99" r="1.6"/><circle cx="60" cy="104" r="1.6"/><circle cx="74" cy="99" r="1.6"/></g><path d="M60 110v40" stroke="#E8B83F" stroke-width="3"/>',
    front: '<path d="M30 128V70" stroke="#C58B25" stroke-width="5"/><circle cx="30" cy="66" r="7" fill="url(#gold-glow)" stroke="#8B5B12" stroke-width="2"/><circle cx="30" cy="66" r="2.5" fill="#E64D4D"/>' },
  'bennet-verletzt': { fur: '#B7B4BE', top: '#5E86B8', pants: '#3E4E6A', shoes: '#2A2A30', armL: 'hold', armR: 'hold',
    legL: 'M48 150Q50 168 44 184',
    chest: '<path d="M38 96Q60 130 84 96" fill="none" stroke="#FFFFFF" stroke-width="7"/><path d="M38 96Q60 130 84 96" fill="none" stroke="#E46A6A" stroke-width="2" stroke-dasharray="4 4"/>',
    front: '<rect x="62" y="160" width="20" height="30" rx="6" fill="#FFFFFF" stroke="#2A2420" stroke-width="2.5"/><path d="M66 168l12 4M66 176l12 4" stroke="#E46A6A" stroke-width="2"/><path d="M96 196L100 108" stroke="#8A6340" stroke-width="5"/><path d="M90 112h18" stroke="#8A6340" stroke-width="6"/>' },
  'nico-schreit': { feet: 'sneaker', fur: '#F5A3B6', top: '#3A6FB0', pants: '#2E3B52', shoes: '#F2F2F2', armL: 'up', armR: 'up',
    chest: '<path d="M46 92q14 14 28 0" fill="none" stroke="#2A4F80" stroke-width="3"/><rect x="44" y="124" width="32" height="14" rx="5" fill="#2F5C95" stroke="#2A2420" stroke-width="2"/><path d="M54 96v12M66 96v12" stroke="#F2F2F2" stroke-width="2"/>' },
  'alp-quasselt': { fur: '#A86D42', top: '#F2F2F2', pants: '#2F3A4A', shoes: '#6B4A2E', armL: 'up', armR: 'hip',
    chest: '<path d="M50 90l10 14 10-14" fill="none" stroke="#2A2420" stroke-width="2"/><path d="M60 104v46" stroke="#D0D4DA" stroke-width="2"/><circle cx="60" cy="116" r="1.8" fill="#9AA3AD"/><circle cx="60" cy="130" r="1.8" fill="#9AA3AD"/>',
    front: '<rect x="8" y="42" width="14" height="22" rx="3" fill="#2A2420"/><rect x="10" y="45" width="10" height="15" rx="1" fill="#7FD3F0"/>' },
  'mr-passt-schon': { fur: '#C98E58', top: '#F2F2F2', sleeve: '#F2F2F2', pants: '#4E6FA3', shoes: '#F2F2F2', armL: 'hip', armR: 'up',
    chest: '<path d="M44 92l16 18 16-18" fill="none" stroke="#C9D3DB" stroke-width="3"/><path d="M40 120h40" stroke="#E64B3B" stroke-width="5"/>' },
  'mama-sports': { feet: 'sneaker', fur: '#C98E62', top: '#FF5C8A', sleeve: '#FF5C8A', pants: '#2F3A4A', shoes: '#F2F2F2', armL: 'up', armR: 'hip',
    legL: 'M48 150Q44 172 40 188', legR: 'M72 150Q76 172 80 188',
    chest: '<path d="M38 104h44M38 112h44" stroke="#fff" stroke-width="3"/><path d="M60 90l-4 40" stroke="#E8B83F" stroke-width="2"/><circle cx="56" cy="134" r="5" fill="#C9D3DB" stroke="#2A2420" stroke-width="2"/>' },
  'dumme-kuh': { feet: 'kuhhuf', fur: '#FFFDF5', top: '#FFFDF5', pants: '#FFFDF5', shoes: '#302D2C', armL: 'up', armR: 'up',
    back: '<path d="M34 92Q14 150 18 194H102Q106 150 86 92Z" fill="#E8B83F" stroke="#2A2420" stroke-width="3"/>',
    chest: '<path d="M42 110q-6-12 8-12q8 8-2 16zM68 128q12-6 12 8q-8 10-16 2z" fill="#302D2C"/><path d="M40 92h40" stroke="#E8B83F" stroke-width="5"/>' },
  'dickes-huhn': { feet: 'kralle', fur: '#FFF4DE', hand: '#FFF4DE', top: '#FFF4DE', pants: '#F0A52E', shoes: '#F0A52E', armL: 'hip', armR: 'hip',
    back: '<ellipse cx="60" cy="126" rx="40" ry="36" fill="#FFF4DE" stroke="#2A2420" stroke-width="3"/>',
    chest: '<ellipse cx="60" cy="132" rx="44" ry="11" fill="#FF8A3D" stroke="#2A2420" stroke-width="3"/><ellipse cx="60" cy="132" rx="28" ry="5" fill="#FFF4DE" stroke="none"/>' },
  'bontje-lebkuchen': { fur: '#B5703A', top: '#B5703A', sleeve: '#B5703A', pants: '#B5703A', shoes: '#B5703A', armL: 'up', armR: 'hip',
    chest: '<circle cx="60" cy="104" r="4" fill="#E64B3B"/><circle cx="60" cy="120" r="4" fill="#5BC0EB"/><circle cx="60" cy="136" r="4" fill="#8BD448"/><path d="M38 96q22 8 44 0M36 146q24 8 48 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 4"/>' },
  'schmatz-zwillinge': { feet: 'huf', fur: '#F6B7C5', top: '#7FD3A8', sleeve: '#7FD3A8', pants: '#3E5573', shoes: '#E64B3B', armL: 'hold', armR: 'hold',
    front: '<path d="M44 128h32l-4 14H48z" fill="#F7C34D" stroke="#2A2420" stroke-width="2.5"/><circle cx="54" cy="128" r="4" fill="#E64B3B" stroke="#2A2420" stroke-width="1.5"/><circle cx="66" cy="127" r="4" fill="#8BD448" stroke="#2A2420" stroke-width="1.5"/>' },
  'nacht-gohan': { feet: 'pfote', fur: '#565B66', top: '#565B66', sleeve: '#565B66', pants: '#4A4E57', shoes: '#3B3F47', armL: 'hold', armR: 'down',
    back: '<path d="M88 150q30 6 24 40q-10-24-24-26" fill="#4A4E57" stroke="#2A2420" stroke-width="3"/>',
    chest: '<ellipse cx="60" cy="126" rx="16" ry="22" fill="#7A7F8A" stroke="none"/>' },
  'mogli-schielt': { feet: 'pfote', fur: '#FAFAF7', top: '#FAFAF7', sleeve: '#FAFAF7', pants: '#FAFAF7', shoes: '#F4C6D0', armL: 'down', armR: 'up',
    back: '<path d="M88 150q30 6 24 40q-10-24-24-26" fill="#FAFAF7" stroke="#2A2420" stroke-width="3"/>',
    chest: '<path d="M44 94q16 10 32 0" fill="none" stroke="#2D7BD8" stroke-width="5"/><circle cx="60" cy="102" r="5" fill="#E8B83F" stroke="#2A2420" stroke-width="2"/>' },
  'klimmzug-mina': { feet: 'huf', fur: '#9A5E36', top: '#3FA34D', sleeve: '#9A5E36', pants: '#2F3A4A', shoes: '#4A3530', armL: 'up', armR: 'up',
    back: '<path d="M2 58H118" stroke="#9AA3AA" stroke-width="6" stroke-linecap="round"/><path d="M2 58H118" stroke="#2A2420" stroke-width="1.5" opacity=".4"/><path d="M6 58V200M114 58V200" stroke="#6B7680" stroke-width="5"/><path d="M88 150q26 4 22 40q-8-22-22-28" fill="#2A2420" stroke="#2A2420" stroke-width="2"/>',
    chest: '<path d="M44 104q8 6 16 0q8 6 16 0" fill="none" stroke="#2E7D3A" stroke-width="2.5"/><path d="M52 118h16M52 128h16M52 138h16M60 114v28" stroke="#2E7D3A" stroke-width="2"/>' },
  'turn-linda': { feet: 'kralle', fur: '#F7A1C1', hand: '#F7A1C1', top: '#FF5C8A', sleeve: '#F7A1C1', pants: '#F7A1C1', shoes: '#E8A52F', armL: 'up', armR: 'up',
    legL: 'M50 150V190', legR: 'M70 150Q92 146 104 124',
    back: '<path d="M30 112q-26-10-24 20q14-10 28-6z" fill="#F7A1C1" stroke="#2A2420" stroke-width="2.5"/>',
    chest: '<path d="M40 96q20 16 40 0" fill="none" stroke="#FFFFFF" stroke-width="3"/><circle cx="60" cy="120" r="3" fill="#F5E642" stroke="#2A2420" stroke-width="1.5"/><path d="M34 148q26 10 52 0" fill="none" stroke="#C8243A" stroke-width="3"/>',
    front: '<path d="M102 60q14-18 4-34q-8-12 2-24" fill="none" stroke="#FF5C8A" stroke-width="4" stroke-linecap="round" class="ribbon"/><path d="M102 60l-2 10" stroke="#2A2420" stroke-width="3"/>' },
  'quengel-nila': { feet: 'pfote', fur: '#8FCB6B', hand: '#8FCB6B', top: '#FFC2D6', sleeve: '#8FCB6B', pants: '#8FCB6B', shoes: '#5E9A44', armL: 'down', armR: 'down',
    back: '<ellipse cx="60" cy="124" rx="46" ry="42" fill="#B0703A" stroke="#2A2420" stroke-width="3"/><path d="M60 90l14 10v18l-14 10-14-10v-18z M34 112l12 6v16l-12 8M86 112l-12 6v16l12 8M60 128v20M46 150l14-2 14 2" fill="none" stroke="#6E4220" stroke-width="2.5"/>',
    chest: '<path d="M44 96q16 8 32 0" fill="none" stroke="#FF7AA8" stroke-width="3"/><path d="M50 112h20M48 124h24M50 136h20" stroke="#E7A6B4" stroke-width="2"/>',
    front: '<path d="M44 196q-8-4-6-10" fill="none" stroke="#2A2420" stroke-width="2"/>' },
  'dicker-gojo': { feet: 'pfote', fur: '#F0BE88', top: '#F0BE88', sleeve: '#F0BE88', pants: '#F0BE88', shoes: '#C98A4E', armL: 'hold', armR: 'hip',
    back: '<ellipse cx="60" cy="130" rx="44" ry="38" fill="#F0BE88" stroke="#2A2420" stroke-width="3"/>',
    chest: '<ellipse cx="60" cy="134" rx="26" ry="24" fill="#FBE3C5" stroke="none"/>',
    front: '<path d="M22 124q8-10 16 0q-8 8-16 0z" fill="#9BD3F0" stroke="#2A2420" stroke-width="2"/><path d="M16 124l-6-4v8z" fill="#9BD3F0" stroke="#2A2420" stroke-width="2"/>' },
};

// Bewegungen der Ganzkörper-Figur: dieselben wie beim Kopf, nur am ganzen Körper (Drehpunkt an den Füßen)
export const SHOP_AVATAR_FULL_CSS = SHOP_AVATAR_CSS.split('\n')
  .filter((l) => /^\.shop-avatar(\[data-motion="[a-z]+"\])? \.(shop-avatar-art|sa-)/.test(l))
  .map((l) => l.replace(/^\.shop-avatar/, '.shop-avatar-full').replace(/,\.shop-avatar \./g, ',.shop-avatar-full .'))
  .join('\n') + `
.shop-avatar-full{display:block;position:relative;aspect-ratio:120/200;isolation:isolate}
.shop-avatar-full .shop-avatar-art{display:block;width:100%;height:100%;overflow:visible;transform-origin:50% 96%}
.shop-avatar-full .sa-low{display:none}
@media(prefers-reduced-motion:reduce){.shop-avatar-full *{animation:none!important}}`;

// v0.91 Outfit: Kopf, Brust, Beine aus verschiedenen Avataren oder der Kuh-Kiste + Gegenstand; komplettes Set → Effekt
const avOf = (part, slot) => { const v = String(part || ''); return v.startsWith(`${slot}:`) ? v.slice(slot.length + 1) : null; };
// v0.93 Ausschnitte für Garderobe-Kacheln (Figur 120×200, Helm/Fahrzeug ragen etwas raus)
const THUMB_VB = { kopf: '4 -10 112 104', brust: '14 76 92 88', beine: '-8 128 136 92', ding: '46 14 90 128' };
// v2.1.5 (Alp): rundes Spielerbild = der Kopf, den man gerade trägt (Kisten-Kopf mit Tierkopf oder Kopf eines anderen Avatars)
export function headIdOf(id, outfit = null) {
  const o = fullOutfit(id, outfit); const h = itemInfo(o.kopf)?.head || avOf(o.kopf, 'kopf');
  return h && AVATARS.some((a) => a.id === h) ? h : id;
}
// v2.9 (Alp): Profilbild = die im Profil gewählte Figur, unabhängig vom getragenen Kopf-Teil
export function shopAvatarHead(id, outfit = null, className = '') { return shopAvatar(id, className); }
const NOFX = { back: '', front: '' };
const waF = (pl, art, id, tag) => (dingBehind(id) ? NOFX : weaponAura(pl, art, id, tag)); // v2.22
const wfF = (pl, id) => (dingBehind(id) ? '' : weaponFx(pl));
export function shopAvatarFull(id, className = '', outfit = null) {
  const o = fullOutfit(id, outfit);
  const headInfo = itemInfo(o.kopf);
  const headId = headInfo?.head || avOf(o.kopf, 'kopf') || id;
  const item = AVATARS.find((a) => a.id === headId) || AVATARS.find((a) => a.id === id);
  if (!item) return '';
  const head = item.art().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const base = BODIES[item.id] || {};
  const pick = (part, slot) => { const av = avOf(part, slot); return (av && BODIES[av]) || partArt(part) || (BODIES[id] || {}); };
  const br = pick(o.brust, 'brust'); const be = pick(o.beine, 'beine');
  const brAv = avOf(o.brust, 'brust');
  const b = { fur: base.fur, hand: base.hand,
    top: br.top, sleeve: br.sleeve, chest: br.chest, back: (br.back || '') + (be.back || ''), armL: br.armL, armR: br.armR,
    pants: be.ride ? base.pants : be.pants, shoes: be.ride ? base.shoes : be.shoes, legL: be.ride ? base.legL : be.legL, legR: be.ride ? base.legR : be.legR, feet: be.ride ? (be.ride === 'stelzen' ? base.feet : base.feet) : be.feet,
    front: o.ding ? '' : (brAv ? (BODIES[brAv] || {}).front : br.front) || '' };
  if (!b.top) Object.assign(b, { top: base.top, sleeve: base.sleeve, chest: base.chest });
  if (!b.pants) Object.assign(b, { pants: base.pants, shoes: base.shoes });
  if (o.ding) b.armR = 'hold'; if (o.ding && dingOff(o.ding)) b.armL = 'hold'; // v2.18 Zweihand
  const legExtra = be.legExtra || ''; const beFront = be.front && !avOf(o.beine, 'beine') ? be.front : '';
  const ride = be.ride ? RIDE_ART[be.ride] || '' : '';
  const set = /\b(still|thumb-fig)\b/.test(className) ? null : setOf(o); const fx = set ? SET_FX[set].fx : ''; // Kacheln ohne Effekt; v2.7: Hintergrund-Effekt nur mit vollständigem Set
  const zoom = (/\bthumb-fig slot-(kopf|brust|beine|ding)\b/.exec(className) || [])[1]; // v0.93: Kachel zeigt nur das Teil (Ausschnitt)
  const vb = zoom ? THUMB_VB[zoom] : '0 0 120 200';
  const pl = outfit && outfit.plus && !zoom && o.ding ? Number(outfit.plus[o.ding]) || 0 : 0; // v2.3.2 (Alp): nur die Waffe leuchtet, Set-Effekte bleiben sichtbar
  const svg = `<svg class="shop-avatar-art" viewBox="${vb}" role="img" aria-hidden="true" focusable="false"><defs><linearGradient id="gold-glow" x2="0" y2="1"><stop stop-color="#FFE98A"/><stop offset="1" stop-color="#D99519"/></linearGradient></defs>${fxBack(fx, set)}<g class="sa-rider${b.feet === 'duese' ? ' hover' : ''}${b.feet === 'moon' ? ' moonhop' : ''}${be.ride ? ' on-' + be.ride : ''}" ${ride ? `transform="translate(0 ${RIDE_OFF[be.ride] - (RIDE_SC[be.ride] - 1) * 6})"` : b.feet === 'duese' ? 'transform="translate(0 -9)"' : ''}>${o.ding && dingBehind(o.ding) ? `<g class="sa-ding w-${String(o.ding || '').replace(/^ding:/, '')}${['legendaer', 'mythisch'].includes(itemInfo(o.ding)?.rarity) ? ' leg' : ''}${itemInfo(o.ding)?.rarity === 'mythisch' ? ' myth' : ''}">${['legendaer', 'mythisch'].includes(itemInfo(o.ding)?.rarity) ? '<g class="leg-aura"><path class="leg-star s1" d="M120 56l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFF3B0"/><path class="leg-star s2" d="M86 70l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#FFF3B0"/><path class="leg-star s3" d="M124 118l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#FFF3B0"/></g>' : ''}<g class="${pl ? `plus-glow pl-${pl}` : ''}" transform="translate(90 128) scale(1.3) translate(-90 -128)">${pl ? (() => { const w = weaponAura(pl, dingArt(o.ding), o.ding, dingOff(o.ding) ? '~zh' : ''); return `<defs>${w.defs}</defs>${w.back}<g class="wfxin" transform="translate(90 128) scale(.77) translate(-90 -128)">${weaponFx(pl)}</g>`; })() : ''}${dingArt(o.ding)}${pl ? weaponAura(pl, dingArt(o.ding), o.ding, dingOff(o.ding) ? '~zh' : '').front : ''}</g></g>${dingOff(o.ding) ? `<g transform="translate(120 0) scale(-1 1)"><g class="sa-ding sa-off w-${String(o.ding || '').replace(/^ding:/, '')}${['legendaer', 'mythisch'].includes(itemInfo(o.ding)?.rarity) ? ' leg' : ''}${itemInfo(o.ding)?.rarity === 'mythisch' ? ' myth' : ''}"><g class="${pl ? `plus-glow pl-${pl}` : ''}" transform="translate(90 128) scale(1.3) translate(-90 -128)">${pl ? (() => { const w = weaponAura(pl, dingOff(o.ding), o.ding, '~off'); return `<defs>${w.defs}</defs>${w.back}`; })() : ''}${dingOff(o.ding)}</g></g></g>` : ''}` : ''}<g class="sa-body" stroke-linejoin="round" stroke-linecap="round">${figureBody(b)}${legExtra}${beFront}</g><g class="sa-head${headInfo?.tint ? ` tint-${headInfo.tint}` : ''}" transform="translate(12 0) scale(.8)">${head}</g>${partArt(o.kopf)?.helm ? `<g class="sa-helm">${partArt(o.kopf).helm}</g>` : ''}${o.ding ? `<g class="sa-ding w-${String(o.ding || '').replace(/^ding:/, '')}${['legendaer', 'mythisch'].includes(itemInfo(o.ding)?.rarity) ? ' leg' : ''}${itemInfo(o.ding)?.rarity === 'mythisch' ? ' myth' : ''}">${['legendaer', 'mythisch'].includes(itemInfo(o.ding)?.rarity) ? '<g class="leg-aura"><path class="leg-star s1" d="M120 56l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFF3B0"/><path class="leg-star s2" d="M86 70l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#FFF3B0"/><path class="leg-star s3" d="M124 118l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#FFF3B0"/></g>' : ''}<g class="${pl ? `plus-glow pl-${pl}` : ''}" transform="translate(90 128) scale(1.3) translate(-90 -128)">${pl ? (() => { const w = waF(pl, dingFront(o.ding), o.ding, dingOffFront(o.ding) ? '~zh' : ''); return `<defs>${w.defs}</defs>${w.back}<g class="wfxin" transform="translate(90 128) scale(.77) translate(-90 -128)">${wfF(pl, o.ding)}</g>`; })() : ''}${dingFront(o.ding)}${pl ? waF(pl, dingFront(o.ding), o.ding, dingOffFront(o.ding) ? '~zh' : '').front : ''}</g></g>${dingOffFront(o.ding) ? `<g transform="translate(120 0) scale(-1 1)"><g class="sa-ding sa-off w-${String(o.ding || '').replace(/^ding:/, '')}${['legendaer', 'mythisch'].includes(itemInfo(o.ding)?.rarity) ? ' leg' : ''}${itemInfo(o.ding)?.rarity === 'mythisch' ? ' myth' : ''}"><g class="${pl ? `plus-glow pl-${pl}` : ''}" transform="translate(90 128) scale(1.3) translate(-90 -128)">${pl ? (() => { const w = waF(pl, dingOffFront(o.ding), o.ding, '~off'); return `<defs>${w.defs}</defs>${w.back}`; })() : ''}${dingOffFront(o.ding)}</g></g></g>` : ''}` : ''}</g>${ride ? `<g transform="translate(0 ${RIDE_OFF[be.ride]}) translate(60 200) scale(${RIDE_SC[be.ride]}) translate(-60 -200)">${ride}</g>` : ''}${fxFront(fx, set)}</svg>`;
  return `<span class="shop-avatar-full ${className} ${fx ? `setfx fx-${fx}` : ''}" data-avatar="${item.id}" data-tier="${item.tier}" data-motion="${item.motion}" aria-label="${item.name}">${svg}</span>`;
}
