# Q2 · Quiet index. Usage: python3 q2.py out.html
# Dark green page. The work section is a short list: one line per project, its result
# in a sentence. Open a line for the detail. Nothing else competes on the screen.
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "round10"))
from r10 import *  # noqa

FACE = "img/rohan-face.jpg"

def items():
    out = ""
    for i, p in enumerate(ENTRIES):
        one = p["lead"] if p["kind"] == "result" else (p["rest"].split(". ")[-1] if p["slug"] == "railtec" else "Hand-labelled ground truth built before the features.")
        where = "LREC-COLING 2024" if p["art"] == "paper" else p["where"]
        fig = f'<figure class="fig">{eros_nums()}</figure>' if p["art"] == "paper" else f'<figure class="fig">{art10(p["art"])}<figcaption>{E(CAPTION[p["art"]])}</figcaption></figure>'
        detail = f'<p>{E(p["tested"])}</p>' + (f'<p>{E(p["rest"])}</p>' if p["rest"] and p["kind"] == "result" else "") + (f'<p>{E(p["rest"])}</p>' if p["kind"] == "status" and p["slug"] != "railtec" else "")
        if p["slug"] == "railtec":
            detail += f'<p>{E(p["rest"].rsplit(". ", 1)[0])}.</p>'
        out += f'''<li id="p-{p["slug"]}" data-key="{p["slug"]}" data-tracks="{" ".join(p["tracks"])}"><details{" open" if i == 0 else ""}>
<summary><span class="nm">{E(p["name"].split(":")[0])}</span><span class="wh">{E(where)} · {E(p["when"])}</span><span class="one">{E(one)}</span><span class="pm" aria-hidden="true"></span></summary>
<div class="body"><div class="tx">{detail}<p class="part">My part: {E(p["role"])}</p>{links10(p)}</div>{fig}</div>
</details></li>'''
    return out

def roles():
    return "".join(f'<li><span class="d">{E(r["dates"])}</span><span class="o"><strong>{E(r["short"])}</strong> {E(r["title"])}</span></li>' for r in ROLES10)

def filt():
    b = "".join(f'<button type="button" data-track="{k}" aria-pressed="{str(k=="all").lower()}">{v}</button>' for k, v in [("all", "All")] + TRACKS)
    return f'<div class="filter" role="group" aria-label="Show projects for one track" data-filter="work">{b}</div>'

css = r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--ground);color:var(--on);font:400 18px/1.6 "Schibsted Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
::selection{background:var(--metal);color:var(--ground)}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:4px}
a:hover{color:var(--metal)}
:focus-visible{outline:2px solid var(--metal);outline-offset:4px}
p,li{text-wrap:pretty}h1,h2{text-wrap:balance}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.wrap{max-width:1040px;margin:0 auto;padding:0 40px}
nav.top{display:flex;align-items:center;justify-content:space-between;gap:24px;height:76px}
nav.top a{text-decoration:none}
nav.top .r{display:flex;gap:28px}
nav.top .r a{color:var(--on2);padding:12px 0}nav.top .r a:hover{color:var(--on)}
.hero{position:relative;overflow:hidden;padding:12vh 0 14vh;isolation:isolate}
.hero .topo{position:absolute;inset:0;width:100%;height:100%;z-index:-1;color:var(--metal);-webkit-mask-image:linear-gradient(90deg,transparent 20%,#000 75%);mask-image:linear-gradient(90deg,transparent 20%,#000 75%)}
.id{display:flex;align-items:center;gap:20px}
.id img{width:72px;height:72px;border-radius:50%;object-fit:cover}
.id p{margin:0;line-height:1.35}
.id .n{font-weight:600;font-size:19px}
.id .s{color:var(--on2);font-size:16px}
h1{margin:44px 0 0;max-width:20ch;font:400 clamp(40px,5vw,66px)/1.1 "Source Serif 4",Georgia,serif;letter-spacing:-.015em}
.sub{margin:28px 0 0;max-width:50ch;color:var(--on2)}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px;margin-top:40px}
.btn{display:inline-flex;align-items:center;min-height:50px;padding:0 24px;background:var(--metal);color:var(--ground);text-decoration:none;font-weight:600;border-radius:4px}
.btn:hover{color:var(--ground);filter:brightness(1.08)}
.btn:focus-visible{outline-color:var(--on)}
.row a:not(.btn){color:var(--on);padding:12px 0}
.avail{margin:0;color:var(--on);font-weight:500}
.avail::before{content:"";display:inline-block;width:8px;height:8px;margin-right:10px;border-radius:50%;background:var(--metal);vertical-align:2px}
section{padding:88px 0}
h2{margin:0;font:400 clamp(30px,3vw,40px)/1.15 "Source Serif 4",serif}
.shead{display:flex;justify-content:space-between;align-items:baseline;gap:12px 32px;flex-wrap:wrap}
.filter{display:flex;flex-wrap:wrap;gap:0 20px}
.filter button{background:none;border:0;padding:10px 0;min-height:44px;font:500 16px "Schibsted Grotesk",sans-serif;color:var(--on2);cursor:pointer;border-bottom:1px solid transparent}
.filter button:hover{color:var(--on)}
.filter button[aria-pressed=true]{color:var(--metal);border-bottom-color:var(--metal)}
.count{margin:6px 0 0;font-size:15px;color:var(--on2)}.count a{margin-left:8px;color:var(--metal)}
ol.idx{list-style:none;margin:28px 0 0;padding:0;border-top:1px solid color-mix(in oklab,var(--on) 18%,transparent)}
ol.idx>li{border-bottom:1px solid color-mix(in oklab,var(--on) 18%,transparent);scroll-margin-top:24px}
ol.idx>li[hidden]{display:none}
summary{list-style:none;display:grid;grid-template-columns:240px minmax(0,1fr) 24px;grid-template-areas:"nm one pm" "wh one pm";gap:2px 40px;padding:28px 0;cursor:pointer}
summary::-webkit-details-marker{display:none}
summary:hover .nm{color:var(--metal)}
.nm{grid-area:nm;font-weight:600;font-size:19px}
.wh{grid-area:wh;color:var(--on2);font-size:15px}
.one{grid-area:one;font:400 22px/1.4 "Source Serif 4",serif;color:var(--on)}
.pm{grid-area:pm;position:relative;width:16px;height:16px;margin-top:8px}
.pm::before,.pm::after{content:"";position:absolute;left:0;top:7px;width:16px;height:1.5px;background:var(--metal)}
.pm::after{transform:rotate(90deg);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
details[open] .pm::after{transform:rotate(0)}
.body{display:grid;grid-template-columns:240px minmax(0,1fr) 300px;gap:0 40px;padding:0 0 36px}
.body .tx{grid-column:2}
.body p{margin:0 0 12px;color:var(--on2);max-width:56ch}
.body .part{font-size:16px}
.links{display:flex;flex-wrap:wrap;gap:0 24px;margin:4px 0 0!important;font-weight:600}
.links a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--on)}
.links a.go{color:var(--metal)}
.fig{grid-column:3;margin:4px 0 0;color:var(--metal)}
.fig svg{display:block;width:100%;height:auto;overflow:visible;font-family:"Schibsted Grotesk",sans-serif}
.fig figcaption{text-wrap:balance;margin-top:10px;font-size:14px;color:var(--on2)}
.nums{display:flex;flex-direction:column;gap:18px}.nums dl{display:flex;gap:28px;margin:0}
.nums dt{font-size:14px;color:var(--on2)}.nums dd{margin:0;font:400 40px/1.05 "Source Serif 4",serif;color:var(--metal)}
.more{margin:22px 0 0;color:var(--on2);font-size:16px}
ol.exp{list-style:none;margin:28px 0 0;padding:0}
ol.exp li{display:grid;grid-template-columns:240px minmax(0,1fr);gap:40px;padding:16px 0;border-top:1px solid color-mix(in oklab,var(--on) 14%,transparent)}
ol.exp .d{color:var(--on2);font-size:16px;font-variant-numeric:tabular-nums}
ol.exp .o strong{font-weight:600;margin-right:10px}
ol.exp .o{color:var(--on2)}ol.exp .o strong{color:var(--on)}
.tools{margin:24px 0 0;color:var(--on2);font-size:16px}
.contact{padding:112px 0 128px}
.contact .row{margin-top:28px}
.copy{min-height:50px;padding:0 20px;background:none;border:1px solid color-mix(in oklab,var(--on) 35%,transparent);border-radius:4px;font:500 16px "Schibsted Grotesk",sans-serif;color:var(--on);cursor:pointer}
.copy:hover{border-color:var(--metal);color:var(--metal)}
footer{padding:28px 0 48px;color:var(--on2);font-size:15px}
@media (max-width:860px){
 .wrap{padding:0 22px}
 nav.top{height:64px}nav.top .r{gap:18px}
 .hero{padding:7vh 0 10vh}
 .hero .topo{-webkit-mask-image:linear-gradient(180deg,#000,transparent 70%);mask-image:linear-gradient(180deg,#000,transparent 70%);opacity:.7}
 h1{margin-top:32px}
 section{padding:60px 0}
 summary{grid-template-columns:minmax(0,1fr) 24px;grid-template-areas:"nm pm" "wh pm" "one pm";gap:2px 16px;padding:22px 0}
 .one{margin-top:10px;font-size:20px}
 .body{grid-template-columns:1fr;padding-bottom:28px}
 .body .tx,.fig{grid-column:1}
 .fig{max-width:340px;margin-top:12px}
 ol.exp li{grid-template-columns:1fr;gap:2px}
 .contact{padding:72px 0 88px}
}
@media (max-width:420px){nav.top .r a:nth-child(2){display:none}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.pm::after{transition:none}}
'''

body = f'''<div class="wrap"><nav class="top" aria-label="Main"><a href="#top" aria-label="Rohan Jain, top of page"><strong>Rohan Jain</strong></a><span class="r"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></span></nav></div>
<header class="hero" id="top">{contour_svg("currentColor", 0.2, w=1440, h=760, levels=16, cell=11, seed=9)}<div class="wrap">
<div class="id"><img src="{FACE}" alt="Rohan Jain" width="480" height="480"><div><p class="n">Rohan Jain</p><p class="s">MCS at UIUC · 3 years at Goldman Sachs</p></div></div>
<h1>I build AI systems and test whether they still work on real data, not just on the benchmark.</h1>
<p class="sub">Now working on LLM evaluation and NLP at UIUC, after three years shipping production software at Goldman Sachs.</p>
<div class="row"><a class="btn" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a><p class="avail">Open to Summer 2027 internships</p></div>
<p data-trackline hidden><a href="#work"></a></p>
</div></header>
<main>
<section id="work" aria-labelledby="work-h"><div class="wrap">
<div class="shead"><h2 id="work-h">Work</h2>{filt()}</div>
<p class="count"><span data-count aria-live="polite">Showing all {total()} projects</span><a href="#" data-reset hidden>Show all</a></p>
<ol class="idx">{items()}</ol>
<p class="more">Older projects are on <a href="{GH}">GitHub</a>.</p>
</div></section>
<section id="experience" aria-labelledby="exp-h"><div class="wrap">
<h2 id="exp-h">Experience</h2>
<ol class="exp">{roles()}</ol>
<p class="tools">I work mostly in {TOOLS}</p>
</div></section>
<section class="contact" id="contact" aria-labelledby="c-h"><div class="wrap">
<h2 id="c-h">Hiring for Summer 2027?</h2>
<div class="row"><a class="btn" href="mailto:{EMAIL}">Email me</a>{copy_button()}<a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
</div></section>
</main>
<footer><div class="wrap">Rohan Jain · Urbana, IL</div></footer>'''

open(sys.argv[1], "w").write(doc10("Rohan Jain · Q2 quiet index", "family=Source+Serif+4:opsz,wght@8..60,400;8..60,500&family=Schibsted+Grotesk:wght@400;500;600", css, body))
