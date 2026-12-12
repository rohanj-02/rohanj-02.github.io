# N2 · Summit (raises round 8 M2). Usage: python3 n2.py out.html
import sys, math
from common import *

WAY = [  # (year, label, sub) from src/data/site.ts
    (2019.6, "IIIT Delhi", "B.Tech starts"),
    (2020.5, "Memboro", "Founding engineer"),
    (2022.5, "Goldman Sachs", "Summer analyst"),
    (2023.55, "Goldman Sachs", "Software engineer"),
    (2024.4, "LREC-COLING", "EROS published"),
    (2026.05, "Promoted", "Software Engineer II"),
    (2026.65, "UIUC", "MCS and RailTEC"),
    (2027.5, "Summer 2027", "Internship: open"),
]

def profile():
    W, H, x0, x1 = 1200, 300, 40, 1160
    X = lambda y: x0 + (y - 2019) / (2028 - 2019) * (x1 - x0)
    STEP = 30
    def elev(y):  # height = number of milestones reached; each one is a step up one contour
        n = sum(1 / (1 + math.exp(-(y - wy) * 14)) for wy, _, _ in WAY)
        return 262 - STEP * n
    pts = [(X(2019 + i / 100), elev(2019 + i / 100)) for i in range(0, 901)]
    solid = [p for p in pts if p[0] <= X(2026.9)]
    dash = [p for p in pts if p[0] >= X(2026.9)]
    path = lambda ps: "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in ps)
    area = path(solid) + f" L{solid[-1][0]:.1f},{H} L{x0},{H} Z"
    bands = "".join(f'<line x1="{x0}" x2="{x1}" y1="{262 - STEP*k}" y2="{262 - STEP*k}"/>' for k in range(0, 9))
    ticks = "".join(f'<text x="{X(y):.0f}" y="{H+24}" text-anchor="middle">{y}</text>' for y in range(2019, 2029))
    dots, labels = "", ""
    for i, (y, a, b) in enumerate(WAY):
        x, e = X(y), elev(y)
        up = [1,0,1,0,1,0,1,0][i]
        ly = e - 64 if up else e + 40
        last = i == len(WAY) - 1
        dots += f'<line x1="{x:.1f}" x2="{x:.1f}" y1="{e:.1f}" y2="{ly + (14 if up else -26):.1f}" class="stem"/><circle cx="{x:.1f}" cy="{e:.1f}" r="{7 if last else 5}" class="{"open" if last else "pt"}"/>'
        anchor = "end" if x > 1100 or i in (5, 6, 7) else ("start" if x < 120 else "middle")
        labels += f'<text x="{x:.1f}" y="{ly:.1f}" text-anchor="{anchor}" class="la">{a}</text><text x="{x:.1f}" y="{ly+18:.1f}" text-anchor="{anchor}" class="lb">{b}</text>'
    return f'''<svg class="prof" viewBox="0 -50 {W} {H+84}" role="img" aria-labelledby="proft"><title id="proft">Route from 2019 to 2027. Each step up is one milestone; the waypoints are listed below.</title>
<g class="bands">{bands}</g><path d="{area}" class="area"/><path d="{path(solid)}" class="ridge"/><path d="{path(dash)}" class="ridge next"/>{dots}<g class="lbl">{labels}</g><g class="ticks">{ticks}</g></svg>'''

def findings(items):
    out = ""
    for p in items:
        sym = "".join(SYM[t] for t in p["tracks"])
        a = art(p["art"]) if p["art"] else ""
        showed = E(p["showed"]) if p["showed"] else "Write-up in progress."
        out += f'''<li data-tracks="{" ".join(p["tracks"])}"><div class="lead"><p class="meta"><span class="sym">{sym}</span><span>{E(p["when"])}</span><span>{E(p["where"])}</span></p>
<h3>{E(p["name"])}</h3><p class="big">{showed}</p></div>
<div class="side"><p>{E(p["tested"])}</p>{f'<p class="role">{E(p["role"])}</p>' if p["role"] else ""}{a}{links(p)}</div></li>'''
    return out

def roles():
    return "".join(f'<li><p class="d">{E(r["dates"])}</p><h3>{E(r["org"])}</h3><p class="t">{E(r["title"])}</p>{"<ul>"+"".join(f"<li>{E(x)}</li>" for x in r["points"])+"</ul>" if r["points"] else ""}</li>' for r in ROLES)

css = STICKY_CSS + r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:400 18px/1.6 "Schibsted Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
::selection{background:var(--metal);color:var(--ground)}
a{color:inherit;text-underline-offset:3px}:focus-visible{outline:3px solid var(--metal);outline-offset:3px}
p,li{text-wrap:pretty}h1,h2,h3{text-wrap:balance}
.hero{position:relative;min-height:100svh;display:flex;flex-direction:column;color:#fff;isolation:isolate;overflow:hidden;background:var(--ground)}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% 40%;z-index:-3}
.hero::before{content:"";position:absolute;inset:0;z-index:-2;background:linear-gradient(180deg,color-mix(in oklab,var(--ground) 75%,transparent) 0,transparent 140px),linear-gradient(0deg,var(--ground) 0%,color-mix(in oklab,var(--ground) 88%,transparent) 30%,transparent 62%),linear-gradient(90deg,color-mix(in oklab,var(--ground) 70%,transparent) 0%,transparent 55%)}
.hero .topo{position:absolute;left:0;top:0;width:100%;height:62%;z-index:-1;-webkit-mask:linear-gradient(#000 20%,transparent);mask:linear-gradient(#000 20%,transparent)}
nav.top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:20px 40px;flex-wrap:wrap}
nav.top a{color:#fff;text-decoration:none;font-weight:600;padding:12px 0;min-width:44px;display:inline-block;text-shadow:0 1px 8px rgba(0,0,0,.35)}nav.top div{display:flex;gap:0 28px;flex-wrap:wrap}
.name{margin-top:auto;padding:0 40px 56px}
h1{margin:0;font:800 clamp(56px,8vw,140px)/.86 "Anybody",sans-serif;font-stretch:125%;letter-spacing:-.01em;text-transform:uppercase;color:var(--on)}
.under{display:grid;grid-template-columns:minmax(0,1fr);gap:24px 48px;align-items:end;margin-top:28px}
.claim{margin:0;font-size:clamp(20px,1.9vw,26px);line-height:1.4;max-width:34ch;color:var(--on)}
.sub{margin:12px 0 0;color:var(--on2);max-width:56ch;font-size:17px}
.act{display:flex;flex-wrap:wrap;gap:10px 24px;align-items:center}
.btn{display:inline-flex;align-items:center;min-height:52px;padding:0 26px;background:var(--metal);color:var(--ground);font-weight:700;text-decoration:none;border-radius:999px}
.act a:not(.btn){color:var(--on);font-weight:600;padding:12px 0}
.seek{grid-column:1/-1;margin:0;padding-top:20px;border-top:1px solid color-mix(in oklab,var(--on) 30%,transparent);color:var(--on2);font-size:16px}.seek strong{color:var(--on)}
.dark{background:var(--ground);color:var(--on)}
.wrap{max-width:1240px;margin:0 auto;padding:0 40px}
.sec{padding:104px 0}
h2{margin:0;font:800 clamp(40px,5vw,72px)/.95 "Anybody",sans-serif;font-stretch:130%;text-transform:uppercase;letter-spacing:-.01em}
.dark h2{color:var(--metal)}
.intro{display:flex;justify-content:space-between;gap:24px 48px;align-items:end;flex-wrap:wrap}.intro p{margin:0;max-width:44ch;color:var(--on2)}
.marks{display:flex;flex-wrap:wrap;gap:8px;margin-top:40px}
.marks button{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px;border:1px solid color-mix(in oklab,var(--on) 35%,transparent);background:transparent;color:var(--on);font:600 16px "Schibsted Grotesk",sans-serif;border-radius:999px;cursor:pointer}
.marks button[aria-pressed=true]{background:var(--on);color:var(--ground);border-color:var(--on)}
.marks button:hover:not([aria-pressed=true]){border-color:var(--metal)}
.count{margin:14px 0 0;font-size:16px;color:var(--on2)}.count a{margin-left:12px;color:var(--metal);font-weight:600}
ol.finds{list-style:none;margin:24px 0 0;padding:0}
ol.finds>li{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:40px 72px;padding:56px 0;border-top:1px solid color-mix(in oklab,var(--on) 22%,transparent)}
ol.finds>li[hidden]{display:none}
.meta{display:flex;gap:6px 16px;flex-wrap:wrap;align-items:center;margin:0;font-size:15px;color:var(--on2)}.meta .sym{display:flex;gap:4px;color:var(--metal)}
.lead h3{margin:12px 0 0;font:800 30px/1.05 "Anybody",sans-serif;font-stretch:118%;color:var(--metal);text-transform:uppercase}
.big{margin:14px 0 0;font:500 clamp(22px,2.1vw,30px)/1.32 "Schibsted Grotesk",sans-serif;color:var(--on);max-width:30ch;letter-spacing:-.005em}
.side p{margin:0;color:var(--on2)}.side .role{margin-top:10px;font-size:16px}
.art{margin:24px 0 0;color:var(--metal);max-width:340px}.art svg{display:block;width:100%;height:auto}
.art figcaption{margin-top:8px;font-size:14px;color:var(--on2)}
.nums{display:flex;gap:28px;margin:0;flex-wrap:wrap}.nums dt{font-size:14px;color:var(--on2)}.nums dd{margin:0;font:800 44px/1.1 "Anybody",sans-serif;font-stretch:120%;color:var(--metal);font-variant-numeric:tabular-nums}
.links{display:flex;flex-wrap:wrap;gap:0 22px;margin:16px 0 0;font-weight:600}.links a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--on)}.links a.go{color:var(--metal)}
.route h2{color:var(--ground)}
.route .intro p{color:var(--ink2)}
.prof{display:block;width:100%;height:auto;margin-top:48px;overflow:visible}
.prof .bands line{stroke:var(--line);stroke-width:1}
.prof .area{fill:color-mix(in oklab,var(--ground) 10%,transparent)}
.prof .ridge{fill:none;stroke:var(--ground);stroke-width:3;stroke-linejoin:round}.prof .ridge.next{stroke-dasharray:6 7;stroke-width:2.5}
.prof .stem{stroke:var(--ink2);stroke-width:1}.prof .pt{fill:var(--ground)}.prof .open{fill:var(--paper);stroke:var(--ground);stroke-width:3}
.prof .la{font:700 15px "Schibsted Grotesk",sans-serif;fill:var(--ink)}.prof .lb{font:400 14px "Schibsted Grotesk",sans-serif;fill:var(--ink2)}
.pcap{margin:8px 0 0;font-size:15px;color:var(--ink2)}
.prof .ticks text{font:400 14px "Schibsted Grotesk",sans-serif;fill:var(--ink2)}
ol.roles{list-style:none;margin:56px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px 48px}
ol.roles>li{border-top:3px solid var(--ground);padding-top:16px}
ol.roles .d{margin:0;font-size:15px;color:var(--ink2)}ol.roles h3{margin:4px 0 0;font:700 22px/1.25 "Schibsted Grotesk",sans-serif;color:var(--ground)}
ol.roles .t{margin:2px 0 0;font-weight:600}ol.roles ul{margin:10px 0 0;padding-left:18px;font-size:16px;color:var(--ink2)}ol.roles ul li+li{margin-top:4px}
.tools{margin:40px 0 0;color:var(--ink2)}
.close{position:relative;overflow:hidden;isolation:isolate}
.close .topo{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.close .wrap{padding-top:112px;padding-bottom:112px}
.close h2{font-size:clamp(36px,5.6vw,84px)}
.close .em{display:inline-block;padding:8px 0;margin-top:24px;font:600 clamp(22px,2.6vw,34px)/1.2 "Schibsted Grotesk",sans-serif;color:var(--on);overflow-wrap:anywhere}
.close p{color:var(--on2)}.close .act{margin-top:28px}
@media (max-width:980px){
 ol.finds>li{grid-template-columns:1fr;gap:20px;padding:44px 0}
 ol.roles{grid-template-columns:1fr 1fr}
}
@media (max-width:640px){
 nav.top{padding:12px 20px}nav.top div{gap:0 18px}
 .hero{min-height:auto}.hero>img{height:58svh;object-position:80% 35%}
 .hero::before{background:linear-gradient(180deg,color-mix(in oklab,var(--ground) 75%,transparent) 0,transparent 110px),linear-gradient(0deg,var(--ground) 0%,var(--ground) calc(100% - 50svh),transparent calc(100% - 34svh))}
 .hero .topo{height:40svh}
 .name{padding:30svh 20px 32px}
 h1{font-size:clamp(44px,15vw,64px);font-stretch:125%}
 .under{grid-template-columns:1fr}
 .wrap{padding:0 20px}.sec{padding:72px 0}
 .prof .la,.prof .lb{display:none}
 ol.roles{grid-template-columns:1fr}
}
@media (min-width:641px){.waylist{display:none}}
.waylist{list-style:none;margin:20px 0 0;padding:0;counter-reset:w}.waylist li{display:grid;grid-template-columns:110px 1fr;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:16px}.waylist b{color:var(--ground)}
'''

def waylist():
    out = ""
    for y, a, b in WAY:
        yr = int(y)
        out += f"<li><span>{yr}</span><span><b>{E(a)}</b>, {E(b)}</span></li>"
    return f'<ol class="waylist">{out}</ol>'

body = f'''<header class="hero"><img src="{WIDE}" alt="{ALT}">{contour_svg("#ffffff", 0.32, w=1440, h=560, levels=20, cell=10, seed=5)}
<nav class="top" aria-label="Main"><a href="#top" aria-label="Rohan Jain, top of page">RJ</a><div><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></div></nav>
<div class="name" id="top"><h1>Rohan<br>Jain</h1>
<div class="under"><div><p class="claim">{E(TAGLINE)}</p><p class="sub">{E(SUB)}</p>
<div class="act" style="margin-top:24px"><a class="btn" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div></div>
<p class="seek"><strong>Open to Summer 2027 internships</strong> in AI engineering, ML and software engineering.</p></div></div></header>
{sticky_bar()}
<main>
<section class="dark sec" id="work" aria-labelledby="wh"><div class="wrap">
<div class="intro"><h2 id="wh">What the work showed</h2><p>Each project leads with its result. Pick your track to see the projects that fit it.</p></div>
{filter_group("finds", cls="marks")}{status("finds")}
<ol class="finds" id="finds">{findings(PROJECTS[:2] + [PAPER_ITEM] + PROJECTS[2:])}</ol>
</div></section>
<section class="route sec" id="experience" aria-labelledby="rh"><div class="wrap">
<div class="intro"><h2 id="rh">Experience</h2><p>Three years shipping production software at Goldman Sachs, a published paper, and now graduate work at UIUC.</p></div>
{profile()}<p class="pcap">Each step up the profile is one milestone.</p>{waylist()}
<ol class="roles">{roles()}</ol>
<p class="tools">I work mostly in {TOOLS}</p>
</div></section>
</main>
<footer class="dark close" id="contact">{contour_svg("var(--metal)", 0.16, w=1440, h=600, levels=16, cell=12, seed=9)}<div class="wrap">
<h2>Get in touch</h2>
<a class="em" href="mailto:{EMAIL}">{EMAIL}</a>
<p>Email is the fastest way to reach me.</p>
<div class="act"><a class="btn" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
</div></footer>'''

open(sys.argv[1], "w").write(doc("N2 · Summit", "family=Anybody:wdth,wght@50..150,400..900&family=Schibsted+Grotesk:wght@400;500;600;700", css, body))
