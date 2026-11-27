// Artwork for the "About SCREEN Academy" hero slide. Pure SVG, drawn in code (no images).
// Colours come from CSS variables so the art follows the site palette.

const DEFS = `<defs>
<radialGradient id="aSun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff6a5c"/><stop offset=".55" stop-color="#d92828"/><stop offset="1" stop-color="#7a1418"/></radialGradient>
<radialGradient id="aGlow" cx="72%" cy="40%" r="60%"><stop offset="0" style="stop-color:var(--art-glow,#8a2a2e)" stop-opacity=".95"/><stop offset="1" style="stop-color:var(--art-bg,#4a1419)" stop-opacity="0"/></radialGradient>
<linearGradient id="aScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6ea"/><stop offset="1" stop-color="#f3d9c2"/></linearGradient>
<linearGradient id="aBeam" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff3e6" stop-opacity=".0"/><stop offset=".6" stop-color="#fff3e6" stop-opacity=".16"/><stop offset="1" stop-color="#fff3e6" stop-opacity=".05"/></linearGradient>
<linearGradient id="aCurtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1418"/><stop offset=".25" stop-color="#b3262a"/><stop offset=".5" stop-color="#6e1216"/><stop offset=".75" stop-color="#b3262a"/><stop offset="1" stop-color="#7a1418"/></linearGradient>
<pattern id="aFolds" width="44" height="10" patternUnits="userSpaceOnUse"><rect width="44" height="10" fill="url(#aCurtain)"/></pattern>
<pattern id="aPerf" width="46" height="34" patternUnits="userSpaceOnUse"><rect x="8" y="8" width="26" height="18" rx="4" fill="#faf8f4" fill-opacity=".16"/></pattern>
<pattern id="aDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.2" fill="#fff3e6" fill-opacity=".10"/></pattern>
</defs>`;
const BG = `<rect width="1600" height="900" style="fill:var(--art-bg,#4a1419)"/><rect width="1600" height="900" fill="url(#aGlow)"/>`;
const wrap = (inner) => `<svg class="art-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${DEFS}${BG}${inner}</svg><div class="art-grain" aria-hidden="true"></div>`;
const inners = {};
const keep = (name, inner) => { inners[name] = inner; return wrap(inner); };

// 0 · Projector beam (current)
const beam = keep('beam', `<g class="art-beam"><polygon points="1210,330 -40,40 -40,860" fill="url(#aBeam)"/></g>
<g fill="none" stroke="#f2c9bd" stroke-opacity=".22"><circle cx="1210" cy="330" r="150"/><circle cx="1210" cy="330" r="230"/><circle cx="1210" cy="330" r="320" stroke-dasharray="2 12"/></g>
<circle class="art-sun" cx="1210" cy="330" r="96" fill="url(#aSun)"/>
<g transform="rotate(-12 800 820)"><rect x="-100" y="760" width="1900" height="78" style="fill:var(--art-strip,#36100f)"/><rect x="-100" y="760" width="1900" height="78" fill="url(#aPerf)"/></g>`);

// 1 · The single-screen theatre
let bulbs = '';
for (let i = 0; i <= 26; i++) { const t = Math.PI * (i / 26); const x = 1225 - Math.cos(t) * 345, y = 330 - Math.sin(t) * 230; bulbs += `<circle class="art-bulb" style="animation-delay:${(i % 3) * .4}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#ffd9a8"/>`; }
let heads = '';
for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const x = 880 + i * 62 + (r % 2) * 31, y = 790 + r * 46; heads += `<circle cx="${x}" cy="${y}" r="17"/><rect x="${x - 30}" y="${y + 12}" width="60" height="40" rx="22"/>`; }
const theatre = keep('theatre', `
<polygon points="760,900 1040,330 1410,330" fill="url(#aBeam)" opacity=".9"/>
<path d="M880 760 V330 A345 230 0 0 1 1570 330 V760 Z" fill="#2a0b0e" opacity=".55"/>
<rect x="1000" y="330" width="450" height="250" rx="4" fill="url(#aScreen)"/>
<rect x="1000" y="330" width="450" height="250" rx="4" fill="#fff" opacity=".18" class="art-flicker"/>
<path d="M880 330 C 930 420 950 560 905 760 L 880 760 Z" fill="url(#aFolds)"/>
<path d="M880 330 C 990 360 1010 470 990 600 C 975 680 960 720 950 760 L 880 760 Z" fill="url(#aFolds)" opacity=".92"/>
<path d="M1570 330 C 1520 420 1500 560 1545 760 L 1570 760 Z" fill="url(#aFolds)"/>
<path d="M1570 330 C 1460 360 1440 470 1460 600 C 1475 680 1490 720 1500 760 L 1570 760 Z" fill="url(#aFolds)" opacity=".92"/>
<path d="M880 330 A345 230 0 0 1 1570 330 L1570 300 A375 255 0 0 0 850 300 Z" fill="#7a1418"/>
<path d="M880 330 Q 935 372 990 330 Q 1045 372 1100 330 Q 1155 372 1210 330 Q 1265 372 1320 330 Q 1375 372 1430 330 Q 1485 372 1540 330 L1570 330 L1570 318 L880 318 Z" fill="#9c1e22"/>
${bulbs}
<g style="fill:var(--art-strip,#36100f)">${heads}</g>
<text x="1225" y="64" text-anchor="middle" font-family="Georgia,serif" font-size="30" letter-spacing="10" fill="#ffd9a8" opacity=".9">★ NOW SHOWING ★</text>`);

// 2 · Hand-painted poster: sunburst, reel and clapperboard
let rays = '';
for (let i = 0; i < 36; i++) { const a1 = (i * 10) * Math.PI / 180, a2 = (i * 10 + 5) * Math.PI / 180, cx = 1200, cy = 430, R = 1400; rays += `<polygon points="${cx},${cy} ${(cx + Math.cos(a1) * R).toFixed(0)},${(cy + Math.sin(a1) * R).toFixed(0)} ${(cx + Math.cos(a2) * R).toFixed(0)},${(cy + Math.sin(a2) * R).toFixed(0)}"/>`; }
let reelHoles = '';
for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; reelHoles += `<circle cx="${(1200 + Math.cos(a) * 92).toFixed(1)}" cy="${(430 + Math.sin(a) * 92).toFixed(1)}" r="38" style="fill:var(--art-bg,#4a1419)"/>`; }
const poster = keep('poster', `
<g fill="#fff3e6" opacity=".07" class="art-rays">${rays}</g>
<rect width="1600" height="900" fill="url(#aDots)"/>
<circle cx="1200" cy="430" r="250" fill="url(#aSun)" opacity=".95"/>
<g class="art-reel"><circle cx="1200" cy="430" r="190" fill="#f6e6d4"/><circle cx="1200" cy="430" r="190" fill="none" stroke="#7a1418" stroke-width="10"/>${reelHoles}<circle cx="1200" cy="430" r="26" fill="#7a1418"/><circle cx="1200" cy="430" r="9" fill="#f6e6d4"/></g>
<path d="M1390 430 C 1460 470 1500 560 1600 600" fill="none" stroke="#f6e6d4" stroke-width="26" opacity=".85"/>
<g transform="translate(1310 640) rotate(-14)">
 <rect x="0" y="40" width="250" height="150" rx="8" fill="#211014"/>
 <g transform="rotate(-18 0 40)"><rect x="0" y="0" width="250" height="40" rx="6" fill="#f6e6d4"/><path d="M20 0 L52 40 H84 L52 0 Z M84 0 L116 40 H148 L116 0 Z M148 0 L180 40 H212 L180 0 Z M212 0 L244 40 H250 V30 L226 0 Z" fill="#211014"/></g>
 <rect x="0" y="40" width="250" height="32" fill="#f6e6d4"/><path d="M20 40 L52 72 H84 L52 40 Z M84 40 L116 72 H148 L116 40 Z M148 40 L180 72 H212 L180 40 Z M212 40 L244 72 H250 V62 L226 40 Z" fill="#211014"/>
 <g font-family="Georgia,serif" fill="#f6e6d4" font-size="17" letter-spacing="2"><text x="18" y="108">SCENE</text><text x="132" y="108">TAKE</text><text x="18" y="160" font-size="30">01</text><text x="132" y="160" font-size="30">01</text></g>
</g>
<g fill="#ffd9a8"><path d="M930 160 l8 22 22 8 -22 8 -8 22 -8 -22 -22 -8 22 -8z"/><path d="M1480 130 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" opacity=".8"/><path d="M1000 720 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z" opacity=".7"/></g>`);

// 3 · The contact sheet: frames, edge codes, a circled shot, a lens
let frames = '';
const shades = ['#7a1418', '#b3262a', '#5a1a20', '#d9734f', '#8a2a2e', '#3f1216', '#c0583a', '#6e1f26', '#a8452f'];
let n = 0;
for (let r = 0; r < 3; r++) {
  const y = 120 + r * 230;
  frames += `<rect x="860" y="${y - 26}" width="700" height="210" fill="#140708" opacity=".75"/>`;
  for (let k = 0; k < 15; k++) frames += `<rect x="${872 + k * 46}" y="${y - 18}" width="22" height="12" rx="3" fill="#faf8f4" opacity=".22"/><rect x="${872 + k * 46}" y="${y + 166}" width="22" height="12" rx="3" fill="#faf8f4" opacity=".22"/>`;
  for (let c = 0; c < 3; c++) {
    const x = 880 + c * 225, s = shades[n % shades.length];
    frames += `<g><rect x="${x}" y="${y}" width="205" height="152" rx="3" fill="${s}"/>`;
    if (n % 3 === 0) frames += `<circle cx="${x + 140}" cy="${y + 58}" r="30" fill="#ffb08a" opacity=".85"/><rect x="${x}" y="${y + 100}" width="205" height="52" fill="#2a0b0e" opacity=".55"/>`;
    if (n % 3 === 1) frames += `<path d="M${x + 30} ${y + 152} q 30 -80 60 0 z M${x + 110} ${y + 152} q 26 -62 52 0 z" fill="#2a0b0e" opacity=".6"/><circle cx="${x + 60}" cy="${y + 62}" r="16" fill="#2a0b0e" opacity=".6"/><circle cx="${x + 136}" cy="${y + 80}" r="13" fill="#2a0b0e" opacity=".6"/>`;
    if (n % 3 === 2) frames += `<rect x="${x + 20}" y="${y + 20}" width="165" height="112" fill="none" stroke="#fff3e6" stroke-opacity=".35" stroke-width="2"/><line x1="${x}" y1="${y + 95}" x2="${x + 205}" y2="${y + 95}" stroke="#fff3e6" stroke-opacity=".25"/>`;
    frames += `<text x="${x + 6}" y="${y + 146}" font-family="Courier New,monospace" font-size="12" fill="#faf8f4" opacity=".55">${String(n + 12).padStart(2, '0')}A</text></g>`;
    n++;
  }
  frames += `<text x="${862 + 6}" y="${y - 30}" font-family="Courier New,monospace" font-size="13" letter-spacing="3" fill="#faf8f4" opacity=".4">SCREEN ACADEMY ▸ 35MM ▸ ROLL ${r + 1}</text>`;
}
let blades = '';
for (let i = 0; i < 8; i++) blades += `<path d="M1470 760 L ${(1470 + Math.cos(i * Math.PI / 4) * 95).toFixed(0)} ${(760 + Math.sin(i * Math.PI / 4) * 95).toFixed(0)} L ${(1470 + Math.cos(i * Math.PI / 4 + .55) * 95).toFixed(0)} ${(760 + Math.sin(i * Math.PI / 4 + .55) * 95).toFixed(0)} Z" fill="${i % 2 ? '#2a0b0e' : '#3f1216'}" stroke="#faf8f4" stroke-opacity=".18"/>`;
const contact = keep('contact', `<g transform="rotate(-4 1200 450)">${frames}
<ellipse class="art-mark" cx="1207" cy="425" rx="128" ry="98" fill="none" stroke="#ff4b3e" stroke-width="7" stroke-linecap="round" stroke-dasharray="760" stroke-dashoffset="0" transform="rotate(-6 1207 425)"/>
<path d="M1320 345 l26 -30 m-12 30 l26 -30" stroke="#ff4b3e" stroke-width="6" stroke-linecap="round"/>
<text x="1345" y="300" font-family="Georgia,serif" font-style="italic" font-size="34" fill="#ff4b3e">the shot</text></g>
<g class="art-lens"><circle cx="1470" cy="760" r="118" fill="#140708" stroke="#faf8f4" stroke-opacity=".25" stroke-width="3"/>${blades}<circle cx="1470" cy="760" r="34" fill="url(#aSun)"/><circle cx="1470" cy="760" r="118" fill="none" stroke="#faf8f4" stroke-opacity=".12" stroke-width="14" stroke-dasharray="3 9"/></g>`);

// All artworks layered in one SVG (shared defs), crossfading in turn.
const ORDER = ['theatre', 'poster', 'contact', 'beam'];
const cycle = `<svg class="art-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${DEFS}${BG}${ORDER.map((k, i) => `<g class="art-layer art-layer-${i}">${inners[k]}</g>`).join('')}</svg><div class="art-grain" aria-hidden="true"></div>`;
export const ART = { beam, theatre, poster, contact, cycle };
