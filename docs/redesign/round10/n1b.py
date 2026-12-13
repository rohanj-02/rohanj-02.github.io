# N1b · Field book, new cover. Usage: python3 n1b.py out.html
# Keeps N1's ledger; replaces the name-and-photo hero with the book's own label plate
# and a contents list of findings, and applies the N1 critique fixes.
import sys
from r10 import *

def cloth(uid):
    deb = contour_svg("#000", 0.5, w=1440, h=900, levels=18, cell=10, seed=11)
    hi = contour_svg("#fff", 0.11, w=1440, h=900, levels=18, cell=10, seed=11).replace('class="topo"', 'class="topo hi"')
    weave = f'<svg class="weave" aria-hidden="true"><filter id="{uid}"><feTurbulence type="fractalNoise" baseFrequency=".9 .06" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#{uid})"/></svg>'
    return weave + deb + hi

def contents():
    out = ""
    for p in ENTRIES:
        line = f'<span class="cl-find">{E(p["lead"])}</span>' if p["kind"] == "result" else ""
        when = "2024" if p is ENTRIES[-1] else p["when"]
        out += f'<li><a href="#p-{p["slug"]}"><span class="cl-row"><span class="cl-name">{E(p["name"].split(":")[0])}</span><span class="cl-dots" aria-hidden="true"></span><span class="cl-when">{E(when)}</span></span>{line}</a></li>'
    return out

def rows():
    out = ""
    for p in ENTRIES:
        if p["kind"] == "result":
            show = f'<p class="lab">What it showed</p><p class="showed">{E(p["lead"])}</p>' + (f'<p class="rest">{E(p["rest"])}</p>' if p["rest"] else "")
        else:
            show = f'<p class="lab">{p["status_label"]}</p><p class="rest">{E(p["rest"])}</p>'
        if p["art"] == "paper":
            fig = f'<figure class="art wide">{eros_nums()}</figure>'
        else:
            fig = f'<figure class="art">{art10(p["art"])}<figcaption>{E(CAPTION[p["art"]])}</figcaption></figure>'
        where = "LREC-COLING 2024, Torino" if p["art"] == "paper" else p["where"]
        out += f'''<li id="p-{p["slug"]}" data-key="{p["slug"]}" data-tracks="{" ".join(p["tracks"])}">
<div class="c-when"><span class="d">{E(p["when"])}</span><span>{E(where)}</span><span class="trk">{E(tracks_text(p))}</span></div>
<div class="c-what"><h3>{E(p["name"])}</h3><p class="part"><strong>My part:</strong> {E(p["role"])}</p><p class="lab">{p["tested_label"]}</p><p>{E(p["tested"])}</p></div>
<div class="c-show">{show}{fig}{links10(p)}</div></li>'''
    return out

def roles():
    out = ""
    for r in ROLES10:
        pts = "".join(f"<li>{E(x)}</li>" for x in r["points"])
        out += f'<li><div class="c-when"><span class="d">{E(r["dates"])}</span></div><div class="c-what"><h3>{E(r["org"])}</h3><p class="part">{E(r["title"])}</p></div><div class="c-show"><ul>{pts}</ul></div></li>'
    return out

css = r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--ground);color:var(--ink);font:400 18px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
::selection{background:var(--metal);color:var(--ground)}
a{color:inherit;text-underline-offset:3px;text-decoration-thickness:1px}
a:hover{text-decoration-thickness:2px}
:focus-visible{outline:3px solid var(--metal);outline-offset:3px}
.paper :focus-visible{outline-color:var(--ground)}
p,li{text-wrap:pretty}h1,h2,h3{text-wrap:balance}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skip{position:absolute;left:16px;top:-60px;z-index:60;background:var(--metal);color:var(--ground);padding:12px 16px;font-weight:700}
.skip:focus{top:8px}
/* one nav, at the top */
.sbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:8px 28px;padding:0 32px;min-height:60px;background:var(--ground);color:var(--on);border-bottom:1px solid color-mix(in oklab,var(--metal) 40%,transparent)}
.sbar a{display:inline-flex;align-items:center;min-height:44px;color:var(--on2);text-decoration:none;font-weight:700;font-size:16px;border-bottom:2px solid transparent}
.sbar a:hover{color:var(--on)}
.sbar .sb-name{font:400 22px/1 "Gloock",serif;color:var(--metal);margin-right:auto;border-bottom:0!important}
.sbar .sb-name .s{display:none}
.sbar .sb-links{display:flex;gap:0 24px}
.sbar a[aria-current]{color:var(--on);border-bottom-color:var(--metal)}
.sbar .sb-mail{color:var(--ground);background:var(--metal);padding:0 16px;border-radius:2px;border:0}
.sbar .sb-mail:hover{color:var(--ground);filter:brightness(1.1)}
/* cover */
.cover{position:relative;overflow:hidden;background:var(--ground);color:var(--on);isolation:isolate}
.cover .topo,.cover .weave,.back .topo,.back .weave{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.cover .topo.hi,.back .topo.hi{transform:translate(1px,1px)}
.fillet{position:relative;margin:20px;border:1px solid color-mix(in oklab,var(--metal) 70%,transparent);outline:1px solid color-mix(in oklab,var(--metal) 35%,transparent);outline-offset:6px}
.spread{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:56px;align-items:start;max-width:1320px;margin:0 auto;padding:48px 56px 64px}
.plate{position:relative;background:color-mix(in oklab,var(--ground) 80%,black);border:1px solid var(--metal);outline:1px solid color-mix(in oklab,var(--metal) 60%,transparent);outline-offset:5px;padding:12px 36px 28px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 20px 50px rgba(0,0,0,.35)}
.field{display:grid;grid-template-columns:112px minmax(0,1fr);gap:16px;align-items:baseline;padding:14px 0;border-bottom:1px solid color-mix(in oklab,var(--metal) 32%,transparent)}
.field:last-child{border-bottom:0}
@media (max-width:640px){.plate .field{border-bottom:1px solid color-mix(in oklab,var(--metal) 32%,transparent)}.plate .f-now{border-bottom:0}}
.fl{font:700 13px/1.2 "Atkinson Hyperlegible Next",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--metal)}
.f-name{display:grid;grid-template-columns:112px minmax(0,1fr) auto;align-items:end}
h1{margin:0;font:400 clamp(56px,6.2vw,92px)/.95 "Gloock",serif;color:var(--metal);letter-spacing:-.01em;text-shadow:0 1px 0 rgba(0,0,0,.35),0 -1px 0 rgba(255,255,255,.1)}
.photo{position:relative;margin:4px 0 0;width:150px;transform:rotate(1.4deg);background:#f5f4ee;padding:7px;box-shadow:0 10px 24px rgba(0,0,0,.4)}
.photo .crop{overflow:hidden;aspect-ratio:4/5}
.photo img{display:block;width:100%;height:100%;object-fit:cover;transform:scale(1.9);transform-origin:56% 55%}
.photo::before,.photo::after{content:"";position:absolute;width:26px;height:26px;background:linear-gradient(135deg,var(--ink) 50%,transparent 50%);opacity:.8}
.photo::before{left:-3px;top:-3px}
.photo::after{right:-3px;bottom:-3px;transform:rotate(180deg)}
.claim{margin:0;font:400 clamp(23px,2vw,28px)/1.32 "Gloock",serif;color:var(--on);max-width:30ch}
.fv{margin:0;color:var(--on2);max-width:56ch}
.fv strong{color:var(--on)}
.status{margin:0;font-weight:700;color:var(--on);font-size:20px}
.status span{display:block;font-weight:400;font-size:17px;color:var(--on2)}
.trackline{margin:10px 0 0}.trackline a{color:var(--metal);font-weight:700}
.act{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 20px;background:var(--metal);color:var(--ground);font-weight:700;text-decoration:none;border-radius:2px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.25),0 2px 0 rgba(0,0,0,.25)}
.btn:hover{filter:brightness(1.12)}
.btn:focus-visible,.sbar .sb-mail:focus-visible{outline-color:var(--on)}
.copy{min-height:48px;padding:0 13px;background:transparent;color:var(--on);border:1px solid color-mix(in oklab,var(--metal) 70%,transparent);border-radius:2px;font:700 16px "Atkinson Hyperlegible Next",sans-serif;cursor:pointer}
.copy:hover{background:color-mix(in oklab,var(--metal) 16%,transparent)}
.act a:not(.btn){color:var(--on);font-weight:700;padding:12px 0}
.act a:not(.btn):hover{color:var(--metal)}
.contents h2{margin:6px 0 0;font:400 30px/1 "Gloock",serif;color:var(--metal);padding-bottom:14px;border-bottom:3px double color-mix(in oklab,var(--metal) 70%,transparent)}
.contents ol{list-style:none;margin:0;padding:0}
.contents li{border-bottom:1px solid color-mix(in oklab,var(--metal) 28%,transparent)}
.contents a{display:block;padding:14px 0;text-decoration:none;color:var(--on)}
.contents a:hover .cl-name{text-decoration:underline;text-decoration-color:var(--metal);text-underline-offset:4px}
.cl-row{display:flex;align-items:baseline;gap:10px}
.cl-name{font-weight:700;font-size:18px}
.cl-dots{flex:1;border-bottom:2px dotted color-mix(in oklab,var(--metal) 55%,transparent);transform:translateY(-4px);min-width:20px}
.cl-when{font:400 14px "JetBrains Mono",monospace;color:var(--on2)}
.cl-find{display:block;margin-top:4px;font-size:16px;line-height:1.45;color:var(--on2)}
.contents .note{margin:14px 0 0;font-size:15px;color:var(--on2)}
/* paper */
.paper{position:relative;background:var(--paper)}
.page{position:relative;max-width:1240px;margin:0 auto;padding:88px 56px 96px}
.page::before{content:"";position:absolute;top:0;bottom:0;left:24px;border-left:1px solid color-mix(in oklab,var(--g3) 40%,transparent)}
.head{display:flex;justify-content:space-between;align-items:end;gap:16px 32px;flex-wrap:wrap}
h2{margin:0;font:400 clamp(40px,4.4vw,60px)/1 "Gloock",serif;color:var(--ground)}
.head p{margin:0;color:var(--ink2);max-width:48ch}
.tabbar{display:flex;align-items:end;justify-content:space-between;gap:8px 24px;flex-wrap:wrap;margin-top:32px;border-bottom:3px solid var(--ground)}
.tabs{display:flex;gap:4px;flex-wrap:wrap}
.tabs button{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 16px;border:1px solid color-mix(in oklab,var(--ink) 55%,transparent);border-bottom:0;background:var(--paper2);color:var(--ink);font:700 16px "Atkinson Hyperlegible Next",sans-serif;cursor:pointer;border-radius:6px 6px 0 0}
.tabs button .n{font:400 13px "JetBrains Mono",monospace;color:var(--ink2)}
.tabs button[aria-pressed=true]{background:var(--ground);border-color:var(--ground);color:var(--on)}
.tabs button[aria-pressed=true] .n{color:var(--on2)}
.tabs button:hover:not([aria-pressed=true]){background:color-mix(in oklab,var(--paper2) 70%,var(--ink) 8%)}
.count{margin:0 0 10px;font-size:15px;color:var(--ink2)}.count a{margin-left:10px;font-weight:700;color:var(--ground)}
ol.ledger{list-style:none;margin:0;padding:0}
ol.ledger>li{display:grid;grid-template-columns:150px minmax(0,1fr) minmax(0,1.1fr);gap:36px;padding:34px 0;border-bottom:1px solid color-mix(in oklab,var(--ink) 40%,transparent);scroll-margin-top:72px}
ol.ledger>li[hidden]{display:none}
.c-when{display:flex;flex-direction:column;gap:2px;font-size:15px;line-height:1.45;color:var(--ink2)}
.c-when .d{font:600 14px/1.45 "JetBrains Mono",monospace;color:var(--ink)}
.c-when .trk{margin-top:8px;font-size:14px;color:var(--g3);font-weight:700}
h3{margin:0;font:400 30px/1.15 "Gloock",serif;color:var(--ink)}
.part{margin:8px 0 0;font-size:16px;color:var(--ink)}
.lab{margin:18px 0 4px;font:700 13px/1.2 "Atkinson Hyperlegible Next",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--g3)}
.c-show .lab{margin-top:4px}
.c-what p:not(.lab):not(.part){margin:0;max-width:60ch}
.showed{margin:0;font:400 24px/1.3 "Gloock",serif;color:var(--ground);max-width:32ch}
.rest{margin:10px 0 0;max-width:56ch}
.c-show .lab+.rest{margin-top:0}
.art{margin:20px 0 0;color:var(--ground);max-width:340px}.art svg{display:block;width:100%;height:auto;overflow:visible}
.art figcaption{margin-top:6px;font-size:14px;line-height:1.4;color:var(--ink2)}
.art.wide{max-width:none}.nums{display:flex;gap:16px 28px;flex-wrap:wrap}
.nums dl{display:flex;gap:28px;margin:0}
.nums dl+dl{padding-left:28px;border-left:1px solid var(--line)}
.nums dt{font-size:14px;color:var(--ink2)}.nums dd{margin:0;font:400 38px/1.1 "Gloock",serif;color:var(--ground);font-variant-numeric:tabular-nums}
.links{display:flex;flex-wrap:wrap;gap:0 22px;margin:14px 0 0;font-weight:700}
.links a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink)}.links a.go{color:var(--ground)}
#experience .page{padding-top:32px}
[id]{scroll-margin-top:72px}
.more{margin:28px 0 0;color:var(--ink2)}.more a{color:var(--ground);font-weight:700}
ol.ledger.exp>li{padding:24px 0}ol.exp h3{font-size:26px}ol.exp ul{margin:0;padding-left:18px}ol.exp ul li+li{margin-top:4px}
.tools{margin:28px 0 0;color:var(--ink2)}
/* back cover */
.back{position:relative;overflow:hidden;background:var(--ground);color:var(--on);isolation:isolate}
.back .fillet{display:flex;justify-content:center;padding:88px 24px}
.back .plate{max-width:720px;width:100%;text-align:left;padding:32px 40px}
.back h2{color:var(--metal);font-size:clamp(32px,3.6vw,48px)}
.back p{margin:12px 0 0;color:var(--on2)}
.back .em{display:inline-block;margin-top:14px;padding:6px 0;font:400 clamp(22px,2.8vw,34px)/1.2 "Gloock",serif;color:var(--on);text-decoration-color:var(--metal);overflow-wrap:anywhere}
.back .act{margin-top:18px}
@media (max-width:1100px){
 .spread{grid-template-columns:1fr;gap:40px;padding:48px 40px 56px}
 .f-name{align-items:start}
 .contents{max-width:720px}
}
@media (max-width:860px){
 .page{padding:64px 24px 72px}.page::before{left:10px}
 ol.ledger>li{grid-template-columns:1fr;gap:14px}
 .c-when{flex-direction:row;flex-wrap:wrap;gap:2px 14px;align-items:baseline}.c-when .trk{margin:0}
}
@media (max-width:640px){
 .sbar{padding:0 14px;gap:0 14px}.sbar .sb-name .l{display:none}.sbar .sb-name .s{display:inline}
 .sbar .sb-links{gap:0 14px}.sbar .sb-mail{padding:0 12px}
 .fillet{margin:0;border:0;outline:0}
 .cover .topo.hi,.back .topo.hi{display:none}
 .plate{outline:0}
 .tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;min-width:0;max-width:100%}
 .tabbar{min-width:0;max-width:100%}
 .tabs button{flex:none}
 .tabbar{flex-direction:column;align-items:stretch}
 .tabbar .count{order:-1;margin:0 0 6px}
 .spread{padding:22px 14px 36px;gap:32px}
 .plate{padding:4px 18px 18px}
 .field{grid-template-columns:1fr;gap:6px;padding:14px 0}
 .f-name{grid-template-columns:minmax(0,1fr) auto;gap:4px 14px}
 .f-name .fl{display:none}
 h1{font-size:50px}
 .photo{width:92px;padding:5px}.photo::before,.photo::after{width:18px;height:18px}
 .claim{font-size:23px}
 .tabs button{padding:0 11px;font-size:15px}
 h3{font-size:27px}
 .back .plate{padding:24px 20px}
 .nums dl+dl{padding-left:0;border-left:0}
 .plate{display:flex;flex-direction:column}
 .plate .f-now{order:5}
 .status span{font-size:16px}
}
@media (max-width:359px){.sbar .sb-mail{display:none}h1{font-size:42px!important}.photo{width:72px!important}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
'''

body = f'''<a class="skip" href="#work">Skip to work</a>
<nav class="sbar" aria-label="Sections" data-spy><a class="sb-name" href="#top" aria-label="Rohan Jain, top of page"><span class="l">Rohan Jain</span><span class="s">RJ</span></a><span class="sb-links"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></span><a class="sb-mail" href="mailto:{EMAIL}">Email me</a></nav>
<header class="cover" id="top">{cloth("wv1")}<div class="fillet"><div class="spread">
<div class="plate">
 <div class="field f-name"><span class="fl" aria-hidden="true"></span><h1>Rohan Jain</h1><figure class="photo"><div class="crop"><img src="{PORTRAIT}" alt="Rohan Jain" width="1200" height="1600" decoding="async"></div></figure></div>
 <div class="field"><span class="fl">What I do</span><p class="claim">{E(TAGLINE)}</p></div>
 <div class="field f-now"><span class="fl">Background</span><p class="fv">{E(SUB)}</p></div>
 <div class="field"><span class="fl">Status</span><div><p class="status">Open to Summer 2027 internships<span>AI engineering, ML and software engineering · MCS, graduating May 2028 · Urbana, IL</span></p><p class="trackline" data-trackline hidden><a href="#work"></a></p></div></div>
 <div class="field"><span class="fl">Contact</span><div class="act"><a class="btn" href="mailto:{EMAIL}">Email me</a>{copy_button()}<a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div></div>
</div>
<nav class="contents" aria-labelledby="toc-h"><h2 id="toc-h">Contents</h2><ol>{contents()}</ol><p class="note">Plus three years of production software at Goldman Sachs, under Experience.</p></nav>
</div></div></header>
<main>
<section class="paper" id="work" aria-labelledby="work-h"><div class="page">
<div class="head"><h2 id="work-h">Work, and what it showed</h2><p>Newest first. Each entry says what I tested, then what it showed, or where it stands if results aren't public yet.</p></div>
<div class="tabbar">{filter_buttons("ledger", "tabs")}<p class="count"><span data-count aria-live="polite">Showing all {total()} projects</span><a href="#" data-reset hidden>Show all</a></p></div>
<ol class="ledger" id="ledger">{rows()}</ol>
<p class="more">Older projects are on <a href="{GH}">GitHub</a>.</p>
</div></section>
<section class="paper" id="experience" aria-labelledby="exp-h"><div class="page">
<div class="head"><h2 id="exp-h">Experience</h2><p>Three years shipping production software at Goldman Sachs, then graduate work at UIUC.</p></div>
<ol class="ledger exp">{roles()}</ol>
<p class="tools">I work mostly in {TOOLS}</p>
</div></section>
</main>
<footer class="back" id="contact">{cloth("wv2")}<div class="fillet"><div class="plate">
<h2>Hiring for Summer 2027?</h2>
<p>Email me at</p>
<a class="em" href="mailto:{EMAIL}">{EMAIL}</a>
<div class="act">{copy_button()}<a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
</div></div></footer>'''

open(sys.argv[1], "w").write(doc10("Rohan Jain · N1b field book", "family=Gloock&family=Atkinson+Hyperlegible+Next:wght@400;700&family=JetBrains+Mono:wght@400;600", css, body))
