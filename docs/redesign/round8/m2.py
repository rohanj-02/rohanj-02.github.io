import sys; sys.path.insert(0,'/home/user/gen2')
from content import *
G="#1f4d3a"; GD="#183d2e"; INK="#1a201c"; MUT="#525b55"; LINE="#e2e7e3"
def projects():
    out=""
    for p in PROJECTS:
        code=f'<a href="{p["code"]}">Code</a>' if p["code"] else ""
        out+=f'''<li data-tracks="{" ".join(p["tracks"])}"><div class="pm"><span>{E(p["when"])}</span><span>{E(p["where"])}</span></div>
<div><h3><a href="/projects/{p["slug"]}">{E(p["name"])}</a></h3><p>{E(p["blurb"])}</p>
<p class="links"><a href="/projects/{p["slug"]}">Read the write-up {ICON_ARROW}</a>{code}</p></div></li>'''
    return out
def roles():
    out=""
    for r in ROLES:
        pts="".join(f"<li>{E(x)}</li>" for x in r["points"])
        out+=f'<li><div class="pm"><span>{E(r["dates"])}</span></div><div><h3>{E(r["org"])}</h3><p class="role">{E(r["title"])}</p>{"<ul>"+pts+"</ul>" if pts else ""}</div></li>'
    return out
css=f'''*{{box-sizing:border-box}}body{{margin:0;background:#fff;color:{INK};font:400 18px/1.65 "Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:{G}}}a:focus-visible,button:focus-visible{{outline:3px solid #9cc4aa;outline-offset:3px}}
header{{position:relative;overflow:hidden;background:{G};color:#fff}}.topo{{position:absolute;inset:0;width:100%;height:100%}}
.wrap{{position:relative;max-width:1120px;margin:0 auto;padding:0 32px}}
nav{{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding:22px 0;font-weight:600;font-size:16px}}nav a{{color:#fff;text-decoration:none;padding:10px 0}}nav div{{display:flex;flex-wrap:wrap;gap:0 24px}}
.hero{{display:grid;grid-template-columns:1.1fr 0.9fr;gap:48px;align-items:center;padding:56px 0 80px}}
h1{{margin:0;font-size:52px;line-height:1.05;font-weight:700;letter-spacing:-0.015em}}.tag{{margin:18px 0 0;font-size:23px;line-height:1.45;color:#eef5f0;max-width:30ch}}
.sub2{{margin:16px 0 0;color:#c8ddd0;max-width:46ch}}
.hero img{{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:60% 45%;border-radius:10px;display:block}}
.actions{{display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;margin-top:28px}}
.btn{{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:8px;background:#fff;color:{GD};text-decoration:none;font-weight:700}}
header .actions a:not(.btn){{color:#fff;font-weight:600;padding:12px 0}}
section{{display:grid;grid-template-columns:240px 1fr;gap:40px;padding:72px 0;border-bottom:1px solid {LINE}}}
.side h2{{margin:0;font-size:28px;line-height:1.2;font-weight:700;position:sticky;top:24px}}.side p{{margin:8px 0 0;font-size:16px;color:{MUT}}}
.filter{{display:flex;flex-wrap:wrap;gap:8px}}.filter button{{min-height:44px;padding:0 16px;border-radius:8px;border:1px solid {LINE};background:#fff;color:{INK};font:600 16px "Hanken Grotesk",sans-serif;cursor:pointer}}
.filter button[aria-pressed=true]{{background:{G};border-color:{G};color:#fff}}.count{{margin:12px 0 0;font-size:16px;color:{MUT}}}
ol.rows{{list-style:none;margin:8px 0 0;padding:0}}ol.rows>li{{display:grid;grid-template-columns:150px 1fr;gap:24px;padding:26px 0;border-top:1px solid {LINE}}}ol.rows>li:first-child{{border-top:0}}ol.rows>li[hidden]{{display:none}}
.pm{{display:flex;flex-direction:column;font-size:15px;color:{MUT};padding-top:4px}}.pm span:first-child{{font-weight:600;color:{INK}}}
h3{{margin:0;font-size:22px;line-height:1.3;font-weight:700}}h3 a{{color:{INK};text-decoration:none}}h3 a:hover{{text-decoration:underline}}
ol.rows p{{margin:6px 0 0}}.links{{display:flex;flex-wrap:wrap;gap:4px 24px;font-weight:600;margin-top:10px!important}}.links a{{display:inline-flex;align-items:center;gap:6px;min-height:44px}}
.role{{color:{MUT}}}ol.rows ul{{margin:8px 0 0;padding-left:20px}}ol.rows ul li{{margin-top:4px}}
.more{{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:12px;font-weight:600}}
.cite{{color:{MUT};font-size:16px}}
footer{{background:{GD};color:#fff}}footer .wrap{{padding:64px 32px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:24px;align-items:flex-end}}footer h2{{margin:0;font-size:36px}}footer p{{margin:8px 0 0;color:#c8ddd0}}
footer .actions a:not(.btn){{color:#fff;font-weight:600;padding:12px 0}}
section>*,ol.rows>li>*,main>*{{min-width:0;overflow-wrap:anywhere}}
@media (max-width:820px){{.hero{{grid-template-columns:1fr;padding:32px 0 56px}}h1{{font-size:40px}}.tag{{font-size:20px}}section{{grid-template-columns:1fr;gap:16px;padding:56px 0}}.side h2{{position:static}}ol.rows>li{{grid-template-columns:1fr;gap:4px}}.pm{{flex-direction:row;gap:12px}}.wrap{{padding:0 20px}}}}'''
body=f'''<header>{contour_svg("#ffffff",0.2,h=620,levels=22,cell=10)}
<div class="wrap"><nav aria-label="Main"><a href="#top">{NAME}</a><div><a href="#work">Work</a><a href="#experience">Experience</a><a href="#paper">Paper</a><a href="#contact">Contact</a></div></nav>
<div class="hero" id="top"><div><h1>{NAME}</h1><p class="tag">{E(TAGLINE)}</p><p class="sub2">{E(SUB)}</p>
<div class="actions"><a class="btn" href="mailto:{EMAIL}">Email me</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div></div>
<img src="{WIDE}" alt="{ALT}"></div></div></header>
<main class="wrap">
<section id="work"><div class="side"><h2>Work</h2><p>{E(SEEK)}</p></div><div>{filter_buttons("plist")}<ol class="rows" id="plist">{projects()}</ol><a class="more" href="/projects">All projects {ICON_ARROW}</a></div></section>
<section id="experience"><div class="side"><h2>Experience</h2><p>I work mostly in Python, PyTorch, Hugging Face, TypeScript, React and Java.</p></div><ol class="rows">{roles()}</ol></section>
<section id="paper"><div class="side"><h2>Paper</h2></div><div><h3><a href="{PAPER}">EROS: Entity-Driven Controlled Policy Document Summarization</a></h3>
<p class="cite">Joykirat Singh, Sehban Fazili, <strong>Rohan Jain</strong>, Md. Shad Akhtar. LREC-COLING 2024.</p>
<p>Privacy policies keep the details people care about buried. We built PD-Sum, 150 policies with 9,094 labelled entities, and a span-based extractor that set the state of the art at 0.58 F1, then used PPO to keep those entities in the summaries.</p>
<p class="links"><a href="{PAPER}">Read the paper {ICON_ARROW}</a><a href="{ARXIV}">arXiv</a></p></div></section>
</main>
<footer id="contact"><div class="wrap"><div><h2>Get in touch</h2><p>Email is the fastest way to reach me.</p></div>
<div class="actions"><a class="btn" href="mailto:{EMAIL}">{EMAIL}</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div></div></footer>'''
open(sys.argv[1],'w').write(doc("M2 · Forest header","family=Hanken+Grotesk:wght@400;600;700",css,body))
