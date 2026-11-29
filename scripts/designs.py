# v2.1.4: erzeugt die Spielfeld-Bilder in img/designs/ (python3 scripts/designs.py img/designs)
import random, math, sys
OUT = sys.argv[1]
W, H = 1600, 900
HEAD = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
VIG = '<radialGradient id="vig" cx=".5" cy=".5" r=".72"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'
def f(x): return f'{x:.0f}' if abs(x - round(x)) < .05 else f'{x:.1f}'
def blob(cx, cy, r, n=9, jit=.35, rnd=random):
    pts = []; n = 30
    ph = [rnd.uniform(0, 6.3) for _ in range(5)]; am = [rnd.uniform(.12, .24), rnd.uniform(.1, .2), rnd.uniform(.07, .14), rnd.uniform(.04, .09), rnd.uniform(.02, .05)]
    sq = rnd.uniform(.7, 1.0); rot = rnd.uniform(0, 3.14)
    for i in range(n):
        a = 2 * math.pi * i / n
        rr = r * (1 + sum(am[k] * math.sin((k + 1) * a + ph[k]) for k in range(5)))
        x, y = rr * math.cos(a), rr * sq * math.sin(a)
        pts.append((cx + x * math.cos(rot) - y * math.sin(rot), cy + x * math.sin(rot) + y * math.cos(rot)))
    d = f'M{f(pts[0][0])} {f(pts[0][1])}'
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f'C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}'
    return d + 'Z'

# ---------- 1) Abendweide ----------
def weide():
    R = random.Random(7)
    s = [HEAD, '<defs>',
         '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161237"/><stop offset=".32" stop-color="#3A2458"/><stop offset=".5" stop-color="#8A3D63"/><stop offset=".6" stop-color="#D9704F"/><stop offset=".68" stop-color="#F2A65A"/></linearGradient>',
         '<radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE8A8" stop-opacity=".95"/><stop offset=".25" stop-color="#FFC66E" stop-opacity=".6"/><stop offset="1" stop-color="#FF8F5A" stop-opacity="0"/></radialGradient>',
         '<linearGradient id="near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F3A2C"/><stop offset="1" stop-color="#0E1C15"/></linearGradient>',
         '<g id="cow"><ellipse cx="0" cy="0" rx="44" ry="21"/><rect x="-36" y="10" width="8" height="30" rx="3"/><rect x="-20" y="12" width="8" height="28" rx="3"/><rect x="16" y="12" width="8" height="28" rx="3"/><rect x="30" y="10" width="8" height="30" rx="3"/><path d="M38-10 Q62-22 70-6 Q76 8 64 14 Q50 16 40 6Z"/><path d="M58-18 l-4-12 M68-16 l6-11" stroke-width="4" stroke-linecap="round"/><path d="M-44-4 q-14 10-10 30" fill="none" stroke-width="4" stroke-linecap="round"/></g>',
         VIG, '</defs>',
         f'<rect width="{W}" height="{H}" fill="url(#sky)"/>']
    for _ in range(90):
        x, y = R.uniform(0, W), R.uniform(0, 330); r = R.choice([1, 1, 1.4, 2])
        s.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="{r}" fill="#fff" opacity="{R.uniform(.25, .8):.2f}"/>')
    s.append('<circle cx="1180" cy="500" r="260" fill="url(#sun)"/><circle cx="1180" cy="500" r="62" fill="#FFD98C"/>')
    s.append('<path d="M0 500C180 455 360 485 560 468S930 430 1130 462 1460 488 1600 460V900H0Z" fill="#5E3765"/>')
    # Windmühle
    s.append('<g transform="translate(1390 452)" fill="#3B2847"><path d="M-14 0 L-8-80 H8 L14 0Z"/><g transform="translate(0 -84) rotate(18)" stroke="#3B2847" stroke-width="7" stroke-linecap="round"><path d="M0 0V-66M0 0H62M0 0V66M0 0H-62"/></g><circle cx="0" cy="-84" r="7"/></g>')
    s.append('<path d="M0 575C210 528 430 548 650 536S1010 506 1250 538 1500 560 1600 545V900H0Z" fill="#2E4148"/>')
    # Scheune + Silo
    s.append('<g transform="translate(250 548)"><rect x="96" y="-118" width="34" height="118" rx="16" fill="#4A2632"/><path d="M96-110 Q113-136 130-110Z" fill="#3A1D27"/><path d="M0 0V-70L50-108 100-70V0Z" fill="#7C2B35"/><path d="M-6-68 50-112 106-68" fill="none" stroke="#3A1B22" stroke-width="8" stroke-linejoin="round"/><rect x="32" y="-46" width="36" height="46" fill="#5A1E27"/><path d="M32-46 68 0M68-46 32 0" stroke="#E8BFA0" stroke-width="3" opacity=".55"/><rect x="42" y="-84" width="16" height="14" fill="#FFCF7A" opacity=".75"/></g>')
    s.append('<path d="M0 665C260 620 520 640 800 628S1290 600 1600 640V900H0Z" fill="url(#near)"/>')
    for x, y, sc, flip in [(560, 652, .85, 1), (930, 626, .7, -1), (1250, 640, .8, 1)]:
        s.append(f'<use href="#cow" transform="translate({x} {y}) scale({sc * flip} {sc})" fill="#0D1712" stroke="#0D1712"/>')
    # Zaun
    fence = []
    for i in range(-1, 18):
        x = i * 100 + 30; y = 760 + 14 * math.sin(i * .7)
        fence.append(f'<rect x="{f(x)}" y="{f(y - 70)}" width="12" height="96" rx="3"/>')
    s.append('<g fill="#120D0B" opacity=".85">' + ''.join(fence) + '</g>')
    rails = ''.join(f'<path d="M-40 {f(735 + dy)} ' + ' '.join(f'L{i * 100 + 36} {f(735 + dy + 14 * math.sin(i * .7))}' for i in range(0, 18)) + f'" fill="none" stroke="#120D0B" stroke-width="7" opacity=".85"/>' for dy in (0, 32))
    s.append(rails)
    tufts = ''.join(f'<path d="M{f(x)} {f(y)}q{R.uniform(-4, 4):.0f}-{R.uniform(14, 30):.0f} {R.uniform(-10, 10):.0f}-{R.uniform(24, 40):.0f}M{f(x + 6)} {f(y)}q{R.uniform(0, 6):.0f}-{R.uniform(10, 24):.0f} {R.uniform(6, 14):.0f}-{R.uniform(18, 30):.0f}" />' for x, y in [(R.uniform(0, W), R.uniform(800, 900)) for _ in range(70)])
    s.append(f'<g fill="none" stroke="#0B140F" stroke-width="3" stroke-linecap="round">{tufts}</g>')
    for _ in range(26):
        x, y = R.uniform(0, W), R.uniform(560, 880)
        s.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="{R.uniform(1.6, 3):.1f}" fill="#FFE27A" opacity="{R.uniform(.4, .9):.2f}"/>')
    s.append(f'<rect width="{W}" height="{H}" fill="#0A0818" opacity=".3"/><rect width="{W}" height="{H}" fill="url(#vig)"/></svg>')
    return ''.join(s)

# ---------- 2) Heuboden (von oben) ----------
def heuboden():
    R = random.Random(11)
    shades = ['#6E4526', '#76492A', '#684123', '#7C4E2C', '#71472A']
    s = [HEAD, '<defs><radialGradient id="glow" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#FFC870" stop-opacity=".22"/><stop offset="1" stop-color="#FFC870" stop-opacity="0"/></radialGradient>', VIG, '</defs>']
    ph = 75
    for r in range(H // ph + 1):
        y = r * ph
        s.append(f'<rect y="{y}" width="{W}" height="{ph}" fill="{shades[r % len(shades)]}"/>')
        for _ in range(7):
            yy = y + R.uniform(8, ph - 8); amp = R.uniform(2, 6)
            s.append(f'<path d="M0 {f(yy)} C400 {f(yy - amp)} 800 {f(yy + amp)} 1200 {f(yy - amp / 2)} S1600 {f(yy + amp)} 1600 {f(yy)}" fill="none" stroke="#3A2210" stroke-width="{R.uniform(1, 2.2):.1f}" opacity="{R.uniform(.15, .32):.2f}"/>')
        if R.random() < .7:
            kx, ky = R.uniform(80, W - 80), y + R.uniform(20, ph - 20)
            s.append(f'<ellipse cx="{f(kx)}" cy="{f(ky)}" rx="{R.uniform(10, 18):.0f}" ry="{R.uniform(5, 8):.0f}" fill="none" stroke="#3A2210" stroke-width="2" opacity=".35"/>')
        off = R.uniform(0, 400)
        for k in range(5):
            x = off + k * R.uniform(330, 420)
            if x > W: break
            s.append(f'<rect x="{f(x)}" y="{y}" width="3" height="{ph}" fill="#2E1A0C" opacity=".55"/>')
            for dy in (14, ph - 14):
                s.append(f'<circle cx="{f(x - 9)}" cy="{y + dy}" r="3" fill="#2A1A10"/><circle cx="{f(x + 12)}" cy="{y + dy}" r="3" fill="#2A1A10"/>')
        s.append(f'<rect y="{y}" width="{W}" height="3" fill="#2E1A0C" opacity=".75"/>')
    def hay(cx, cy, n, spread):
        out = []
        for _ in range(n):
            x, y = cx + R.gauss(0, spread), cy + R.gauss(0, spread * .7)
            a = R.uniform(0, math.pi); L = R.uniform(30, 90)
            x2, y2 = x + L * math.cos(a), y + L * math.sin(a)
            mx, my = (x + x2) / 2 + R.uniform(-8, 8), (y + y2) / 2 + R.uniform(-8, 8)
            out.append(f'<path d="M{f(x)} {f(y)}Q{f(mx)} {f(my)} {f(x2)} {f(y2)}" stroke="{R.choice(["#E8C766", "#D6AE48", "#F2D98A", "#C49A3A"])}" stroke-width="{R.uniform(1.5, 3.2):.1f}"/>')
        return '<g fill="none" stroke-linecap="round" opacity=".85">' + ''.join(out) + '</g>'
    s.append(hay(110, 120, 260, 95)); s.append(hay(1500, 800, 260, 100)); s.append(hay(1520, 90, 120, 60)); s.append(hay(90, 830, 110, 55))
    s.append(hay(800, 450, 40, 420))
    s.append('<g transform="translate(1340 300) rotate(-24)" fill="none" stroke-linecap="round"><path d="M-46 30 C-60-40 60-40 46 30" stroke="#5B6168" stroke-width="20"/><path d="M-46 30 C-60-40 60-40 46 30" stroke="#8A9199" stroke-width="10"/><g fill="#3A3F45"><circle cx="-48" cy="6" r="3.5"/><circle cx="-40" cy="-18" r="3.5"/><circle cx="48" cy="6" r="3.5"/><circle cx="40" cy="-18" r="3.5"/></g></g>')
    s.append('<g transform="translate(250 640)" fill="none" stroke-linecap="round">' + ''.join(f'<circle r="{r}" stroke="#B8915A" stroke-width="11"/><circle r="{r}" stroke="#8C6A3A" stroke-width="11" stroke-dasharray="6 10" opacity=".6"/>' for r in (18, 36, 54, 72)) + '<path d="M72 0 C120 30 160-10 230 40" stroke="#B8915A" stroke-width="11"/></g>')
    s.append(f'<rect width="{W}" height="{H}" fill="url(#glow)"/><rect width="{W}" height="{H}" fill="#1A0E06" opacity=".38"/><rect width="{W}" height="{H}" fill="url(#vig)"/></svg>')
    return ''.join(s)

# ---------- 3) Kuhfell ----------
def kuhfell():
    R = random.Random(5)
    s = [HEAD, '<defs>', VIG, '</defs>', f'<rect width="{W}" height="{H}" fill="#D8CDB9"/>', '<radialGradient id="warm" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#F3E7CF" stop-opacity=".5"/><stop offset="1" stop-color="#B9A88C" stop-opacity=".4"/></radialGradient>', f'<rect width="{W}" height="{H}" fill="url(#warm)"/>']
    spots = [(120, 120, 150), (600, 40, 95), (1010, 210, 170), (1460, 110, 120), (300, 500, 115), (760, 560, 80), (1250, 600, 185), (80, 820, 125), (640, 860, 120), (1580, 840, 120), (1590, 420, 70), (470, 270, 45)]
    for x, y, r in spots:
        s.append(f'<path d="{blob(x, y, r, n=R.randint(8, 11), jit=.3, rnd=R)}" fill="#2B231F"/>')
    for x, y, r in [(R.uniform(0, W), R.uniform(0, H), R.uniform(10, 26)) for _ in range(9)]:
        s.append(f'<path d="{blob(x, y, r, n=7, jit=.3, rnd=R)}" fill="#2B231F"/>')
    hairs = []
    for _ in range(1400):
        x, y = R.uniform(0, W), R.uniform(0, H); a = R.uniform(.5, 1.1); L = R.uniform(6, 14)
        hairs.append(f'M{f(x)} {f(y)}l{f(L * math.cos(a))} {f(L * math.sin(a))}')
    s.append(f'<path d="{"".join(hairs)}" stroke="#000" stroke-width="1.2" opacity=".07" fill="none"/>')
    s.append(f'<rect width="{W}" height="{H}" fill="#140F0C" opacity=".52"/><rect width="{W}" height="{H}" fill="url(#vig)"/></svg>')
    return ''.join(s)

# ---------- 4) Tierbörse ----------
def boerse():
    R = random.Random(3)
    s = [HEAD, '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B1B2B"/><stop offset="1" stop-color="#0F2A33"/></linearGradient>', VIG, '</defs>',
         f'<rect width="{W}" height="{H}" fill="url(#bg)"/>']
    grid = ''.join(f'M{x} 0V{H}' for x in range(0, W + 1, 80)) + ''.join(f'M0 {y}H{W}' for y in range(0, H + 1, 80))
    s.append(f'<path d="{grid}" stroke="#2A4D66" stroke-width="1" opacity=".45"/>')
    # Kerzen
    n = 44; step = W / n; price = 520; closes = []
    for i in range(n):
        o = price; c = o + R.gauss(4, 34); hi = max(o, c) + R.uniform(6, 30); lo = min(o, c) - R.uniform(6, 30); price = c
        x = i * step + step / 2; up = c < o  # y: kleiner = höher
        col = '#2FBF71' if up else '#E5484D'
        s.append(f'<path d="M{f(x)} {f(hi)}V{f(lo)}" stroke="{col}" stroke-width="2.5" opacity=".55"/>' if False else '')
        s.append(f'<path d="M{f(x)} {f(lo)}V{f(hi)}" stroke="{col}" stroke-width="2.5" opacity=".5"/>')
        s.append(f'<rect x="{f(x - step * .3)}" y="{f(min(o, c))}" width="{f(step * .6)}" height="{f(max(4, abs(c - o)))}" fill="{col}" opacity=".42" rx="2"/>')
        closes.append((x, c))
    ma = []
    for i in range(len(closes)):
        w = closes[max(0, i - 5):i + 1]; ma.append((closes[i][0], sum(c for _, c in w) / len(w)))
    s.append('<path d="M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in ma) + '" fill="none" stroke="#F5C542" stroke-width="4" opacity=".55" stroke-linejoin="round"/>')
    # zweite, leise Linie (Index)
    y = 300; pts = []
    for i in range(0, W + 41, 40):
        y += R.gauss(-1.5, 16); pts.append(f'{i} {f(y)}')
    s.append('<path d="M' + ' L'.join(pts) + f'" fill="none" stroke="#5BC0EB" stroke-width="2.5" opacity=".35"/>')
    s.append('<path d="M' + ' L'.join(pts) + f' L{W} {H} L0 {H}Z" fill="#5BC0EB" opacity=".05"/>')
    tick = [('HAHN', 10, 1), ('GANS', 40, -1), ('KATZE', 90, 1), ('HUND', 160, 1), ('SCHAF', 250, -1), ('ZIEGE', 350, 1), ('ESEL', 500, -1), ('SCHWEIN', 650, 1), ('KUH', 800, 1), ('PFERD', 1000, -1)]
    def band(y, shift):
        t = ''
        x = -shift
        while x < W:
            for nm, v, d in tick:
                pct = R.uniform(1, 18)
                t += f'<tspan x="{f(x)}" fill="#B7C7D6">{nm}</tspan><tspan fill="{"#2FBF71" if d > 0 else "#E5484D"}"> {"▲" if d > 0 else "▼"} {v} ({"+" if d > 0 else "−"}{pct:.1f}%)</tspan>'
                x += 60 + len(nm) * 13 + 140
        return f'<rect y="{y - 26}" width="{W}" height="38" fill="#061019" opacity=".75"/><text y="{y}" font-family="Menlo, Consolas, monospace" font-size="20" font-weight="700" opacity=".6">{t}</text>'
    s.append(band(30, 0)); s.append(band(H - 10, 120))
    s.append('<text x="800" y="500" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="150" font-weight="900" fill="#fff" opacity=".035" letter-spacing="10">TIERBÖRSE</text>')
    s.append(f'<rect width="{W}" height="{H}" fill="#03080D" opacity=".25"/><rect width="{W}" height="{H}" fill="url(#vig)"/></svg>')
    return ''.join(s)

for name, fn in [('weide', weide), ('heuboden', heuboden), ('kuhfell', kuhfell), ('boerse', boerse)]:
    open(f'{OUT}/{name}.svg', 'w').write(fn())
