import sys; sys.path.insert(0,'/home/user/gen2')
from content import *
G="#1f4d3a"; INK="#1a201c"; MUT="#525b55"; LINE="#e2e7e3"; SIDE="#eef3ef"
def projects():
    out=""
    for p in PROJECTS:
        code=f'<a href="{p["code"]}">Code</a>' if p["code"] else ""
        out+=f'''<li data-tracks="{" ".join(p["tracks"])}"><p class="meta">{E(p["when"])} · {E(p["where"])}</p><h3><a href="/projects/{p["slug"]}">{E(p["name"])}</a></h3><p>{E(p["blurb"])}</p>
<p class="links"><a href="/projects/{p["slug"]}">Read the write-up {ICON_ARROW}</a>{code}</p></li>'''
    return out
def roles():
    out=""
    for r in ROLES:
        pts="".join(f"<li>{E(x)}</li>" for x in r["points"])
        out+=f'<li><p class="meta">{E(r["dates"])}</p><h3>{E(r["org"])}</h3><p class="role">{E(r["title"])}</p>{"<ul>"+pts+"</ul>" if pts else ""}</li>'
    return out
css=f'''*{{box-sizing:border-box}}body{{margin:0;background:#fff;color:{INK};font:400 18px/1.65 "Albert Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:{G}}}a:focus-visible,button:focus-visible{{outline:3px solid {G};outline-offset:3px}}
.layout{{display:grid;grid-template-columns:400px 1fr;min-height:100vh}}
aside{{position:sticky;top:0;height:100vh;overflow:hidden;background:{SIDE};border-right:1px solid {LINE}}}.topo{{position:absolute;inset:0;width:100%;height:100%}}
.sidein{{position:relative;height:100%;display:flex;flex-direction:column;padding:48px 40px}}
.sidein img{{width:112px;height:112px;border-radius:50%;object-fit:cover;object-position:50% 30%;border:4px solid #fff}}
h1{{margin:20px 0 0;font-size:36px;line-height:1.1;font-weight:700}}.tag{{margin:12px 0 0;font-size:19px;line-height:1.5}}
nav{{margin-top:32px;display:flex;flex-direction:column}}nav a{{display:flex;align-items:center;min-height:44px;color:{INK};text-decoration:none;font-weight:600;border-left:3px solid transparent;padding-left:12px;margin-left:-15px}}nav a:hover{{border-left-color:{G}}}
.sideend{{margin-top:auto;display:flex;flex-wrap:wrap;gap:4px 20px;font-weight:600}}.sideend a{{display:inline-flex;align-items:center;min-height:44px}}
main{{max-width:760px;padding:56px 56px 80px}}
.intro{{font-size:20px;margin:0}}.intro+p{{color:{MUT};margin:12px 0 0}}
.btn{{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:8px;background:{G};color:#fff;text-decoration:none;font-weight:700;margin-top:24px}}
section{{padding-top:64px}}h2{{margin:0 0 16px;font-size:28px;line-height:1.2;font-weight:700}}
.filter{{display:flex;flex-wrap:wrap;gap:8px}}.filter button{{min-height:44px;padding:0 16px;border-radius:8px;border:1px solid {LINE};background:#fff;color:{INK};font:600 16px "Albert Sans",sans-serif;cursor:pointer}}
.filter button[aria-pressed=true]{{background:{G};border-color:{G};color:#fff}}.count{{margin:12px 0 0;font-size:16px;color:{MUT}}}
ol.list{{list-style:none;margin:8px 0 0;padding:0}}ol.list>li{{padding:24px 0;border-top:1px solid {LINE}}}ol.list>li[hidden]{{display:none}}
.meta{{margin:0 0 2px;font-size:15px;font-weight:600;color:{G}}}h3{{margin:0;font-size:22px;line-height:1.3;font-weight:700}}h3 a{{color:{INK};text-decoration:none}}h3 a:hover{{text-decoration:underline}}
ol.list p{{margin:6px 0 0}}ol.list .meta{{margin-top:0}}.links{{display:flex;flex-wrap:wrap;gap:4px 24px;font-weight:600;margin-top:10px!important}}.links a{{display:inline-flex;align-items:center;gap:6px;min-height:44px}}
.role{{color:{MUT}}}ol.list ul{{margin:8px 0 0;padding-left:20px}}ol.list ul li{{margin-top:4px}}
.more{{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:8px;font-weight:600}}.cite{{color:{MUT};font-size:16px}}.tools{{color:{MUT}}}
section>*,ol.rows>li>*,main>*{{min-width:0;overflow-wrap:anywhere}}
@media (max-width:960px){{.layout{{grid-template-columns:1fr}}aside{{position:relative;height:auto}}.sidein{{padding:32px 24px}}nav{{flex-direction:row;flex-wrap:wrap;gap:0 20px}}nav a{{border:0;margin:0;padding:0}}.sideend{{margin-top:16px}}main{{padding:32px 24px 64px}}h1{{font-size:32px}}}}'''
body=f'''<div class="layout"><aside>{contour_svg("#bcd0c2",1.0,w=400,h=900,peaks=[(0.8,0.2,0.35,1.0),(0.1,0.8,0.3,0.8),(0.6,0.65,0.15,0.4)],levels=16,cell=8)}
<div class="sidein"><img src="{PORTRAIT}" alt="{ALT}"><h1>{NAME}</h1><p class="tag">{E(TAGLINE)}</p>
<nav aria-label="Main"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#paper">Paper</a><a href="#contact">Contact</a></nav>
<div class="sideend"><a href="mailto:{EMAIL}">Email</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a></div></div></aside>
<main><p class="intro">{E(SUB)}</p><p>{E(SEEK)}</p><a class="btn" href="mailto:{EMAIL}">Email me</a>
<section id="work"><h2>Work</h2>{filter_buttons("plist")}<ol class="list" id="plist">{projects()}</ol><a class="more" href="/projects">All projects {ICON_ARROW}</a></section>
<section id="experience"><h2>Experience</h2><ol class="list">{roles()}</ol><p class="tools">I work mostly in Python, PyTorch, Hugging Face, TypeScript, React and Java.</p></section>
<section id="paper"><h2>Paper</h2><h3><a href="{PAPER}">EROS: Entity-Driven Controlled Policy Document Summarization</a></h3>
<p class="cite">Joykirat Singh, Sehban Fazili, <strong>Rohan Jain</strong>, Md. Shad Akhtar. LREC-COLING 2024.</p>
<p>Privacy policies keep the details people care about buried. We built PD-Sum, 150 policies with 9,094 labelled entities, and a span-based extractor that set the state of the art at 0.58 F1, then used PPO to keep those entities in the summaries.</p>
<p class="links"><a href="{PAPER}">Read the paper {ICON_ARROW}</a><a href="{ARXIV}">arXiv</a></p></section>
<section id="contact"><h2>Get in touch</h2><p>Email is the fastest way to reach me.</p><a class="btn" href="mailto:{EMAIL}">{EMAIL}</a></section>
</main></div>'''
open(sys.argv[1],'w').write(doc("M3 · Topo sidebar","family=Albert+Sans:wght@400;600;700",css,body))
