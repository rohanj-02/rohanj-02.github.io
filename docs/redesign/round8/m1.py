import sys; sys.path.insert(0,'/home/user/gen2')
from content import *
G="#1f4d3a"; INK="#1a201c"; MUT="#535c56"; LINE="#e1e6e2"
def projects():
    out=""
    for p in PROJECTS:
        code=f' <a class="sub" href="{p["code"]}">Code on GitHub</a>' if p["code"] else ""
        out+=f'''<li data-tracks="{" ".join(p["tracks"])}"><h3><a href="/projects/{p["slug"]}">{E(p["name"])}</a></h3>
<p class="meta">{E(p["when"])} · {E(p["where"])} · {", ".join(TR[t] for t in p["tracks"])}</p><p>{E(p["blurb"])}</p>
<p class="links"><a href="/projects/{p["slug"]}">Read the write-up {ICON_ARROW}</a>{code}</p></li>'''
    return out
def roles():
    out=""
    for r in ROLES:
        pts="".join(f"<li>{E(x)}</li>" for x in r["points"])
        out+=f'<li><p class="when">{E(r["dates"])}</p><div><h3>{E(r["org"])}</h3><p class="role">{E(r["title"])}</p>{"<ul>"+pts+"</ul>" if pts else ""}</div></li>'
    return out
css=f'''*{{box-sizing:border-box}}body{{margin:0;background:#fff;color:{INK};font:400 18px/1.65 "Source Sans 3",system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:{G}}}a:focus-visible,button:focus-visible{{outline:3px solid {G};outline-offset:3px;border-radius:2px}}
.topwrap{{position:relative;overflow:hidden;border-bottom:1px solid {LINE}}}.topo{{position:absolute;inset:0;width:100%;height:100%}}
.wrap{{position:relative;max-width:760px;margin:0 auto;padding:0 24px}}
nav{{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding:20px 0;font-weight:600;font-size:16px}}nav a{{color:{INK};text-decoration:none;padding:10px 0}}nav div{{display:flex;flex-wrap:wrap;gap:0 22px}}
.hero{{display:flex;flex-wrap:wrap;gap:28px;align-items:center;padding:48px 0 64px}}
.hero img{{width:132px;height:132px;border-radius:50%;object-fit:cover;object-position:50% 30%;border:4px solid #fff;box-shadow:0 0 0 1px {LINE}}}
.hero div{{flex:1 1 420px}}h1{{margin:0;font:600 44px/1.1 "Source Serif 4",Georgia,serif;letter-spacing:-0.01em}}
.tag{{margin:14px 0 0;font-size:22px;line-height:1.45}}.sub2{{margin:10px 0 0;color:{MUT}}}
.actions{{display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;margin-top:24px}}
.btn{{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 20px;border-radius:6px;background:{G};color:#fff;text-decoration:none;font-weight:600}}
.actions a:not(.btn){{font-weight:600;padding:10px 0}}
section{{padding:64px 0 8px}}h2{{margin:0 0 6px;font:600 30px/1.2 "Source Serif 4",Georgia,serif}}
.lede{{margin:0 0 24px;color:{MUT}}}
.filter{{display:flex;flex-wrap:wrap;gap:8px}}.filter button{{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid {LINE};background:#fff;color:{INK};font:600 16px "Source Sans 3",sans-serif;cursor:pointer}}
.filter button[aria-pressed=true]{{background:{G};border-color:{G};color:#fff}}.count{{margin:12px 0 0;font-size:16px;color:{MUT}}}
ol.proj{{list-style:none;margin:8px 0 0;padding:0}}ol.proj>li{{padding:28px 0;border-bottom:1px solid {LINE}}}ol.proj>li[hidden]{{display:none}}
h3{{margin:0;font:600 23px/1.3 "Source Serif 4",Georgia,serif}}h3 a{{color:{INK};text-decoration:none}}h3 a:hover{{text-decoration:underline}}
.meta{{margin:4px 0 10px;font-size:16px;color:{MUT}}}ol.proj p{{margin-top:0;margin-bottom:0}}
.links{{margin-top:12px!important;display:flex;flex-wrap:wrap;gap:4px 24px;font-weight:600}}.links a{{display:inline-flex;align-items:center;gap:6px;min-height:44px}}
.more{{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:16px;font-weight:600}}
ol.tl{{list-style:none;margin:16px 0 0;padding:0;border-left:2px solid {G}}}ol.tl>li{{position:relative;padding:0 0 32px 28px}}
ol.tl>li::before{{content:"";position:absolute;left:-8px;top:8px;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid {G}}}
.when{{margin:0;font-size:15px;font-weight:600;color:{G}}}.role{{margin:2px 0 0;color:{MUT}}}ol.tl ul{{margin:8px 0 0;padding-left:20px}}ol.tl ul li{{margin-top:4px}}
.tools{{margin:8px 0 0;color:{MUT}}}
.paper h3{{font-size:21px}}.cite{{margin:6px 0 10px;color:{MUT};font-size:16px}}
footer{{margin-top:72px;border-top:1px solid {LINE};padding:48px 0 64px}}footer h2{{margin-bottom:8px}}
section>*,ol.rows>li>*,main>*{{min-width:0;overflow-wrap:anywhere}}
@media (max-width:560px){{h1{{font-size:36px}}.tag{{font-size:20px}}.hero{{padding:32px 0 48px}}.hero img{{width:96px;height:96px}}}}'''
body=f'''<header class="topwrap">{contour_svg("#bccfc2",1.0,h=460,levels=24,cell=8)}
<div class="wrap"><nav aria-label="Main"><a href="#top">{NAME}</a><div><a href="#work">Work</a><a href="#experience">Experience</a><a href="#paper">Paper</a><a href="#contact">Contact</a></div></nav>
<div class="hero" id="top"><img src="{PORTRAIT}" alt="{ALT}"><div><h1>{NAME}</h1><p class="tag">{E(TAGLINE)}</p></div></div></div></header>
<main class="wrap">
<p class="sub2" style="margin-top:32px">{E(SUB)} {E(SEEK)}</p>
<div class="actions"><a class="btn" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div>
<section id="work"><h2>Work</h2><p class="lede">Pick a track to narrow the list.</p>{filter_buttons("plist")}
<ol class="proj" id="plist">{projects()}</ol><a class="more" href="/projects">All projects {ICON_ARROW}</a></section>
<section id="experience"><h2>Experience</h2><ol class="tl">{roles()}</ol><p class="tools">I work mostly in Python, PyTorch, Hugging Face, TypeScript, React and Java.</p></section>
<section id="paper" class="paper"><h2>Paper</h2><h3><a href="{PAPER}">EROS: Entity-Driven Controlled Policy Document Summarization</a></h3>
<p class="cite">Joykirat Singh, Sehban Fazili, <strong>Rohan Jain</strong>, Md. Shad Akhtar. LREC-COLING 2024.</p>
<p>Privacy policies keep the details people care about buried. We built PD-Sum, 150 policies with 9,094 labelled entities, and a span-based extractor that set the state of the art at 0.58 F1, then used PPO to keep those entities in the summaries.</p>
<p class="links"><a href="{PAPER}">Read the paper {ICON_ARROW}</a><a href="{ARXIV}">arXiv</a></p></section>
<footer id="contact"><h2>Get in touch</h2><p class="lede">{E(SEEK)} Email is the fastest way to reach me.</p>
<div class="actions"><a class="btn" href="mailto:{EMAIL}">{EMAIL}</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div></footer>
</main>'''
open(sys.argv[1],'w').write(doc("M1 · Quiet contour","family=Source+Serif+4:opsz,wght@8..60,600&family=Source+Sans+3:wght@400;600",css,body))
