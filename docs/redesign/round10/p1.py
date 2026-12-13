# P1 · Preprint. Usage: python3 p1.py out.html
# The page reads as a short research preprint: title block, abstract, a results table,
# numbered sections with figures, an experience table and references. Pages sit on a
# green desk with contour lines, so the colour carries the page, not just the links.
import sys
from r10 import *

FIG = {}  # figure numbers in reading order

def table1():
    rows = ""
    for p in ENTRIES:
        if p["kind"] == "result":
            res = E(p["lead"]) + ((" " + E(p["rest"])) if p["art"] == "grid45" else "") if p["art"] != "swap" else "Position bias mainly in older small models (Llama 3.1 8B, Mistral 7B); only a reviewer stronger than the judge reliably helped."
        else:
            res = '<span class="st">Results not public yet.</span> Method in <a href="#s-railtec">§2.3</a>.' if p["slug"] == "railtec" else '<span class="st">No public results yet.</span> Ground-truth set built before the features.'
        where = "LREC-COLING, Torino" if p["art"] == "paper" else p["where"]
        when = p["when"]
        rows += f'<tr data-key="{p["slug"]}" data-tracks="{" ".join(p["tracks"])}"><th scope="row"><a href="#s-{p["slug"]}">{E(p["name"].split(":")[0])}</a></th><td class="w">{E(where)}<span>{E(when)}</span></td><td>{res}</td></tr>'
    return f'''<figure class="tab" id="t1"><figcaption><b>Table 1:</b> Each project, where it was done, and what it showed. Names link to the section.</figcaption>
<table><thead><tr><th scope="col">Project</th><th scope="col">Where, when</th><th scope="col">Result</th></tr></thead><tbody>{rows}</tbody></table></figure>'''

def sections():
    out = ""; n = 0
    for i, p in enumerate(ENTRIES, 1):
        if p["art"] == "paper":
            fig = f'<figure class="fig nums-fig">{eros_nums()}<figcaption><b>Figure {i}:</b> PD-Sum, the dataset we built, and our extractor\'s score.</figcaption></figure>'
        else:
            fig = f'<figure class="fig">{art10(p["art"])}<figcaption><b>Figure {i}:</b> {E(CAPTION[p["art"]])}</figcaption></figure>'
        where = "LREC-COLING 2024, Torino" if p["art"] == "paper" else p["where"]
        if p["kind"] == "result":
            res = f'<p><b class="rh">Result.</b> <span class="lead">{E(p["lead"])}</span>{(" " + E(p["rest"])) if p["rest"] else ""}</p>'
        else:
            res = f'<p><b class="rh">{"Status" if p["slug"] == "railtec" else "How it is checked"}.</b> {E(p["rest"])}</p>'
        cite = ' <a class="cite" href="#r1">[1]</a>' if p["art"] == "paper" else ""
        out += f'''<section class="sub" id="s-{p["slug"]}" data-key="{p["slug"]}" data-tracks="{" ".join(p["tracks"])}" aria-labelledby="h-{p["slug"]}">
<h3 id="h-{p["slug"]}"><span class="no">2.{i}</span> {E(p["name"])}{cite}</h3>
<p class="meta">{E(where)} · {E(p["when"])} · {E(tracks_text(p))}</p>
<div class="sb"><div class="tx">
<p><b class="rh">Setup.</b> {E(p["tested"])}</p>
{res}
<p><b class="rh">My part.</b> {E(p["role"])}</p>
{links10(p)}</div>
{fig}</div>
</section>'''
    return out

def table2():
    rows = ""
    for r in ROLES10:
        pts = "".join(f"<li>{E(x)}</li>" for x in r["points"])
        rows += f'<tr><td class="w">{E(r["dates"])}</td><th scope="row">{E(r["org"])}<span>{E(r["title"])}</span></th><td><ul>{pts}</ul></td></tr>'
    return f'''<figure class="tab exp"><figcaption><b>Table 2:</b> Education and work, newest first.</figcaption>
<table><thead><tr><th scope="col">When</th><th scope="col">Where, role</th><th scope="col">What I did</th></tr></thead><tbody>{rows}</tbody></table></figure>'''

def refs():
    items = [
        ("r1", f'{E(EROS_CITE)} <a href="{PAPER}">ACL Anthology {ICON_EXT}</a> <a href="{ARXIV}">arXiv:2403.00141 {ICON_EXT}</a>'),
        ("r2", f'Word Before the Verdict. CS 546 team project, UIUC, 2026. Evaluation harness. <a href="{WBV["code"]}">GitHub {ICON_EXT}</a>'),
        ("r3", f'Binocular. CS 444 team project with Kinjalk Parth and Yashwin Agrawal, UIUC, 2026. <a href="{BINO["code"]}">GitHub {ICON_EXT}</a>'),
        ("r4", f'Expense extractor. Personal project, 2026. <a href="{EXP["code"]}">GitHub {ICON_EXT}</a>'),
        ("r5", f'Other projects. <a href="{GH}">github.com/rohanj-02 {ICON_EXT}</a> · <a href="{LI}">LinkedIn {ICON_EXT}</a>'),
    ]
    return "".join(f'<li id="{k}">{v}</li>' for k, v in items)

css = r'''
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--ground);color:var(--ink);font:400 19px/1.55 "STIX Two Text",Georgia,serif;-webkit-font-smoothing:antialiased;font-variant-numeric:lining-nums}
::selection{background:color-mix(in oklab,var(--ground) 22%,white)}
a{color:var(--ground);text-underline-offset:3px;text-decoration-thickness:1px}
a:hover{text-decoration-thickness:2px}
:focus-visible{outline:3px solid var(--metal);outline-offset:3px}
.sheet :focus-visible{outline-color:var(--ground)}
p,li{text-wrap:pretty}h1,h2,h3{text-wrap:balance}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skip{position:absolute;left:16px;top:-60px;z-index:60;background:var(--metal);color:var(--ground);padding:12px 16px;font-weight:700}
.skip:focus{top:8px}
.desk{position:relative;isolation:isolate;padding:40px 24px 64px}
.desk>.topo{color:var(--metal);position:absolute;left:0;top:0;width:100%;height:1100px;z-index:-1;-webkit-mask-image:linear-gradient(#000 40%,transparent);mask-image:linear-gradient(#000 40%,transparent)}
/* viewer bar */
.vbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:8px 26px;padding:0 28px;min-height:56px;background:color-mix(in oklab,var(--ground) 86%,black);color:var(--on);font:600 16px/1 "Atkinson Hyperlegible Next",system-ui,sans-serif;border-bottom:1px solid color-mix(in oklab,var(--metal) 35%,transparent)}
.vbar a{display:inline-flex;align-items:center;min-height:44px;color:var(--on2);text-decoration:none;border-bottom:2px solid transparent}
.vbar a:hover{color:var(--on)}
.vbar a[aria-current]{color:var(--on);border-bottom-color:var(--metal)}
.vbar .file{color:var(--on);margin-right:auto;font-weight:700}
.vbar .file span{color:var(--on2);font-weight:400}
.vbar .links{display:flex;gap:0 22px}
.vbar .mail{background:var(--metal);color:var(--ground);padding:0 16px;border:0;border-radius:2px}
.vbar .mail:hover{color:var(--ground);filter:brightness(1.1)}
/* pages */
.sheet{position:relative;max-width:1000px;margin:0 auto 28px;background:#fdfdfb;color:var(--ink);padding:60px 104px 64px;box-shadow:0 1px 2px rgba(0,0,0,.25),0 24px 60px rgba(0,0,0,.35)}
.folio{margin:48px 0 0;text-align:center;font-size:16px;color:var(--ink2)}
.stamp{position:absolute;left:30px;top:60px;height:820px;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font:400 17px/1.3 "STIX Two Text",serif;letter-spacing:.02em;color:var(--g3);white-space:nowrap}
.stamp b{color:var(--ground);font-weight:700}
header.title{text-align:center}
h1{margin:0 auto;max-width:30ch;font:700 clamp(32px,3.2vw,42px)/1.15 "STIX Two Text",serif;color:var(--ink);letter-spacing:-.005em}
.byline{display:flex;justify-content:center;align-items:center;gap:22px;margin:24px auto 0;text-align:left}
.byline .crop{flex:none;width:120px;height:150px;overflow:hidden}
.byline img{display:block;width:100%;height:100%;object-fit:cover;transform:scale(1.9);transform-origin:56% 55%}
.author{margin:0;font:400 28px/1.15 "STIX Two Text",serif;font-variant:small-caps;letter-spacing:.02em;color:var(--ink)}
.author sup{font-size:.55em;letter-spacing:0;font-variant:normal;color:var(--ground)}
.affil{margin:6px 0 0;font-size:17px;line-height:1.45;color:var(--ink2)}
.affil sup{color:var(--ground)}
.contact{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 22px;margin:12px 0 0;font:600 17px/1 "Atkinson Hyperlegible Next",system-ui,sans-serif}
.contact a{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.contact .mail{background:var(--ground);color:#fff;padding:0 18px;border-radius:2px;text-decoration:none}
.contact .mail:hover{filter:brightness(1.25)}
.copy{min-height:44px;padding:0 14px;background:#fff;color:var(--ground);border:1px solid var(--ground);border-radius:2px;font:600 16px "Atkinson Hyperlegible Next",system-ui,sans-serif;cursor:pointer}
.copy:hover{background:color-mix(in oklab,var(--ground) 8%,white)}
.trackline{margin:12px 0 0;text-align:center;font-weight:700}
.abstract{max-width:640px;margin:44px auto 0}
.abstract h2{margin:0 0 8px;text-align:center;font:700 19px/1.2 "STIX Two Text",serif}
.abstract p{margin:0}
.avail{margin:16px 0 0;text-align:center;font-weight:700;font-size:20px;color:var(--ground)}
.kw{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:22px 0 0;padding-top:14px;border-top:1px solid var(--line)}
.kw .k{font-weight:700;font-style:italic;margin-right:4px}
.kwb{display:contents}
.kwb button{min-height:40px;padding:0 12px;background:#fff;color:var(--ink);border:1px solid color-mix(in oklab,var(--ink) 45%,transparent);border-radius:3px;font:400 17px "STIX Two Text",serif;cursor:pointer}
.kwb button .n{color:var(--ink2);font-size:15px}
.kwb button:hover:not([aria-pressed=true]){border-color:var(--ground);color:var(--ground)}
.kwb button[aria-pressed=true]{background:var(--ground);border-color:var(--ground);color:#fff}
.kwb button[aria-pressed=true] .n{color:color-mix(in oklab,#fff 75%,var(--ground))}
.count{width:100%;margin:4px 0 0;font-size:16px;color:var(--ink2)}
.count a{margin-left:8px;font-weight:700}
/* booktabs tables */
.tab{margin:40px 0 0}
.kw+.tab{margin-top:14px}
[id]{scroll-margin-top:72px}
.tab figcaption{margin-bottom:10px;font-size:17px;color:var(--ink)}
table{width:100%;border-collapse:collapse;font-size:17px;line-height:1.45}
thead th{text-align:left;font-weight:700;padding:8px 14px 8px 0;border-top:2px solid var(--ink);border-bottom:1px solid var(--ink)}
tbody th,tbody td{text-align:left;vertical-align:top;padding:12px 14px 12px 0;font-weight:400}
tbody tr:last-child>*{border-bottom:2px solid var(--ink)}
tbody th{font-weight:700;width:24%}
tbody th a{color:var(--ink);text-decoration-color:color-mix(in oklab,var(--ground) 60%,transparent)}
tbody th a:hover{color:var(--ground)}
td.w{width:20%;color:var(--ink2)}td.w span{display:block;font-size:15px}
tr[hidden],section[hidden]{display:none}
.st{font-style:italic;color:var(--ink2)}
.fn{margin:36px 0 0;padding-top:10px;border-top:1px solid var(--ink2);width:40%;min-width:280px;font-size:15px;color:var(--ink2)}
.fn p{margin:0}
/* sections */
h2.sec{margin:0;font:700 32px/1.2 "STIX Two Text",serif}
h2.sec .no{margin-right:14px}
.sub{margin:44px 0 0;scroll-margin-top:76px}
h3{margin:0;font:700 22px/1.3 "STIX Two Text",serif}
h3 .no{margin-right:12px}
.cite{font-weight:400;text-decoration:none}
.meta{margin:2px 0 14px;font-style:italic;color:var(--ink2)}
.sub p{margin:10px 0 0;max-width:62ch}
.rh{font-weight:700}
.lead{background:linear-gradient(transparent 62%,color-mix(in oklab,var(--metal) 45%,transparent) 62%)}
.sb{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:44px;align-items:start}
.sb .tx>p:first-child{margin-top:0}
.fig{margin:4px 0 0;color:var(--ground)}
.fig svg{display:block;width:100%;height:auto;overflow:visible;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}
.fig figcaption{margin-top:10px;font-size:16px;line-height:1.4;color:var(--ink)}
.nums{display:flex;flex-wrap:wrap;gap:12px 28px}
.nums dl{display:flex;gap:24px;margin:0}
.nums dt{font-size:15px;color:var(--ink2)}.nums dd{margin:0;font:700 34px/1.1 "STIX Two Text",serif;color:var(--ground);font-variant-numeric:tabular-nums}
.sub .links{display:flex;flex-wrap:wrap;gap:0 22px;margin:8px 0 0;font:600 17px/1 "Atkinson Hyperlegible Next",system-ui,sans-serif}
.sub .links a{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.exp ul{margin:0;padding-left:18px}.exp li+li{margin-top:4px}
.exp tbody th{width:30%}.exp tbody th span{display:block;font-weight:400;font-style:italic;color:var(--ink2)}
.exp td.w{width:17%}
.tools{margin:22px 0 0}
ol.refs{margin:16px 0 0;padding:0;list-style:none;counter-reset:r}
ol.refs li{counter-increment:r;position:relative;padding-left:42px;margin-top:12px;font-size:17px;line-height:1.5}
ol.refs li::before{content:"[" counter(r) "]";position:absolute;left:0;color:var(--ink2)}
ol.refs li:target{background:color-mix(in oklab,var(--metal) 30%,transparent)}
ol.refs a{white-space:nowrap}
.corr{margin:44px 0 0;padding:26px 30px;border:1px solid var(--ink);text-align:center}
.corr h2{margin:0;font:700 26px/1.2 "STIX Two Text",serif}
.corr p{margin:8px 0 0}
.corr .em{font-size:24px}
.corr .contact{margin-top:14px}
@media (max-width:900px){
 .sheet{padding:64px 48px 48px 72px}
 .stamp{left:20px}
 .sb{grid-template-columns:1fr;gap:18px}
 .fig{max-width:380px;order:-1}
}
@media (max-width:640px){
 body{font-size:18px}
 .desk{padding:10px 8px 32px}
 .vbar{padding:0 12px;gap:0 14px;font-size:15px}
 .vbar .file span{display:none}
 .vbar .links{gap:0 14px}
 .vbar .mail{padding:0 12px}
 .vbar .hide-s{display:none}
 .sheet{padding:28px 20px 28px;margin-bottom:12px}
 .stamp{position:static;height:auto;writing-mode:horizontal-tb;transform:none;display:block;white-space:normal;text-align:center;font-size:15px;line-height:1.4;margin:0 0 22px;padding-bottom:12px;border-bottom:1px solid var(--line)}
 h1{font-size:29px}
 .byline{gap:14px;margin-top:22px}
 .byline .crop{width:88px;height:110px}
 .author{font-size:24px}
 .affil{font-size:15px}
 .contact{gap:4px 16px;margin-top:16px}
 .avail{display:none}
 .abstract{margin-top:30px}
 table,thead,tbody,tr,th,td{display:block;width:auto!important}
 thead{position:absolute;width:1px!important;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
 tbody tr{padding:12px 0;border-bottom:1px solid color-mix(in oklab,var(--ink) 35%,transparent)}
 tbody tr:last-child{border-bottom:2px solid var(--ink)}
 tbody tr:last-child>*{border-bottom:0}
 tbody th,tbody td{padding:0}
 td.w{margin:2px 0 4px}td.w span{display:inline;margin-left:6px}
 .tab table{border-top:2px solid var(--ink)}
 .corr{padding:20px 14px}
 .corr .em{font-size:19px;overflow-wrap:anywhere}
 ol.refs a{white-space:normal}
}
@media (max-width:359px){.vbar .file{font-size:0}.vbar .file::before{content:"RJ";font-size:16px}.vbar .links{gap:0 10px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
'''

stamp = '<b>Open to Summer 2027 internships</b>&nbsp;·&nbsp;AI engineering, ML and software engineering · Urbana, IL · December 2026'

body = f'''<a class="skip" href="#work">Skip to work</a>
<nav class="vbar" aria-label="Sections" data-spy><a class="file" href="#top">Rohan Jain</a><span class="links"><a href="#abstract" class="hide-s">Abstract</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact" class="hide-s">Contact</a></span><a class="mail" href="mailto:{EMAIL}">Email me</a></nav>
<div class="desk">{contour_svg("currentColor", 0.22, w=1440, h=1100, levels=16, cell=12, seed=7)}
<article class="sheet" id="top" aria-labelledby="title">
<p class="stamp">{stamp}</p>
<header class="title">
<h1 id="title">Testing whether AI systems still work on real data, not just on the benchmark</h1>
<div class="byline"><div class="crop"><img src="{PORTRAIT}" alt="Rohan Jain" width="1200" height="1600" decoding="async"></div><div>
<p class="author">Rohan Jain<sup>1,2</sup></p>
<p class="affil"><sup>1</sup>University of Illinois Urbana-Champaign, MCS (AI systems), graduating May 2028<br><sup>2</sup>Previously Software Engineer II, Goldman Sachs, 2023 to 2026</p>
</div></div>
<p class="avail">Open to Summer 2027 internships · AI engineering, ML and software engineering</p>
<p class="contact"><a class="mail" href="mailto:{EMAIL}">Email me</a>{copy_button()}<a href="{LI}">LinkedIn {ICON_EXT}</a><a href="{GH}">GitHub {ICON_EXT}</a></p>
<p class="trackline" data-trackline hidden><a href="#work"></a></p>
</header>
<div class="kw"><span class="k">Keywords:</span><span class="kwb">{filter_buttons("work", "kwb").replace('<div class="kwb"', '<span class="kwb"').replace('</div>', '</span>')}</span><p class="count"><span data-count aria-live="polite">Showing all {total()} projects</span><a href="#" data-reset hidden>Show all</a></p></div>
{table1()}
<section class="abstract" id="abstract" aria-labelledby="abs-h"><h2 id="abs-h">Abstract</h2>
<p>{E(SUB)} Table 1 lists each project and what it showed; Section 2 gives the setup, result and my part for each, and Section 3 lists education and work.</p>

</section>
<p class="folio">1</p>
</article>
<article class="sheet" id="work" aria-labelledby="work-h">
<h2 class="sec" id="work-h"><span class="no">2</span>Work</h2>
{sections()}
<p class="folio">2</p>
</article>
<article class="sheet" id="experience" aria-labelledby="exp-h">
<h2 class="sec" id="exp-h"><span class="no">3</span>Experience</h2>
{table2()}
<p class="tools">I work mostly in {TOOLS}</p>
<h2 class="sec" style="margin-top:48px">References</h2>
<ol class="refs">{refs()}</ol>
<section class="corr" id="contact" aria-labelledby="corr-h"><h2 id="corr-h">Hiring for Summer 2027?</h2><p>Email me at <a class="em" href="mailto:{EMAIL}">{EMAIL}</a></p><p class="contact">{copy_button()}<a href="{LI}">LinkedIn {ICON_EXT}</a><a href="{GH}">GitHub {ICON_EXT}</a></p></section>
<p class="folio">3</p>
</article>
</div>'''

open(sys.argv[1], "w").write(doc10("Rohan Jain · P1 preprint", "family=STIX+Two+Text:ital,wght@0,400..700;1,400..700&family=Atkinson+Hyperlegible+Next:wght@400;600;700", css, body))
