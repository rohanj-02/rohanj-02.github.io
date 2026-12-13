import sys; sys.path.insert(0,'/home/user/gen')
from jcommon import *
BG="#1d4634"; SIGN="#f3f1e8"; INK="#14231b"; LIME="#d9e8a8"; PALE="#cfe0d4"; MUT="#4a5a50"; DEEP="#123326"
D="font-family: Overpass, sans-serif"
arrow='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
btn="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; border-radius: 6px; font-weight: 800; font-size: 17px"
# fingerpost arms: pointed sign shape via clip-path
def arm(label, href, flip=False):
    clip="polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%)" if not flip else "polygon(22px 0, 100% 0, 100% 100%, 22px 100%, 0 50%)"
    pad="0 40px 0 20px" if not flip else "0 20px 0 40px"
    return f'<a href="{href}" style="display: flex; align-items: center; min-height: 52px; padding: {pad}; background: {SIGN}; color: {INK}; font-weight: 800; font-size: 18px; clip-path: {clip}; box-shadow: inset 0 0 0 3px {SIGN}, inset 0 0 0 5px {BG}">{label}</a>'
chipbase=f"display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 6px; font: 800 16px Overpass, sans-serif; cursor: pointer"
on=f"{chipbase}; background: {LIME}; color: {INK}; border: 2px solid {LIME}"
off=f"{chipbase}; background: transparent; color: {PALE}; border: 2px solid #4f7a63"
body=f'''<div style="{D}; background: {BG}; color: #ffffff; min-height: 100vh">
<header id="top" style="position: relative; min-height: 760px; background: {DEEP} url('{WIDE}') 60% 40% / cover no-repeat">
<div style="position: relative; max-width: 1280px; margin: 0 auto; padding: 32px 40px 80px; display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start">
<div style="flex: 1 1 640px; min-width: 0; margin-top: 72px; max-width: 760px; padding: 40px 44px 44px; background: {DEEP}; border-radius: 6px; box-shadow: inset 0 0 0 3px {DEEP}, inset 0 0 0 5px #4f7a63">
<p style="margin: 0; font-size: 22px; font-weight: 800; color: {LIME}">Rohan Jain</p>
<h1 style="margin: 16px 0 0; font-size: 60px; line-height: 1.04; font-weight: 900; max-width: 16ch">I build ML that still works when the data gets messy.</h1>
<p style="margin: 24px 0 0; font-size: 21px; line-height: 1.55; max-width: 52ch; color: {PALE}">Three years on security tooling at Goldman Sachs, now a Master of Computer Science student at UIUC. Looking for a summer 2027 internship in AI engineering, ML or robotics.</p>
<p style="margin: 32px 0 0; display: flex; flex-wrap: wrap; gap: 12px">
<a href="#contact" style="{btn}; background: {LIME}; color: {INK}">Get in touch {arrow}</a>
<a href="/resume-rohan-jain.pdf" style="{btn}; border: 2px solid {PALE}; color: #ffffff">Résumé (PDF)</a>
</p>
</div>
<nav aria-label="Sections" style="flex: 0 0 260px; display: flex; flex-direction: column; gap: 10px; padding-top: 72px">
<div style="display: flex; flex-direction: column; gap: 10px; padding-left: 18px; border-left: 10px solid #8a6a46">
{arm("Work","#work")}{arm("Experience","#path",True)}{arm("Paper","#paper")}{arm("Contact","#contact",True)}
</div>
</nav>
</div>
</header>

<div style="max-width: 1280px; margin: 0 auto; padding: 0 40px">
<section id="work" style="padding: 88px 0 40px">
<div style="display: flex; flex-wrap: wrap; gap: 20px 40px; justify-content: space-between; align-items: flex-end">
<div><h2 style="margin: 0; font-size: 52px; font-weight: 900">Work</h2><p style="margin: 8px 0 0; font-size: 18px; color: {PALE}" aria-live="polite">{{{{countLabel}}}}</p><sc-if value="{{{{filtered}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" onClick="{{{{reset}}}}" style="margin-top: 6px; min-height: 44px; padding: 0; border: 0; background: none; font: inherit; font-weight: 800; color: inherit; text-decoration: underline; text-underline-offset: 4px; cursor: pointer">Show all projects</button></sc-if></div>
<div role="group" aria-label="Show work for one track" style="display: flex; flex-wrap: wrap; gap: 8px">{chips(on, off)}</div>
</div>
<div style="margin-top: 40px; display: flex; flex-direction: column; gap: 24px">
<sc-for list="{{{{shown}}}}" as="p" hint-placeholder-count="5">
<article style="background: {SIGN}; color: {INK}; border-radius: 6px; padding: 8px">
<div style="border: 2px solid {BG}; border-radius: 3px; padding: 28px 32px; display: flex; flex-wrap: wrap; gap: 20px 48px">
<div style="flex: 1 1 560px; min-width: 0">
<p style="margin: 0; font-size: 15px; font-weight: 700; color: {MUT}">{{{{p.trackList}}}} · {{{{p.when}}}}, {{{{p.where}}}}</p>
<h3 style="margin: 8px 0 0; font-size: 36px; line-height: 1.08; font-weight: 900">{{{{p.name}}}}</h3>
<p style="margin: 12px 0 0; font-size: 19px; line-height: 1.55; max-width: 64ch">{{{{p.blurb}}}}</p>
<sc-if value="{{{{p.hasCheck}}}}" hint-placeholder-val="{{{{ true }}}}"><p style="margin: 10px 0 0; font-size: 17px; line-height: 1.55; max-width: 64ch; color: {MUT}">{{{{p.check}}}}</p></sc-if>
</div>
<p style="flex: 0 0 auto; margin: 0; display: flex; flex-direction: column; gap: 10px; align-self: center">
<a href="{{{{p.href}}}}" style="{btn}; background: {BG}; color: #ffffff">Read the write-up {arrow}</a>
<sc-if value="{{{{p.hasCode}}}}" hint-placeholder-val="{{{{ true }}}}"><a href="{{{{p.code}}}}" style="{btn}; border: 2px solid {BG}; color: {INK}">Code on GitHub</a></sc-if>
</p>
</div>
</article>
</sc-for>
</div>
<p style="margin: 28px 0 0"><a href="{GH}" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 800; font-size: 18px; color: {LIME}">My pinned repos on GitHub {arrow}</a></p>
</section>

<section id="path" style="padding: 72px 0 40px">
<h2 style="margin: 0; font-size: 52px; font-weight: 900">Experience</h2>
<p style="margin: 8px 0 40px; font-size: 18px; color: {PALE}">Newest first.</p>
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0">
<sc-for list="{{{{roles}}}}" as="r" hint-placeholder-count="5">
<li style="display: flex; gap: 28px">
<div aria-hidden="true" style="flex: 0 0 28px; display: flex; flex-direction: column; align-items: center">
<span style="width: 28px; height: 28px; border-radius: 6px; background: {LIME}; border: 4px solid {DEEP}; box-shadow: 0 0 0 2px {LIME}"></span>
<span style="flex: 1; width: 8px; background: #8a6a46"></span>
</div>
<div style="flex: 1; min-width: 0; padding-bottom: 40px">
<div style="display: flex; flex-wrap: wrap; gap: 4px 20px; align-items: baseline"><h3 style="margin: 0; font-size: 28px; font-weight: 900">{{{{r.org}}}}</h3><span style="font-size: 17px; font-weight: 700; color: {LIME}">{{{{r.dates}}}}</span></div>
<p style="margin: 4px 0 0; font-size: 18px; font-weight: 700; color: {PALE}">{{{{r.title}}}}</p>
<sc-if value="{{{{r.hasPoints}}}}" hint-placeholder-val="{{{{ true }}}}"><ul style="margin: 10px 0 0; padding-left: 20px; font-size: 18px; line-height: 1.55; max-width: 70ch"><sc-for list="{{{{r.points}}}}" as="pt" hint-placeholder-count="2"><li style="margin-top: 4px">{{{{pt.t}}}}</li></sc-for></ul></sc-if>
</div>
</li>
</sc-for>
</ol>
<p style="margin: 0; font-size: 18px; color: {PALE}">I work mostly in Python, PyTorch, Hugging Face, TypeScript, React and Java.</p>
</section>

<section id="paper" style="padding: 72px 0 96px">
<h2 style="margin: 0 0 28px; font-size: 52px; font-weight: 900">Paper</h2>
<div style="background: {SIGN}; color: {INK}; border-radius: 6px; padding: 8px"><div style="border: 2px solid {BG}; border-radius: 3px; padding: 32px; display: flex; flex-wrap: wrap; gap: 24px 48px; align-items: center">
<div style="flex: 1 1 600px; min-width: 0">
<h3 style="margin: 0; font-size: 30px; line-height: 1.15; font-weight: 900"><a href="{PAPER}" style="color: {INK}; text-decoration: underline; text-decoration-thickness: 3px; text-decoration-color: {BG}; text-underline-offset: 6px">EROS: Entity-Driven Controlled Policy Document Summarization</a></h3>
<p style="margin: 10px 0 0; font-size: 17px; color: {MUT}">Singh, Fazili, <strong style="color: {INK}">Jain</strong>, Akhtar. LREC-COLING 2024.</p>
<p style="margin: 16px 0 0; font-size: 19px; line-height: 1.55; max-width: 64ch">Nobody reads privacy policies. We built PD-Sum, 150 policies with 9,094 labelled entities, and an extractor that set the state of the art at 0.58 F1, then used PPO to keep those entities in the summaries.</p>
</div>
<p style="margin: 0; display: flex; flex-wrap: wrap; gap: 10px"><a href="{PAPER}" style="{btn}; background: {BG}; color: #ffffff">Read the paper {arrow}</a><a href="{ARXIV}" style="{btn}; border: 2px solid {BG}; color: {INK}">arXiv</a></p>
</div></div>
</section>
</div>

<footer id="contact" style="background: {DEEP}; border-top: 8px solid #8a6a46">
<div style="max-width: 1280px; margin: 0 auto; padding: 72px 40px; display: flex; flex-wrap: wrap; gap: 32px; justify-content: space-between; align-items: flex-end">
<div><h2 style="margin: 0; font-size: 56px; font-weight: 900">Get in touch</h2><p style="margin: 12px 0 0; font-size: 20px; color: {PALE}">Internships, research, or a question about any of this.</p></div>
<p style="margin: 0; display: flex; flex-wrap: wrap; gap: 10px">
<a href="mailto:rohan.jain02@gmail.com" style="{btn}; background: {LIME}; color: {INK}">rohan.jain02@gmail.com</a>
<a href="{LINKEDIN}" style="{btn}; border: 2px solid {PALE}; color: #ffffff">LinkedIn</a>
<a href="{GH}" style="{btn}; border: 2px solid {PALE}; color: #ffffff">GitHub</a>
</p>
</div>
</footer>
</div>'''
css=f"body{{margin:0;background:{BG}}}a{{text-decoration:none}}a:focus-visible,button:focus-visible{{outline:3px solid {LIME};outline-offset:3px}}::selection{{background:{LIME};color:{INK}}}"
html=page("K3 · Trail signs, revised","family=Overpass:wght@400;700;800;900",css,body,3800)
open('/home/user/mockups/project/K3Sign.dc.html','w').write(html)
print('ok')
