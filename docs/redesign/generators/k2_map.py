import sys, math; sys.path.insert(0,'/home/user/gen')
from jcommon import *
GR="#e7ede3"; G="#1e4d3a"; INK="#17211b"; MUT="#4f5d54"; CON="#b5835a"; WATER="#2a5f8a"; PANEL="#f6f8f4"; RULE="#c8d4c4"
D="font-family: 'Alegreya Sans', sans-serif"
# contour lines: wobbly closed curves around two peaks
def contour(cx,cy,r,seed,n=64):
    pts=[]
    for i in range(n):
        a=2*math.pi*i/n
        rr=r*(1+0.13*math.sin(3*a+seed)+0.07*math.sin(5*a+seed*1.7)+0.04*math.sin(9*a+seed*0.3))
        pts.append((cx+rr*math.cos(a)*1.35, cy+rr*math.sin(a)))
    d="M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in pts)+" Z"
    return d
paths=[]
for k,r in enumerate(range(40,640,46)):
    paths.append(f'<path d="{contour(1080,250,r,1.1)}" stroke="{CON}" stroke-width="{1.6 if k%4==3 else 0.8}" fill="none" opacity="0.55"/>')
for k,r in enumerate(range(30,330,46)):
    paths.append(f'<path d="{contour(230,540,r,2.6)}" stroke="{CON}" stroke-width="{1.6 if k%4==3 else 0.8}" fill="none" opacity="0.45"/>')
svg=f'<svg aria-hidden="true" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">{"".join(paths)}<path d="M-20,700 C 200,640 340,720 560,660 S 900,600 1460,690" stroke="{WATER}" stroke-width="5" fill="none" opacity="0.5"/></svg>'
# legend symbols
SYM={"ai":f'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><rect x="2" y="2" width="14" height="14" fill="{G}"/></svg>',
     "nlp":f'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" fill="none" stroke="{WATER}" stroke-width="3"/></svg>',
     "robotics":f'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M9 1.5 L16.5 15.5 H1.5 Z" fill="{CON}"/></svg>',
     "all":f'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M2 9h14M9 2v14" stroke="{INK}" stroke-width="2.4"/></svg>'}
btn="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 20px; border-radius: 3px; font-weight: 700; font-size: 17px"
arrow='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
chipbase="display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 0 12px; border-radius: 3px; font: 600 16px 'Alegreya Sans', sans-serif; text-align: left; cursor: pointer"
on=f"{chipbase}; border: 2px solid {INK}; background: {PANEL}; color: {INK}"
off=f"{chipbase}; border: 2px solid transparent; background: transparent; color: {MUT}"
# legend needs a symbol per chip: put it into label via script extra list
legend=('<sc-for list="{{chips}}" as="c" hint-placeholder-count="4">'
 f'<sc-if value="{{{{c.on}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" onClick="{{{{c.pick}}}}" aria-pressed="true" style="{on}"><img alt="" src="{{{{c.sym}}}}" width="18" height="18">{{{{c.label}}}}</button></sc-if>'
 f'<sc-if value="{{{{c.off}}}}" hint-placeholder-val="{{{{ true }}}}"><button type="button" onClick="{{{{c.pick}}}}" aria-pressed="false" style="{off}"><img alt="" src="{{{{c.sym}}}}" width="18" height="18">{{{{c.label}}}}</button></sc-if>'
 '</sc-for>')
import urllib.parse
uri=lambda svg: "data:image/svg+xml,"+urllib.parse.quote(svg.replace('aria-hidden="true" ','xmlns="http://www.w3.org/2000/svg" '))
SYMURI={k:uri(v) for k,v in SYM.items()}
for p in PROJECTS: p["syms"]=[{"src":SYMURI[t],"t":TRK[t]} for t in p["tracks"]]
body=f'''<div style="{D}; background: {GR}; color: {INK}; min-height: 100vh">
<header id="top" style="position: relative; overflow: hidden; border-bottom: 2px solid {INK}">
{svg}
<div style="position: relative; max-width: 1280px; margin: 0 auto; padding: 0 40px">
<nav style="display: flex; flex-wrap: wrap; gap: 12px 28px; justify-content: space-between; align-items: center; padding: 24px 0; font-size: 17px; font-weight: 700">
<a href="#top" style="color: {INK}; font-size: 20px; font-weight: 800">Rohan Jain</a>
<div style="display: flex; flex-wrap: wrap; gap: 8px 28px; align-items: center"><a href="#work" style="color: {INK}">Work</a><a href="#path" style="color: {INK}">Experience</a><a href="#paper" style="color: {INK}">Paper</a><a href="#contact" style="color: {INK}">Contact</a></div>
</nav>
<div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: center; padding: 56px 0 72px">
<div style="flex: 1 1 620px; min-width: 0">
<h1 style="margin: 0; font-size: 64px; line-height: 1.02; font-weight: 800; letter-spacing: -0.01em; max-width: 17ch">I build ML that still works when the data gets messy.</h1>
<p style="margin: 24px 0 0; font-size: 21px; line-height: 1.55; max-width: 56ch">Three years shipping security tooling at Goldman Sachs. Now a Master of Computer Science student at UIUC, looking for a summer 2027 internship in AI engineering, ML or robotics.</p>
<p style="margin: 32px 0 0; display: flex; flex-wrap: wrap; gap: 12px">
<a href="#contact" style="{btn}; background: {G}; color: #ffffff">Get in touch {arrow}</a>
<a href="/resume-rohan-jain.pdf" style="{btn}; border: 2px solid {INK}; color: {INK}; background: {PANEL}">Résumé (PDF)</a>
</p>
</div>
<figure style="flex: 0 1 440px; min-width: 280px; margin: 0; padding: 10px; background: {PANEL}; border: 2px solid {INK}; box-shadow: 0 10px 30px rgba(23,33,27,0.18)">
<img src="{WIDE}" alt="Rohan Jain smiling in front of green hills in the Scottish Highlands" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 60% 50%">
</figure>
</div>
</div>
</header>

<div style="max-width: 1280px; margin: 0 auto; padding: 0 40px">
<section id="work" style="padding: 80px 0 32px; display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-start">
<aside style="flex: 0 0 280px; position: sticky; top: 24px; padding: 20px; background: {PANEL}; border: 2px solid {INK}">
<h2 style="margin: 0; font-size: 34px; font-weight: 800">Work</h2>
<p style="margin: 8px 0 16px; font-size: 16px; color: {MUT}">Pick a track to see only those projects.</p>
<div role="group" aria-label="Show work for one track" style="display: flex; flex-direction: column; gap: 4px">{legend}</div>
<p style="margin: 14px 0 0; padding-top: 12px; border-top: 1px solid {RULE}; font-size: 15px; color: {MUT}" aria-live="polite">{{{{countLabel}}}}</p><sc-if value="{{{{filtered}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" onClick="{{{{reset}}}}" style="margin-top: 6px; min-height: 44px; padding: 0; border: 0; background: none; font: inherit; font-weight: 800; color: inherit; text-decoration: underline; text-underline-offset: 4px; cursor: pointer">Show all projects</button></sc-if>
</aside>
<div style="flex: 1 1 600px; min-width: 0">
<sc-for list="{{{{shown}}}}" as="p" hint-placeholder-count="5">
<article style="padding: 0 0 36px; margin-bottom: 36px; border-bottom: 1px dashed {CON}">
<p style="margin: 0; display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 15px; color: {MUT}"><sc-for list="{{{{p.syms}}}}" as="s" hint-placeholder-count="2"><span style="display: inline-flex; align-items: center; gap: 6px"><img alt="" src="{{{{s.src}}}}" width="16" height="16">{{{{s.t}}}}</span></sc-for></p>
<h3 style="margin: 10px 0 0; font-size: 38px; line-height: 1.05; font-weight: 800">{{{{p.name}}}}</h3>
<p style="margin: 8px 0 0; font-family: Alegreya, serif; font-style: italic; font-size: 17px; color: {MUT}">{{{{p.when}}}}, {{{{p.where}}}}</p>
<p style="margin: 14px 0 0; font-size: 19px; line-height: 1.55; max-width: 64ch">{{{{p.blurb}}}}</p>
<sc-if value="{{{{p.hasCheck}}}}" hint-placeholder-val="{{{{ true }}}}"><p style="margin: 12px 0 0; font-size: 17px; line-height: 1.55; max-width: 64ch; color: {MUT}">{{{{p.check}}}}</p></sc-if>
<p style="margin: 14px 0 0; display: flex; flex-wrap: wrap; gap: 4px 24px; font-size: 17px; font-weight: 700">
<a href="{{{{p.href}}}}" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: {G}">Read the write-up {arrow}</a>
<sc-if value="{{{{p.hasCode}}}}" hint-placeholder-val="{{{{ true }}}}"><a href="{{{{p.code}}}}" style="display: inline-flex; align-items: center; min-height: 44px; color: {WATER}; text-decoration: underline; text-underline-offset: 4px">Code on GitHub</a></sc-if>
</p>
</article>
</sc-for>
<p style="margin: 0; font-size: 17px"><a href="{GH}" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 700; color: {G}">My pinned repos on GitHub {arrow}</a></p>
</div>
</section>

<section id="path" style="padding: 64px 0 32px">
<h2 style="margin: 0; font-size: 48px; font-weight: 800">Experience</h2>
<p style="margin: 10px 0 36px; font-size: 18px; color: {MUT}">Newest first.</p>
<ol style="list-style: none; margin: 0; padding: 0 0 0 36px; position: relative">
<span aria-hidden="true" style="position: absolute; left: 11px; top: 8px; bottom: 8px; border-left: 4px dotted {G}"></span>
<sc-for list="{{{{roles}}}}" as="r" hint-placeholder-count="5">
<li style="position: relative; padding: 0 0 36px 20px">
<span aria-hidden="true" style="position: absolute; left: -33px; top: 6px; width: 22px; height: 22px; border-radius: 50%; background: {GR}; border: 4px solid {G}"></span>
<div style="display: flex; flex-wrap: wrap; gap: 4px 24px; align-items: baseline">
<h3 style="margin: 0; font-size: 26px; font-weight: 800">{{{{r.org}}}}</h3>
<span style="font-family: Alegreya, serif; font-style: italic; font-size: 17px; color: {MUT}">{{{{r.dates}}}}</span>
</div>
<p style="margin: 4px 0 0; font-size: 18px; font-weight: 600; color: {G}">{{{{r.title}}}}</p>
<sc-if value="{{{{r.hasPoints}}}}" hint-placeholder-val="{{{{ true }}}}"><ul style="margin: 8px 0 0; padding-left: 20px; font-size: 18px; line-height: 1.55; max-width: 70ch"><sc-for list="{{{{r.points}}}}" as="pt" hint-placeholder-count="2"><li style="margin-top: 4px">{{{{pt.t}}}}</li></sc-for></ul></sc-if>
</li>
</sc-for>
</ol>
<p style="margin: 0; padding: 16px 20px; background: {PANEL}; border-left: 0; border: 1px solid {RULE}; font-size: 17px">I work mostly in Python, PyTorch, Hugging Face, TypeScript, React and Java.</p>
</section>

<section id="paper" style="padding: 64px 0 96px">
<h2 style="margin: 0 0 24px; font-size: 48px; font-weight: 800">Paper</h2>
<div style="padding: 32px; background: {PANEL}; border: 2px solid {INK}; display: flex; flex-wrap: wrap; gap: 24px 48px; align-items: flex-start">
<div style="flex: 1 1 600px; min-width: 0">
<h3 style="margin: 0; font-size: 30px; line-height: 1.15; font-weight: 800"><a href="{PAPER}" style="color: {INK}; text-decoration: underline; text-decoration-color: {G}; text-decoration-thickness: 3px; text-underline-offset: 6px">EROS: Entity-Driven Controlled Policy Document Summarization</a></h3>
<p style="margin: 10px 0 0; font-family: Alegreya, serif; font-style: italic; font-size: 18px; color: {MUT}">Singh, Fazili, <strong style="font-style: normal; color: {INK}">Jain</strong>, Akhtar. LREC-COLING 2024.</p>
<p style="margin: 16px 0 0; font-size: 19px; line-height: 1.55; max-width: 64ch">Nobody reads privacy policies. We built PD-Sum, 150 policies with 9,094 labelled entities, and an extractor that set the state of the art at 0.58 F1, then used PPO to keep those entities in the summaries.</p>
</div>
<p style="margin: 0; display: flex; flex-wrap: wrap; gap: 10px"><a href="{PAPER}" style="{btn}; background: {G}; color: #ffffff">Read the paper {arrow}</a><a href="{ARXIV}" style="{btn}; border: 2px solid {INK}; color: {INK}">arXiv</a></p>
</div>
</section>
</div>

<footer id="contact" style="background: {G}; color: #ffffff">
<div style="max-width: 1280px; margin: 0 auto; padding: 72px 40px; display: flex; flex-wrap: wrap; gap: 32px; justify-content: space-between; align-items: flex-end">
<div><h2 style="margin: 0; font-size: 56px; font-weight: 800">Get in touch</h2><p style="margin: 12px 0 0; font-size: 20px; color: #d6e5db">Internships, research, or a question about any of this.</p></div>
<p style="margin: 0; display: flex; flex-wrap: wrap; gap: 10px">
<a href="mailto:rohan.jain02@gmail.com" style="{btn}; background: #ffffff; color: {INK}">rohan.jain02@gmail.com</a>
<a href="{LINKEDIN}" style="{btn}; border: 2px solid #8fb39c; color: #ffffff">LinkedIn</a>
<a href="{GH}" style="{btn}; border: 2px solid #8fb39c; color: #ffffff">GitHub</a>
</p>
</div>
</footer>
</div>'''
css=f"body{{margin:0;background:{GR}}}a{{text-decoration:none}}a:focus-visible,button:focus-visible{{outline:3px solid {WATER};outline-offset:3px}}::selection{{background:{G};color:#fff}}"
html=page("K2 · Field map, revised","family=Alegreya+Sans:wght@400;600;700;800&amp;family=Alegreya:ital@1",css,body,3900)
# chip symbols via extra script field: patch chips mapping
html=html.replace("label: d.label, on:", "label: d.label, sym: SYMS[d.id], on:").replace("renderVals() {","renderVals() {\nconst SYMS = "+js(SYMURI)+";",1)
html=html.replace("const projects = "+js([dict(p) for p in PROJECTS])[:0], "const projects = ")
open('/home/user/mockups/project/K2Map.dc.html','w').write(html)
print('ok')
