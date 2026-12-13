# Q1 · Quiet light. Usage: python3 q1.py out.html
# One thing to look at per screen. Light page, green ink, one faint set of contours.
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "round10"))
from r10 import *  # noqa

def projects():
    out = ""
    for p in ENTRIES:
        head = p["lead"] if p["kind"] == "result" else p["tested"].split(", from")[0].rstrip(".") + "."
        if p["kind"] == "result":
            desc = f'<p class="desc">{E(p["tested"])}</p>' + (f'<p class="desc">{E(p["rest"])}</p>' if p["rest"] else "")
        else:
            desc = f'<p class="desc">{E(p["rest"])}</p>'
        where = "LREC-COLING 2024" if p["art"] == "paper" else p["where"]
        fig = f'<figure class="fig">{eros_nums()}</figure>' if p["art"] == "paper" else f'<figure class="fig">{art10(p["art"])}<figcaption>{E(CAPTION[p["art"]])}</figcaption></figure>'
        out += f'''<article class="proj" id="p-{p["slug"]}" data-key="{p["slug"]}" data-tracks="{" ".join(p["tracks"])}">
<div class="tx"><h3>{E(p["name"])}</h3><p class="meta">{E(where)} · {E(p["when"])}</p>
<p class="head">{E(head)}</p>{desc}<p class="part">My part: {E(p["role"])}</p>{links10(p)}</div>{fig}</article>'''
    return out

def roles():
    return "".join(f'<li><span class="d">{E(r["dates"])}</span><div><p class="o"><strong>{E(r["org"])}</strong> · {E(r["title"])}</p><p class="pt">{E(r["points"][0])}</p></div></li>' for r in ROLES10)

def filt():
    b = "".join(f'<button type="button" data-track="{k}" aria-pressed="{str(k=="all").lower()}">{v}</button>' for k, v in [("all", "All")] + TRACKS)
    return f'<div class="filter" role="group" aria-label="Show projects for one track" data-filter="work">{b}</div>'

css = r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:#f2f5f2;color:#1d211f;font:400 18px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
::selection{background:color-mix(in oklab,var(--ground) 18%,white)}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:4px}
a:hover{color:var(--ground)}
:focus-visible{outline:2px solid var(--ground);outline-offset:4px}
p,li{text-wrap:pretty}h1,h2,h3{text-wrap:balance}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.wrap{max-width:1120px;margin:0 auto;padding:0 40px}
nav.top{display:flex;align-items:center;justify-content:space-between;gap:24px;height:76px}
nav.top a{text-decoration:none;font-weight:500}
nav.top .me{font-weight:600}
nav.top .r{display:flex;gap:28px}
nav.top .r a{color:#555b57;padding:12px 0}nav.top .r a:hover{color:var(--ground)}
.hero{position:relative;overflow:hidden;padding:10vh 0 14vh;isolation:isolate}
.hero .topo{position:absolute;right:-8vw;top:0;width:70vw;max-width:1100px;height:100%;z-index:-1;color:var(--ground);-webkit-mask-image:radial-gradient(closest-side,#000 30%,transparent);mask-image:radial-gradient(closest-side,#000 30%,transparent)}
h1{margin:0;max-width:18ch;font:400 clamp(38px,4.9vw,66px)/1.12 "Newsreader",Georgia,serif;letter-spacing:-.015em;color:#1d211f}
h1 b{font-weight:500;color:var(--ground)}
h1 img{display:inline-block;width:1.5em;height:1.05em;border-radius:999px;object-fit:cover;object-position:50% 34%;vertical-align:-.12em;margin:0 .08em}
.sub{margin:32px 0 0;max-width:46ch;color:#555b57;font-size:19px}
.avail{margin:40px 0 0;font-weight:600}
.cta{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin-top:20px}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:50px;padding:0 24px;background:var(--ground);color:#fff;text-decoration:none;font-weight:600;border-radius:999px}
.btn:hover{color:#fff;background:color-mix(in oklab,var(--ground) 85%,black)}
.cta a:not(.btn){font-weight:500;padding:12px 0}
section{padding:96px 0}
h2{margin:0;font:400 clamp(34px,3.4vw,46px)/1.1 "Newsreader",serif}
.shead{display:flex;justify-content:space-between;align-items:baseline;gap:16px 32px;flex-wrap:wrap;margin-bottom:24px}
.filter{display:flex;flex-wrap:wrap;gap:4px 22px}
.filter button{background:none;border:0;padding:10px 0;min-height:44px;font:500 16px "Atkinson Hyperlegible Next",sans-serif;color:#6a706c;cursor:pointer;border-bottom:2px solid transparent}
.filter button:hover{color:var(--ground)}
.filter button[aria-pressed=true]{color:var(--ground);border-bottom-color:var(--ground)}
.count{margin:0;font-size:15px;color:#6a706c}.count a{margin-left:8px;color:var(--ground)}
.proj{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:72px;align-items:start;padding:72px 0;scroll-margin-top:24px}
.proj+.proj{border-top:1px solid #e3e2da}
.proj[hidden]{display:none}
h3{margin:0;font:600 20px/1.3 "Atkinson Hyperlegible Next",sans-serif}
.meta{margin:2px 0 0;font-size:15px;color:#6a706c}
.head{margin:22px 0 0;max-width:30ch;font:400 clamp(25px,2.3vw,31px)/1.28 "Newsreader",serif;color:var(--ground)}
.desc{margin:16px 0 0;max-width:58ch;color:#3f4542}
.part{margin:14px 0 0;max-width:58ch;font-size:16px;color:#6a706c}
.links{display:flex;flex-wrap:wrap;gap:0 24px;margin:20px 0 0;font-weight:600}
.links a{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.links a.go{color:var(--ground)}
.fig{margin:6px 0 0;color:var(--ground)}
.fig svg{display:block;width:100%;height:auto;overflow:visible;font-family:"Atkinson Hyperlegible Next",sans-serif}
.fig figcaption{text-wrap:balance;margin-top:12px;font-size:14px;color:#6a706c}
.nums{display:flex;flex-direction:column;gap:22px}
.nums dl{display:flex;gap:36px;margin:0}
.nums dt{font-size:14px;color:#6a706c}.nums dd{margin:0;font:400 46px/1.05 "Newsreader",serif;color:var(--ground);font-variant-numeric:tabular-nums}
.more{margin:24px 0 0;color:#6a706c}
ol.exp{list-style:none;margin:32px 0 0;padding:0}
ol.exp li{display:grid;grid-template-columns:200px minmax(0,1fr);gap:32px;padding:22px 0;border-top:1px solid #e3e2da}
ol.exp .d{color:#6a706c;font-variant-numeric:tabular-nums;font-size:16px;padding-top:2px}
ol.exp p{margin:0}.o strong{font-weight:600}.pt{margin-top:4px!important;color:#555b57;font-size:16px;max-width:62ch}
.tools{margin:28px 0 0;color:#6a706c}
.contact{padding:120px 0 140px}
.contact h2{max-width:16ch}
.contact .cta{margin-top:32px}
.copy{min-height:50px;padding:0 20px;background:none;border:1px solid #c9c8bf;border-radius:999px;font:600 16px "Atkinson Hyperlegible Next",sans-serif;color:#1d211f;cursor:pointer}
.copy:hover{border-color:var(--ground);color:var(--ground)}
footer{padding:28px 0 48px;color:#6a706c;font-size:15px;border-top:1px solid #e3e2da}
@media (max-width:860px){
 .wrap{padding:0 22px}
 nav.top{height:64px}nav.top .r{gap:18px}
 .hero{padding:9vh 0 12vh}
 .hero .topo{width:140vw;right:-70vw}
 .sub{font-size:18px}
 section{padding:64px 0}
 .proj{grid-template-columns:1fr;gap:28px;padding:52px 0}
 .fig{max-width:360px}
 ol.exp li{grid-template-columns:1fr;gap:4px}
 .contact{padding:80px 0 96px}
}
@media (max-width:420px){nav.top .r a:nth-child(2){display:none}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
'''

body = f'''<div class="wrap"><nav class="top" aria-label="Main"><a class="me" href="#top">Rohan Jain</a><span class="r"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></span></nav></div>
<header class="hero" id="top">{contour_svg("currentColor", 0.16, w=1100, h=800, levels=16, cell=11, seed=5)}<div class="wrap">
<h1><b>Rohan Jain</b> <img src="img/rohan-face.jpg" alt="" width="480" height="480"> builds AI systems and tests whether they still work on real data, not just on the benchmark.</h1>
<p class="sub">{E(SUB)}</p>
<p class="avail">Open to Summer 2027 internships in AI engineering, ML and software engineering.</p>
<p class="trackline" data-trackline hidden><a href="#work"></a></p>
<div class="cta"><a class="btn" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
</div></header>
<main>
<section id="work" aria-labelledby="work-h"><div class="wrap">
<div class="shead"><h2 id="work-h">Work</h2>{filt()}</div>
<p class="count"><span data-count aria-live="polite">Showing all {total()} projects</span><a href="#" data-reset hidden>Show all</a></p>
{projects()}
<p class="more">Older projects are on <a href="{GH}">GitHub</a>.</p>
</div></section>
<section id="experience" aria-labelledby="exp-h"><div class="wrap">
<h2 id="exp-h">Experience</h2>
<ol class="exp">{roles()}</ol>
<p class="tools">I work mostly in {TOOLS}</p>
</div></section>
<section class="contact" id="contact" aria-labelledby="c-h"><div class="wrap">
<h2 id="c-h">Hiring for Summer 2027?</h2>
<div class="cta"><a class="btn" href="mailto:{EMAIL}">Email me</a>{copy_button()}<a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
</div></section>
</main>
<footer><div class="wrap">Rohan Jain · Urbana, IL</div></footer>'''

open(sys.argv[1], "w").write(doc10("Rohan Jain · Q1 quiet light", "family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Atkinson+Hyperlegible+Next:wght@400;500;600", css, body))
