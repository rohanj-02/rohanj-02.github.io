# N1 · Field book. Usage: python3 n1.py out.html
import sys
from common import *

def cloth():
    # bookcloth weave plus debossed contour lines (dark line with a faint light edge)
    deb = contour_svg("#000", 0.5, w=1440, h=900, levels=18, cell=10, seed=11)
    hi = contour_svg("#fff", 0.11, w=1440, h=900, levels=18, cell=10, seed=11).replace('class="topo"', 'class="topo hi"')
    weave = '<svg class="weave" aria-hidden="true"><filter id="wv"><feTurbulence type="fractalNoise" baseFrequency=".9 .06" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#wv)"/></svg>'
    return weave + deb + hi

def rows(items):
    out = ""
    for p in items:
        a = art(p["art"]) if p["art"] else ""
        showed = f'<p class="showed">{E(p["showed"])}</p>' if p["showed"] else '<p class="showed muted">Write-up in progress.</p>'
        role = f'<p class="role">{E(p["role"])}</p>' if p["role"] else ""
        sym = "".join(SYM[t] for t in p["tracks"])
        out += f'''<li data-tracks="{" ".join(p["tracks"])}"><div class="c-when"><span class="d">{E(p["when"])}</span><span>{E(p["where"])}</span><span class="sym" title="Tracks">{sym}</span></div>
<div class="c-what"><h3>{E(p["name"])}</h3><p>{E(p["tested"])}</p>{role}</div>
<div class="c-show">{showed}{a}{links(p)}</div></li>'''
    return out

def roles():
    out = ""
    for r in ROLES:
        pts = "".join(f"<li>{E(x)}</li>" for x in r["points"])
        out += f'<li><div class="c-when"><span class="d">{E(r["dates"])}</span></div><div class="c-what"><h3>{E(r["org"])}</h3><p class="role">{E(r["title"])}</p></div><div class="c-show">{"<ul>"+pts+"</ul>" if pts else ""}</div></li>'
    return out

css = STICKY_CSS + r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--ground);color:var(--ink);font:400 18px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
::selection{background:var(--metal);color:var(--ground)}
a{color:inherit;text-underline-offset:3px}
:focus-visible{outline:3px solid var(--metal);outline-offset:3px}
p,li{text-wrap:pretty}h1,h2,h3{text-wrap:balance}
.cover{position:relative;overflow:hidden;background:var(--ground);color:var(--on);isolation:isolate}
.cover .topo,.cover .weave{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.cover .topo.hi{transform:translate(1px,1px)}
.fillet{position:relative;margin:20px;border:1px solid color-mix(in oklab,var(--metal) 70%,transparent);outline:1px solid color-mix(in oklab,var(--metal) 35%,transparent);outline-offset:6px;min-height:calc(100svh - 40px);display:flex;flex-direction:column}
.bar{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 32px;flex-wrap:wrap}
.mono{font:400 22px/1 "Gloock",serif;color:var(--metal);text-decoration:none;display:inline-flex;align-items:center;min-width:44px;min-height:44px}
.bar nav{display:flex;gap:4px 26px;flex-wrap:wrap}.bar nav a{color:var(--on2);text-decoration:none;font-weight:700;font-size:16px;padding:12px 0}.bar nav a:hover{color:var(--metal)}
.title{flex:1;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:56px;align-items:center;padding:24px 64px 72px}
h1{margin:0;font:400 clamp(64px,9.6vw,150px)/.92 "Gloock",serif;color:var(--metal);letter-spacing:-.01em;text-shadow:0 1px 0 rgba(0,0,0,.35),0 -1px 0 rgba(255,255,255,.12)}
.stamp{margin:22px 0 0;font:400 clamp(22px,2.1vw,30px)/1.3 "Gloock",serif;color:var(--on);max-width:30ch}
.sub{margin:18px 0 0;color:var(--on2);max-width:52ch}
.act{display:flex;flex-wrap:wrap;gap:10px 24px;align-items:center;margin-top:32px}
.plate{display:inline-flex;align-items:center;gap:10px;min-height:50px;padding:0 24px;background:var(--metal);color:var(--ground);font-weight:700;text-decoration:none;border-radius:2px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.25),0 2px 0 rgba(0,0,0,.25)}
.plate:hover{filter:brightness(1.07)}
.act a:not(.plate){color:var(--on);font-weight:700;padding:12px 0}
.seek{margin:22px 0 0;font-size:16px;color:var(--on2)}.seek strong{color:var(--on)}
.print{margin:0;justify-self:center;background:#f7f7f2;padding:12px 12px 40px;transform:rotate(2.2deg);box-shadow:0 18px 40px rgba(0,0,0,.45),0 2px 4px rgba(0,0,0,.3);max-width:380px}
.print img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 30%}
.print figcaption{font:400 16px/1 "Gloock",serif;color:#333;margin-top:14px;text-align:center}
.paper{position:relative;background-color:var(--paper);background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:100% 32px,32px 100%;background-position:0 -1px;}
.paper::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--paper) 0,color-mix(in oklab,var(--paper) 82%,transparent) 100%);pointer-events:none}
.page{position:relative;max-width:1240px;margin:0 auto;padding:88px 56px 96px}
.head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;border-bottom:3px double var(--ink);padding-bottom:16px}
h2{margin:0;font:400 clamp(40px,4.4vw,60px)/1 "Gloock",serif;color:var(--ground)}
.head p{margin:0;color:var(--ink2);max-width:46ch}
.tabs{display:flex;gap:6px;margin:26px 0 0;flex-wrap:wrap}
.tabs button{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 16px;border:1px solid var(--ink);border-bottom-width:3px;background:var(--paper);color:var(--ink);font:700 16px "Atkinson Hyperlegible Next",sans-serif;cursor:pointer;border-radius:6px 6px 0 0}
.tabs button[aria-pressed=true]{background:var(--ground);border-color:var(--ground);color:var(--on)}
.tabs button:hover:not([aria-pressed=true]){background:var(--paper2)}
.count{margin:12px 0 0;font-size:16px;color:var(--ink2)}.count a{margin-left:12px;font-weight:700;color:var(--ground)}
.cols{display:grid;grid-template-columns:150px minmax(0,1fr) minmax(0,1.1fr);gap:32px;margin-top:28px;padding-bottom:8px;border-bottom:1px solid var(--ink);font:600 14px/1.2 "JetBrains Mono",monospace;color:var(--ink2)}
ol.ledger{list-style:none;margin:0;padding:0}
ol.ledger>li{display:grid;grid-template-columns:150px minmax(0,1fr) minmax(0,1.1fr);gap:32px;padding:30px 0;border-bottom:1px solid var(--ink2)}
ol.ledger>li[hidden]{display:none}
.c-when{display:flex;flex-direction:column;gap:2px;font:400 14px/1.45 "JetBrains Mono",monospace;color:var(--ink2)}.c-when .d{color:var(--ink);font-weight:600}
.sym{display:flex;gap:6px;margin-top:8px;color:var(--g3)}
h3{margin:0 0 8px;font:700 21px/1.25 "Atkinson Hyperlegible Next",sans-serif;color:var(--ink)}
.c-what p{margin:0;max-width:60ch}.role{margin-top:10px!important;font-size:16px;color:var(--ink2)}
.showed{margin:0;font:400 25px/1.3 "Gloock",serif;color:var(--ground);max-width:34ch}.showed.muted{font-weight:400;color:var(--ink2);font-size:16px}
.art{margin:18px 0 0;color:var(--ground);max-width:340px}.art svg{display:block;width:100%;height:auto}
.art figcaption{margin-top:6px;font:400 13px/1.4 "JetBrains Mono",monospace;color:var(--ink2)}
.nums{display:flex;gap:28px;margin:0;flex-wrap:wrap}.nums dt{font:400 13px "JetBrains Mono",monospace;color:var(--ink2)}.nums dd{margin:0;font:400 40px/1.1 "Gloock",serif;color:var(--ground);font-variant-numeric:tabular-nums}
.links{display:flex;flex-wrap:wrap;gap:0 22px;margin:14px 0 0;font-weight:700}
.links a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink)}.links a.go{color:var(--ground)}
.tools{margin:28px 0 0;color:var(--ink2)}
ol.ledger.exp>li{padding:22px 0}ol.exp h3{font-size:24px}ol.exp ul{margin:0;padding-left:18px}ol.exp ul li+li{margin-top:4px}
.back{position:relative;overflow:hidden;background:var(--ground);color:var(--on);isolation:isolate}
.back .topo,.back .weave{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.back .fillet{min-height:auto;align-items:center;justify-content:center;padding:96px 24px}
.label{border:1px solid var(--metal);outline:1px solid var(--metal);outline-offset:4px;padding:36px 44px;text-align:center;max-width:640px;background:color-mix(in oklab,var(--ground) 88%,black)}
.label h2{color:var(--metal);font-size:clamp(30px,3.4vw,44px)}
.label p{margin:14px 0 0;color:var(--on2)}
.label .em{display:inline-block;padding:8px 0;margin-top:18px;font:400 clamp(22px,3vw,34px)/1.2 "Gloock",serif;color:var(--on);text-decoration-color:var(--metal);overflow-wrap:anywhere}
.label .act{justify-content:center}
@media (max-width:980px){
 .title{grid-template-columns:1fr;padding:16px 28px 56px;gap:40px}
 .print{max-width:280px;transform:rotate(1.5deg)}
 .page{padding:64px 24px 72px}
 .cols{display:none}
 ol.ledger>li{grid-template-columns:1fr;gap:12px}
 .c-when{flex-direction:row;flex-wrap:wrap;gap:4px 14px;align-items:center}.sym{margin:0}
}
@media (max-width:560px){
 .fillet{margin:10px;outline-offset:4px;min-height:auto}
 .bar{padding:12px 18px}.bar nav{gap:0 18px}
 .title{padding:8px 18px 44px}
 h1{font-size:68px}
 .print{order:-1;justify-self:start;max-width:118px;padding:7px 7px 22px;margin-bottom:-12px}.print figcaption{font-size:13px;margin-top:7px}
 .title>div{order:0}
 .tabs{gap:4px}.tabs button{padding:0 12px;font-size:15px}
 .label{padding:28px 20px}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
'''

body = f'''<header class="cover">{cloth()}<div class="fillet">
<div class="bar"><a class="mono" href="#top" aria-label="Rohan Jain, top of page">RJ</a><nav aria-label="Main"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav></div>
<div class="title" id="top"><div>
<h1>Rohan<br>Jain</h1>
<p class="stamp">{E(TAGLINE)}</p>
<p class="sub">{E(SUB)}</p>
<div class="act"><a class="plate" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
<p class="seek"><strong>Open to Summer 2027 internships</strong> in AI engineering, ML and software engineering.</p>
</div>
<figure class="print"><img src="{PORTRAIT}" alt="{ALT}"><figcaption>Scottish Highlands</figcaption></figure>
</div></div></header>
{sticky_bar()}
<main>
<section class="paper" id="work" aria-labelledby="work-h"><div class="page">
<div class="head"><h2 id="work-h">Work, and what it showed</h2><p>Each entry: what I tested, and what the test showed. Pick a tab for your track.</p></div>
{filter_group("ledger", cls="tabs")}
{status("ledger")}
<div class="cols" aria-hidden="true"><span>When, where</span><span>What I tested</span><span>What it showed</span></div>
<ol class="ledger" id="ledger">{rows(PROJECTS[:2] + [PAPER_ITEM] + PROJECTS[2:])}</ol>
</div></section>
<section class="paper" id="experience" aria-labelledby="exp-h"><div class="page">
<div class="head"><h2 id="exp-h">Experience</h2><p>Three years shipping production software at Goldman Sachs, then graduate work at UIUC.</p></div>
<ol class="ledger exp">{roles()}</ol>
<p class="tools">I work mostly in {TOOLS}</p>
</div></section>
</main>
<footer class="back" id="contact">{cloth()}<div class="fillet"><div class="label">
<h2>If found, please return to</h2>
<a class="em" href="mailto:{EMAIL}">{EMAIL}</a>
<p>Email is the fastest way to reach me.</p>
<div class="act"><a class="plate" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
</div></div></footer>'''

open(sys.argv[1], "w").write(doc("N1 · Field book", "family=Gloock&family=Atkinson+Hyperlegible+Next:wght@400;700&family=JetBrains+Mono:wght@400;600", css, body))
