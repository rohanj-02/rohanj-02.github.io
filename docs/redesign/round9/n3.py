# N3 · Map sheet (raises round 8 M3). Usage: python3 n3.py out.html
import sys
from common import *

def entries(items):
    out = ""
    for p in items:
        sym = "".join(SYM[t] for t in p["tracks"])
        a = art(p["art"]) if p["art"] else ""
        showed = f'<p class="showed"><span>What it showed</span>{E(p["showed"])}</p>' if p["showed"] else ""
        out += f'''<li data-tracks="{" ".join(p["tracks"])}"><div class="txt"><p class="ref"><span class="sym">{sym}</span><span>{E(p["where"])}</span><span>{E(p["when"])}</span></p>
<h3>{E(p["name"])}</h3><p>{E(p["tested"])}</p>{showed}{f'<p class="role">{E(p["role"])}</p>' if p["role"] else ""}{links(p)}</div><div class="fig">{a}</div></li>'''
    return out

def roles():
    return "".join(f'<li><p class="ref"><span>{E(r["dates"])}</span></p><h3>{E(r["org"])}</h3><p class="t">{E(r["title"])}</p>{"<ul>"+"".join(f"<li>{E(x)}</li>" for x in r["points"])+"</ul>" if r["points"] else ""}</li>' for r in ROLES)

css = r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:400 18px/1.6 "Source Serif 4",Georgia,serif;-webkit-font-smoothing:antialiased}
::selection{background:var(--metal);color:var(--ground)}
a{color:inherit;text-underline-offset:3px}:focus-visible{outline:3px solid var(--metal);outline-offset:3px}
main a:focus-visible{outline-color:var(--ground)}
p,li{text-wrap:pretty}h1,h2,h3{text-wrap:balance}
.layout{display:grid;grid-template-columns:460px minmax(0,1fr);min-height:100vh}
aside{position:sticky;top:0;height:100vh;overflow:auto;background:var(--ground);color:var(--on);isolation:isolate}
aside .topo{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.panel{position:relative;min-height:100%;display:flex;flex-direction:column;gap:28px;padding:28px 32px}
.block{border:1px solid color-mix(in oklab,var(--metal) 70%,transparent);background:color-mix(in oklab,var(--ground) 86%,transparent);backdrop-filter:blur(2px)}
.titleblock{display:grid;grid-template-columns:112px 1fr;gap:18px;padding:16px;align-items:end}
.titleblock img{width:112px;height:140px;object-fit:cover;object-position:50% 28%;display:block}
h1{margin:0;font:800 44px/.95 "Mona Sans",sans-serif;font-stretch:125%;color:var(--metal);letter-spacing:-.01em}
.where{margin:8px 0 0;font-size:14px;color:var(--on2)}
.claim{margin:0;font:500 21px/1.4 "Mona Sans",sans-serif}
.legend{padding:14px 16px 10px}
.legend h2{margin:0 0 6px;font:700 15px/1.2 "Mona Sans",sans-serif;font-stretch:125%;color:var(--metal)}
.legend .filter{display:flex;flex-direction:column}
.legend button{display:grid;grid-template-columns:22px 1fr auto;gap:12px;align-items:center;min-height:44px;padding:0 8px;margin:0 -8px;border:0;background:transparent;color:var(--on);font:500 17px "Mona Sans",sans-serif;text-align:left;cursor:pointer;border-radius:4px}
.legend button svg{color:var(--metal)}
.legend button .n{font-variant-numeric:tabular-nums;color:var(--on2);font-size:15px}
.legend button[aria-pressed=true]{background:var(--metal);color:var(--ground)}.legend button[aria-pressed=true] svg,.legend button[aria-pressed=true] .n{color:var(--ground)}
.legend button:hover:not([aria-pressed=true]){background:color-mix(in oklab,var(--on) 10%,transparent)}
nav.spy{display:flex;flex-wrap:wrap;gap:0 22px}nav.spy a{display:inline-flex;align-items:center;min-height:44px;color:var(--on2);text-decoration:none;font-weight:600;border-bottom:2px solid transparent}
nav.spy a[aria-current]{color:var(--on);border-bottom-color:var(--metal)}
.foot{margin-top:auto;display:flex;flex-direction:column;gap:14px}.seek{margin:0;font:400 16px/1.5 "Mona Sans",sans-serif;color:var(--on2)}.seek strong{color:var(--on)}
.btn{font-family:"Mona Sans",sans-serif;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 22px;background:var(--metal);color:var(--ground);font-weight:700;text-decoration:none;border-radius:4px}
.foot .row{display:flex;gap:0 22px;font-weight:600}.foot .row a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--on)}
.scale{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--on2)}
.scale i{display:block;height:8px;width:180px;border:1px solid var(--on2);background:linear-gradient(90deg,var(--on2) 0 25%,transparent 25% 50%,var(--on2) 50% 75%,transparent 75%)}
main{min-width:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:120px 120px;background-position:-1px -1px}
.sheet{max-width:940px;margin:48px 56px 0;padding:56px 56px 88px;background:var(--paper);box-shadow:0 0 0 1px var(--line)}
.open{background:var(--paper);padding:28px 0 8px;border-bottom:3px solid var(--ground)}
.open p{margin:0}.open p:first-child{font:600 clamp(24px,2.3vw,34px)/1.28 "Mona Sans",sans-serif;font-stretch:112%;color:var(--ground);max-width:34ch;letter-spacing:-.01em}
.open .sub{margin-top:16px;font:400 18px/1.6 "Mona Sans",sans-serif;color:var(--ink2);max-width:60ch;letter-spacing:0}
.open .seek{margin-top:12px;font:400 17px/1.5 "Mona Sans",sans-serif;color:var(--ink);letter-spacing:0}.open .seek strong{color:var(--ground)}
section{padding-top:72px}
h2.sh{margin:0;display:inline-block;font-family:"Mona Sans",sans-serif;background:var(--ground);color:var(--on);font:800 22px/1 "Mona Sans",sans-serif;font-stretch:125%;padding:10px 14px}
.count{margin:14px 0 0;font:400 16px "Mona Sans",sans-serif;color:var(--ink2)}.count a{margin-left:12px;font-weight:700;color:var(--ground)}
ol.ents{list-style:none;margin:16px 0 0;padding:0}
ol.ents>li{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:40px;padding:36px 0;border-top:2px solid var(--ground)}
ol.ents>li[hidden]{display:none}
.ref{font-family:"Mona Sans",sans-serif!important;display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;margin:0;font-size:14px;font-weight:600;color:var(--ink2);font-variant-numeric:tabular-nums}.ref .sym{display:flex;gap:4px;color:var(--ground)}
h3{margin:8px 0 8px;font:800 26px/1.15 "Mona Sans",sans-serif;font-stretch:115%;color:var(--ink);letter-spacing:-.005em}
.txt>p{margin:0}.txt>p+p{margin-top:12px}
.showed{font:600 21px/1.4 "Mona Sans",sans-serif;color:var(--ground);letter-spacing:-.005em}
.showed span{display:block;font:700 14px/1.4 "Mona Sans",sans-serif;color:var(--ink2);margin-bottom:4px}
.role{font-size:16px;color:var(--ink2)}
.fig{align-self:center}
.art{margin:0;color:var(--ground)}.art svg{display:block;width:100%;height:auto}.art figcaption{margin-top:8px;font-size:14px;color:var(--ink2)}
.nums{display:grid;gap:14px;margin:0}.nums dt{font-size:14px;color:var(--ink2)}.nums dd{margin:0;font:800 44px/1 "Mona Sans",sans-serif;font-stretch:125%;color:var(--ground);font-variant-numeric:tabular-nums}
.links{display:flex;flex-wrap:wrap;gap:0 22px;margin-top:10px!important;font:700 17px "Mona Sans",sans-serif}.links a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink)}.links a.go{color:var(--ground)}
ol.roles{list-style:none;margin:16px 0 0;padding:0}
ol.roles>li{padding:24px 0;border-top:1px solid var(--line)}ol.roles>li:first-child{border-top:2px solid var(--ground)}
ol.roles h3{font-size:22px;margin:4px 0 0}ol.roles .t{margin:2px 0 0;color:var(--ink2)}ol.roles ul{margin:8px 0 0;padding-left:18px}ol.roles ul li+li{margin-top:4px}
.tools{margin:16px 0 0;color:var(--ink2)}
.end{margin-top:72px;padding:40px;background:var(--ground);color:var(--on)}.end h2{margin:0;font:800 32px/1.1 "Mona Sans",sans-serif;font-stretch:125%;color:var(--metal)}.end p{margin:10px 0 0;color:var(--on2)}.end .em{display:inline-block;margin-top:14px;padding:8px 0;font:600 24px/1.2 "Mona Sans",sans-serif;color:var(--on);overflow-wrap:anywhere}
@media (max-width:1180px){ol.ents>li{grid-template-columns:1fr;gap:20px}.fig{max-width:340px}.sheet{margin:32px 32px 0;padding:44px 36px 80px}}
@media (max-width:900px){
 .layout{grid-template-columns:1fr}
 aside{position:relative;height:auto;overflow:visible}
 .panel{padding:20px 18px 24px;gap:20px}
 .titleblock{grid-template-columns:88px 1fr}.titleblock img{width:88px;height:110px}
 h1{font-size:36px}.claim{font-size:19px}
 .scale{display:none}
 .sheet{margin:0;padding:28px 16px 72px;box-shadow:none}
 .legend .filter{flex-direction:row;flex-wrap:wrap;gap:6px}.legend button{margin:0;grid-template-columns:auto auto auto;gap:6px;padding:0 10px;border:1px solid color-mix(in oklab,var(--metal) 50%,transparent);font-size:15px}
 .titleblock{grid-template-columns:72px 1fr}.titleblock img{width:72px;height:90px}
 .end{padding:28px 20px}
 ol.ents>li{padding:24px 18px}ol.roles>li{padding:20px 18px}
}
@media (max-width:900px){nav.spy{display:none}}
'''

body = f'''<div class="layout"><aside>{contour_svg("var(--metal)", 0.3, w=460, h=1000, peaks=[(0.85,0.25,0.3,1.0),(0.1,0.75,0.28,0.85),(0.55,0.6,0.12,0.45)], levels=22, cell=8, seed=4)}
<div class="panel">
<div class="block titleblock"><img src="{PORTRAIT}" alt="{ALT}"><div><h1>Rohan Jain</h1><p class="where">Urbana, Illinois</p></div></div>
<p class="claim">{E(TAGLINE)}</p>
<div class="block legend"><h2>Show work for</h2>{filter_group("ents", cls="filter", counts=True)}</div>
<nav class="spy" aria-label="Main" data-spy><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
<div class="foot"><p class="seek"><strong>Open to Summer 2027 internships</strong> in AI engineering, ML and software engineering.</p><a class="btn" href="mailto:{EMAIL}">Email {EMAIL}</a><div class="row"><a href="{LI}">LinkedIn {ICON_EXT}</a><a href="{GH}">GitHub {ICON_EXT}</a></div></div>
</div></aside>
<main><div class="sheet">
<div class="open"><p>{E(SUB)}</p></div>
<section id="work" aria-labelledby="wh"><h2 class="sh" id="wh">Work</h2><br>{status("ents")}
<ol class="ents" id="ents">{entries(PROJECTS[:2] + [PAPER_ITEM] + PROJECTS[2:])}</ol></section>
<section id="experience" aria-labelledby="eh"><h2 class="sh" id="eh">Experience</h2>
<ol class="roles">{roles()}</ol><p class="tools">I work mostly in {TOOLS}</p></section>
<section class="end" id="contact" aria-labelledby="ch"><h2 id="ch">Get in touch</h2><a class="em" href="mailto:{EMAIL}">{EMAIL}</a><p>Email is the fastest way to reach me. I'm also on <a href="{LI}">LinkedIn</a> and <a href="{GH}">GitHub</a>.</p></section>
</div></main></div>'''

body += "<script>document.querySelectorAll('.legend button').forEach(function(b){b.addEventListener('click',function(){if(innerWidth<900)document.getElementById('work').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})})</script>"
open(sys.argv[1], "w").write(doc("N3 · Map sheet", "family=Mona+Sans:wdth,wght@75..125,400..800&family=Source+Serif+4:opsz,wght@8..60,400..600", css, body))
