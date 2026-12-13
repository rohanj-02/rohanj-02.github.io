# C2 · C1 with a large portrait on the right of the opening screen (phone keeps the small round photo).
# Usage: python3 c1.py out.html
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "round10"))
from r10 import *  # noqa

FACE = "img/rohan-face.jpg"
PORTRAIT = "img/rohan-portrait-crop.jpg"

def rows():
    out = ""
    for p in ENTRIES:
        if p["kind"] == "result":
            show = f'<p class="lab">What it showed</p><p class="showed">{E(p["lead"])}</p>' + (f'<p class="rest">{E(p["rest"])}</p>' if p["rest"] else "")
        else:
            show = f'<p class="lab">Where it stands</p><p class="rest">{E(p["rest"])}</p>'
        fig = f'<figure class="art wide">{eros_nums()}</figure>' if p["art"] == "paper" else f'<figure class="art">{art10(p["art"])}<figcaption>{E(CAPTION[p["art"]])}</figcaption></figure>'
        where = "LREC-COLING 2024, Torino" if p["art"] == "paper" else p["where"]
        sym = "".join(SYM[t] for t in p["tracks"])
        out += f'''<li id="p-{p["slug"]}" data-key="{p["slug"]}" data-tracks="{" ".join(p["tracks"])}">
<div class="c-when"><span class="d">{E(p["when"])}</span><span>{E(where)}</span><span class="sym" title="{E(tracks_text(p))}">{sym}<span class="vh">Tracks: {E(tracks_text(p))}</span></span></div>
<div class="c-what"><h3>{E(p["name"])}</h3><p>{E(p["tested"])}</p><p class="role">My part: {E(p["role"])}</p></div>
<div class="c-show">{show}{fig}{links10(p)}</div></li>'''
    return out

def roles():
    out = ""
    for r in ROLES10:
        pts = "".join(f"<li>{E(x)}</li>" for x in r["points"])
        out += f'<li><div class="c-when"><span class="d">{E(r["dates"])}</span></div><div class="c-what"><h3>{E(r["org"])}</h3><p class="role">{E(r["title"])}</p></div><div class="c-show"><ul>{pts}</ul></div></li>'
    return out

def tabs():
    b = ""
    for k, v in [("all", "All work")] + TRACKS:
        b += f'<button type="button" data-track="{k}" aria-pressed="{str(k=="all").lower()}">{SYM[k]}<span>{v}</span></button>'
    return f'<div class="tabs" role="group" aria-label="Show projects for one track" data-filter="ledger">{b}</div>'

css = r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:400 18px/1.6 "Schibsted Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
::selection{background:var(--metal);color:var(--ground)}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:4px}
:focus-visible{outline:2px solid var(--ground);outline-offset:4px}
.dark :focus-visible{outline-color:var(--metal)}
p,li{text-wrap:pretty}h1,h2,h3{text-wrap:balance}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skip{position:absolute;left:16px;top:-60px;z-index:60;background:var(--metal);color:var(--ground);padding:12px 16px;font-weight:600}
.skip:focus{top:8px}
.wrap{max-width:1240px;margin:0 auto;padding:0 56px}
.dark{background:var(--ground);color:var(--on)}
.dark a:hover{color:var(--metal)}
/* top bar: stays at the top while you scroll */
.bar{position:sticky;top:0;z-index:40;background:var(--ground);color:var(--on)}
nav.top{display:flex;align-items:center;justify-content:space-between;gap:24px;height:68px}
nav.top a{text-decoration:none}
nav.top .r{display:flex;gap:28px}
nav.top .r a{color:var(--on2);padding:12px 0;border-bottom:1px solid transparent}nav.top .r a:hover{color:var(--on)}
nav.top .r a[aria-current]{color:var(--on);border-bottom-color:var(--metal)}
/* hero: as in Q2 */
.hero{position:relative;overflow:hidden;padding:11vh 0 14vh;isolation:isolate}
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
.btn:hover{color:var(--ground)!important;filter:brightness(1.08)}
.btn:focus-visible{outline-color:var(--on)}
.row a:not(.btn){color:var(--on);padding:12px 0}
.avail{margin:0;color:var(--on);font-weight:500}
.avail::before{content:"";display:inline-block;width:8px;height:8px;margin-right:10px;border-radius:50%;background:var(--metal);vertical-align:2px}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) clamp(220px,28vw,400px);gap:0 clamp(40px,5vw,72px);align-items:center}
.portrait{margin:0;position:relative}
.portrait img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:3px}
.portrait::after{content:"";position:absolute;inset:0;border-radius:3px;box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--on) 18%,transparent)}
.id .av{display:none}
.trackline{margin:20px 0 0}.trackline a{color:var(--metal);font-weight:600}
/* body: as in N1 */
.paper{position:relative;background-color:var(--paper);background-image:linear-gradient(color-mix(in oklab,var(--line) 55%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in oklab,var(--line) 55%,transparent) 1px,transparent 1px);background-size:32px 32px}
.page{position:relative;max-width:1240px;margin:0 auto;padding:88px 56px 96px}
.head{display:flex;justify-content:space-between;align-items:end;gap:16px 32px;flex-wrap:wrap;border-bottom:3px double var(--ink);padding-bottom:16px}
h2{margin:0;font:400 clamp(38px,4.2vw,56px)/1.05 "Source Serif 4",serif;color:var(--ground);letter-spacing:-.01em}
.head p{margin:0;color:var(--ink2);max-width:46ch}
.tabs{display:flex;gap:6px;margin:26px 0 0;flex-wrap:wrap}
.tabs button{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 16px;border:1px solid var(--ink);border-bottom-width:3px;background:var(--paper);color:var(--ink);font:600 16px "Schibsted Grotesk",sans-serif;cursor:pointer;border-radius:6px 6px 0 0}
.tabs button[aria-pressed=true]{background:var(--ground);border-color:var(--ground);color:var(--on)}
.tabs button:hover:not([aria-pressed=true]){background:var(--paper2)}
.count{margin:12px 0 0;font-size:16px;color:var(--ink2)}.count a{margin-left:12px;font-weight:600;color:var(--ground)}
.cols{display:grid;grid-template-columns:150px minmax(0,1fr) minmax(0,1.1fr);gap:32px;margin-top:28px;padding-bottom:8px;border-bottom:1px solid var(--ink);font:600 14px/1.2 "JetBrains Mono",monospace;color:var(--ink2)}
ol.ledger{list-style:none;margin:0;padding:0}
ol.ledger>li{display:grid;grid-template-columns:150px minmax(0,1fr) minmax(0,1.1fr);gap:32px;padding:32px 0;border-bottom:1px solid var(--ink2);scroll-margin-top:84px}
ol.ledger>li[hidden]{display:none}
.c-when{display:flex;flex-direction:column;gap:2px;font:400 14px/1.45 "JetBrains Mono",monospace;color:var(--ink2)}.c-when .d{color:var(--ink);font-weight:600}
.sym{display:flex;gap:6px;margin-top:8px;color:var(--g3)}
h3{margin:0 0 8px;font:600 21px/1.25 "Schibsted Grotesk",sans-serif;color:var(--ink)}
.c-what p{margin:0;max-width:60ch}.role{margin-top:12px!important;font-size:16px;color:var(--ink2)}
.lab{display:none;margin:0 0 4px;font:600 13px/1.2 "JetBrains Mono",monospace;color:var(--ink2)}
.showed{margin:0;font:400 26px/1.3 "Source Serif 4",serif;color:var(--ground);max-width:32ch}
.rest{margin:10px 0 0;max-width:56ch}
.c-show .lab+.rest{margin-top:0}
.art{margin:20px 0 0;color:var(--ground);max-width:340px}.art.wide{max-width:none}.art svg{display:block;width:100%;height:auto;overflow:visible;font-family:"Schibsted Grotesk",sans-serif}
.art figcaption{margin-top:6px;font:400 13px/1.4 "JetBrains Mono",monospace;color:var(--ink2);text-wrap:balance}
.nums{display:flex;gap:16px 28px;flex-wrap:wrap}.nums dl{display:flex;gap:28px;margin:0}
.nums dt{font:400 13px "JetBrains Mono",monospace;color:var(--ink2)}.nums dd{margin:0;font:400 40px/1.1 "Source Serif 4",serif;color:var(--ground);font-variant-numeric:tabular-nums}
.links{display:flex;flex-wrap:wrap;gap:0 22px;margin:14px 0 0;font-weight:600}
.links a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink)}.links a.go{color:var(--ground)}
.links a:hover{text-decoration-thickness:2px}
.more{margin:26px 0 0;color:var(--ink2)}.more a{color:var(--ground);font-weight:600}
#experience .page{padding-top:24px}
ol.ledger.exp>li{padding:22px 0}ol.exp h3{font-size:22px}ol.exp ul{margin:0;padding-left:18px}ol.exp ul li+li{margin-top:4px}
.tools{margin:28px 0 0;color:var(--ink2)}
/* close: a short green band */
.contact{padding:96px 0 104px}
.contact h2{color:var(--on)}
.contact p{margin:14px 0 0;color:var(--on2)}
.contact .em{font:400 clamp(22px,2.6vw,30px)/1.3 "Source Serif 4",serif;color:var(--on);text-decoration-color:var(--metal);overflow-wrap:anywhere}
.copy{min-height:50px;padding:0 20px;background:none;border:1px solid color-mix(in oklab,var(--on) 35%,transparent);border-radius:4px;font:500 16px "Schibsted Grotesk",sans-serif;color:var(--on);cursor:pointer}
.copy:hover{border-color:var(--metal);color:var(--metal)}
footer{padding:0 0 40px;color:var(--on2);font-size:15px}
@media (max-width:980px){
 .page{padding:64px 24px 72px}
 .cols{display:none}
 .lab{display:block}
 ol.ledger>li{grid-template-columns:1fr;gap:12px}
 .c-when{flex-direction:row;flex-wrap:wrap;gap:4px 14px;align-items:center}.sym{margin:0}
}
@media (max-width:860px){
 .wrap{padding:0 24px}
 nav.top{height:60px}nav.top .r{gap:18px}
 .hero{padding:7vh 0 10vh}
 .hero .topo{-webkit-mask-image:linear-gradient(180deg,#000,transparent 70%);mask-image:linear-gradient(180deg,#000,transparent 70%);opacity:.7}
 h1{margin-top:32px}
 .hero .wrap{display:block}
 .portrait{display:none}
 .id .av{display:block}
 .contact{padding:72px 0 80px}
}
@media (max-width:560px){
 .tabs{gap:4px}.tabs button{padding:0 11px;font-size:15px}
}
@media (max-width:420px){nav.top .r a:nth-child(2){display:none}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
'''

body = f'''<a class="skip" href="#work">Skip to work</a>
<div class="bar"><div class="wrap"><nav class="top" aria-label="Main" data-spy><a href="#top" aria-label="Rohan Jain, top of page"><strong>Rohan Jain</strong></a><span class="r"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></span></nav></div></div>
<header class="hero dark" id="top">{contour_svg("currentColor", 0.2, w=1440, h=760, levels=16, cell=11, seed=9)}<div class="wrap">
<div class="hcopy"><div class="id"><img class="av" src="{FACE}" alt="" width="480" height="480"><div><p class="n">Rohan Jain</p><p class="s">MCS at UIUC · 3 years at Goldman Sachs</p></div></div>
<h1>I build AI systems and test whether they still work on real data, not just on the benchmark.</h1>
<p class="sub">Now working on LLM evaluation and NLP at UIUC, after three years shipping production software at Goldman Sachs.</p>
<div class="row"><a class="btn" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a><p class="avail">Open to Summer 2027 internships</p></div>
<p class="trackline" data-trackline hidden><a href="#work"></a></p>
</div>
<figure class="portrait"><img src="{PORTRAIT}" alt="Rohan Jain" width="800" height="1000"></figure>
</div></header>
<main>
<section class="paper" id="work" aria-labelledby="work-h"><div class="page">
<div class="head"><h2 id="work-h">Work, and what it showed</h2><p>Newest first: what I tested or built, and what it showed. Pick a tab for your track.</p></div>
{tabs()}
<p class="count"><span data-count aria-live="polite">Showing all {total()} projects</span><a href="#" data-reset hidden>Show all work</a></p>
<div class="cols" aria-hidden="true"><span>When, where</span><span>What I did</span><span>What it showed</span></div>
<ol class="ledger" id="ledger">{rows()}</ol>
<p class="more">Older projects are on <a href="{GH}">GitHub</a>.</p>
</div></section>
<section class="paper" id="experience" aria-labelledby="exp-h"><div class="page">
<div class="head"><h2 id="exp-h">Experience</h2><p>Three years shipping production software at Goldman Sachs, then graduate work at UIUC.</p></div>
<ol class="ledger exp">{roles()}</ol>
<p class="tools">I work mostly in {TOOLS}</p>
</div></section>
<section class="contact dark" id="contact" aria-labelledby="c-h"><div class="wrap">
<h2 id="c-h">Hiring for Summer 2027?</h2>
<p>Email me at <a class="em" href="mailto:{EMAIL}">{EMAIL}</a></p>
<div class="row">{copy_button()}<a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
</div></section>
</main>
<footer class="dark"><div class="wrap">Rohan Jain · Urbana, IL</div></footer>'''

open(sys.argv[1], "w").write(doc10("Rohan Jain · C2", "family=Source+Serif+4:opsz,wght@8..60,400;8..60,500&family=Schibsted+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;600", css, body))
