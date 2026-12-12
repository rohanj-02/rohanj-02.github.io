import sys; sys.path.insert(0,'/home/user/gen')
from jcommon import *
G="#1e4d3a"; INK="#14201a"; MUT="#53605a"; RULE="#cdd8d0"; TINT="#eaf0eb"; WHITE="#ffffff"
D="font-family: Archivo, sans-serif; font-stretch: 75%"
btn="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; font-weight: 600; font-size: 16px"
on=f"min-height: 44px; padding: 0 16px; border: 1.5px solid {G}; background: {G}; color: {WHITE}; font: 600 15px 'Public Sans', sans-serif; cursor: pointer"
off=f"min-height: 44px; padding: 0 16px; border: 1.5px solid {RULE}; background: {WHITE}; color: {INK}; font: 600 15px 'Public Sans', sans-serif; cursor: pointer"
arrow='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
# timeline bars on a 2019..2028 axis
yrs=list(range(2019,2029)); x=lambda y: (y-2019)/9*100
bars=[("IIIT Delhi, B.Tech · research at LCS2",2019,2023,"#46705b"),("Goldman Sachs, Software Engineer II",2023,2026,G),("UIUC, Master of Computer Science",2026,2028,"#2f6b52"),("RailTEC research",2026,2027,"#c9dccf")]
axis="".join(f'<span style="position: absolute; left: {x(y):.2f}%; top: 0; transform: translateX(-50%); font-size: 13px; color: {MUT}">{y}</span>' for y in yrs)
ticks="".join(f'<span style="position: absolute; left: {x(y):.2f}%; top: 0; bottom: 0; width: 1px; background: {RULE}"></span>' for y in yrs)
rows="".join(f'<div style="position: relative; height: 40px; margin-top: 10px"><div style="position: absolute; left: {x(a):.2f}%; width: {x(b)-x(a):.2f}%; top: 0; bottom: 0; background: {c}; color: {"#14201a" if c=="#c9dccf" else WHITE}; display: flex; align-items: center; padding: 0 12px; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden">{t}</div></div>' for t,a,b,c in bars)
body=f'''<div style="font-family: 'Public Sans', sans-serif; background: {WHITE}; color: {INK}; min-height: 100vh">
<header id="top" style="background: {G}; color: {WHITE}">
<div style="max-width: 1280px; margin: 0 auto; padding: 0 40px">
<nav style="display: flex; flex-wrap: wrap; gap: 12px 28px; justify-content: space-between; align-items: center; padding: 22px 0; border-bottom: 1px solid rgba(255,255,255,0.25); font-size: 15px; font-weight: 600">
<a href="#top" style="color: {WHITE}">Rohan Jain</a>
<div style="display: flex; flex-wrap: wrap; gap: 8px 28px; align-items: center"><a href="#work" style="color: {WHITE}">Work</a><a href="#path" style="color: {WHITE}">Experience</a><a href="#paper" style="color: {WHITE}">Paper</a><a href="#contact" style="color: {WHITE}">Contact</a><a href="/resume-rohan-jain.pdf" style="{btn}; min-height: 44px; background: {WHITE}; color: {G}">Résumé (PDF)</a></div>
</nav>
<div style="padding: 64px 0 56px; display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-end; justify-content: space-between">
<div style="flex: 1 1 760px; min-width: 0">
<h1 style="margin: 0; {D}; font-weight: 800; font-size: 60px; line-height: 1; letter-spacing: -0.01em; max-width: 15ch">Do models still work once the data gets messy?</h1>
<p style="margin: 28px 0 0; font-size: 21px; line-height: 1.5; max-width: 60ch; color: #dbe7df"><strong style="color: {WHITE}">Rohan Jain</strong>, Master of Computer Science, University of Illinois Urbana-Champaign. Three years shipping security tooling at Goldman Sachs; now checking which ML systems hold up on real data.</p>
</div>
<img src="{PORTRAIT}" alt="Rohan Jain in the Scottish Highlands" style="flex: 0 0 260px; width: 260px; height: 340px; object-fit: cover; object-position: 50% 40%; border: 6px solid {WHITE}">
</div>
</div>
</header>

<div style="max-width: 1280px; margin: 0 auto; padding: 0 40px">
<section style="display: flex; flex-wrap: wrap; gap: 24px 48px; align-items: center; justify-content: space-between; padding: 28px 0; border-bottom: 1px solid {RULE}">
<p style="margin: 0; font-size: 19px; line-height: 1.5; max-width: 62ch">Looking for a summer 2027 internship in AI engineering, ML or robotics. Right now I'm forecasting railway track wear with RailTEC and writing up a study of bias in LLM judges.</p>
<a href="#contact" style="{btn}; background: {G}; color: {WHITE}">Get in touch {arrow}</a>
</section>

<section id="work" style="padding: 72px 0 24px">
<div style="display: flex; flex-wrap: wrap; gap: 20px 40px; align-items: flex-end; justify-content: space-between; margin-bottom: 28px">
<h2 style="margin: 0; {D}; font-weight: 800; font-size: 56px; line-height: 1">Work</h2>
<div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end">
<div role="group" aria-label="Show work for one track" style="display: flex; flex-wrap: wrap; gap: 8px">{chips(on,off)}</div>
<p style="margin: 0; font-size: 14px; color: {MUT}" aria-live="polite">{{{{countLabel}}}}</p><sc-if value="{{{{filtered}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" onClick="{{{{reset}}}}" style="margin-top: 6px; min-height: 44px; padding: 0; border: 0; background: none; font: inherit; font-weight: 800; color: inherit; text-decoration: underline; text-underline-offset: 4px; cursor: pointer">Show all projects</button></sc-if>
</div>
</div>
<div style="columns: 2 480px; column-gap: 48px">
<sc-for list="{{{{shown}}}}" as="p" hint-placeholder-count="5">
<article style="break-inside: avoid; padding: 28px 0 32px; border-top: 3px solid {INK}">
<h3 style="margin: 0; {D}; font-weight: 800; font-size: 34px; line-height: 1.05">{{{{p.name}}}}</h3>
<p style="margin: 10px 0 0; font-size: 14px; color: {MUT}">{{{{p.when}}}} · {{{{p.where}}}}</p>
<p style="margin: 14px 0 0; font-size: 17px; line-height: 1.6; max-width: 62ch">{{{{p.blurb}}}}</p>
<sc-if value="{{{{p.hasCheck}}}}" hint-placeholder-val="{{{{ true }}}}"><p style="margin: 14px 0 0; padding: 14px 16px; background: {TINT}; font-size: 15px; line-height: 1.55">{{{{p.check}}}}</p></sc-if>
<p style="margin: 16px 0 0; display: flex; flex-wrap: wrap; gap: 6px 20px; font-size: 15px; font-weight: 600">
<a href="{{{{p.href}}}}" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: {G}">Read the write-up {arrow}</a>
<sc-if value="{{{{p.hasCode}}}}" hint-placeholder-val="{{{{ true }}}}"><a href="{{{{p.code}}}}" style="display: inline-flex; align-items: center; min-height: 44px; color: {INK}; text-decoration: underline; text-underline-offset: 4px">Code on GitHub</a></sc-if>
</p>
</article>
</sc-for>
</div>
<p style="margin: 8px 0 0; font-size: 16px"><a href="https://github.com/rohanj-02" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 600; color: {G}">My pinned repos on GitHub {arrow}</a></p>
</section>

<section id="path" style="padding: 72px 0 24px">
<h2 style="margin: 0 0 32px; {D}; font-weight: 800; font-size: 56px; line-height: 1">Experience</h2>
<figure style="margin: 0; padding: 28px 28px 20px; background: {TINT}">
<div style="position: relative">
<div style="position: relative; height: 20px">{axis}</div>
<div style="position: relative">{rows}<div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none">{ticks}</div></div>
</div>
<figcaption style="margin-top: 16px; font-size: 14px; color: {MUT}">2019 to 2028. Details for each below.</figcaption>
</figure>
<ol style="list-style: none; margin: 32px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 0 48px">
<sc-for list="{{{{roles}}}}" as="r" hint-placeholder-count="5">
<li style="padding: 22px 0; border-top: 1px solid {RULE}">
<p style="margin: 0; font-size: 14px; font-weight: 600; color: {G}">{{{{r.dates}}}}</p>
<h3 style="margin: 6px 0 0; font-size: 20px; font-weight: 700">{{{{r.org}}}}</h3>
<p style="margin: 4px 0 0; font-size: 16px; color: {MUT}">{{{{r.title}}}}</p>
<sc-if value="{{{{r.hasPoints}}}}" hint-placeholder-val="{{{{ true }}}}"><ul style="margin: 10px 0 0; padding-left: 18px; font-size: 16px; line-height: 1.55"><sc-for list="{{{{r.points}}}}" as="pt" hint-placeholder-count="2"><li style="margin-top: 4px">{{{{pt.t}}}}</li></sc-for></ul></sc-if>
</li>
</sc-for>
</ol>
<p style="margin: 24px 0 0; font-size: 16px; color: {MUT}">I work mostly in Python, PyTorch, Hugging Face, TypeScript, React and Java.</p>
</section>

<section id="paper" style="padding: 72px 0 80px">
<h2 style="margin: 0 0 24px; {D}; font-weight: 800; font-size: 56px; line-height: 1">Paper</h2>
<div style="display: flex; flex-wrap: wrap; gap: 24px 48px; padding: 32px 0; border-top: 3px solid {INK}; border-bottom: 1px solid {RULE}">
<div style="flex: 1 1 640px; min-width: 0">
<p style="margin: 0; font-size: 17px; line-height: 1.6">Singh, Fazili, <strong>Jain</strong>, Akhtar. 2024. <a href="{PAPER}" style="color: {INK}; font-weight: 700; text-decoration: underline; text-decoration-color: {G}; text-underline-offset: 4px">EROS: Entity-Driven Controlled Policy Document Summarization</a>. LREC-COLING 2024.</p>
<p style="margin: 16px 0 0; font-size: 17px; line-height: 1.6; max-width: 66ch">Nobody reads privacy policies. We built PD-Sum, 150 policies with 9,094 labelled entities, and an extractor that set the state of the art at 0.58 F1, then used PPO to keep those entities in the summaries.</p>
</div>
<p style="flex: 0 0 auto; margin: 0; display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-start">
<a href="{PAPER}" style="{btn}; background: {G}; color: {WHITE}">Read the paper {arrow}</a>
<a href="{ARXIV}" style="{btn}; border: 1.5px solid {RULE}; color: {INK}">arXiv</a>
</p>
</div>
</section>
</div>

<footer id="contact" style="background: {INK}; color: {WHITE}">
<div style="max-width: 1280px; margin: 0 auto; padding: 72px 40px; display: flex; flex-wrap: wrap; gap: 32px; justify-content: space-between; align-items: flex-end">
<div>
<h2 style="margin: 0; {D}; font-weight: 800; font-size: 64px; line-height: 1">Get in touch</h2>
<p style="margin: 16px 0 0; font-size: 19px; color: #c9d6cd">Internships, research, or a question about any of this.</p>
</div>
<p style="margin: 0; display: flex; flex-wrap: wrap; gap: 10px">
<a href="mailto:rohan.jain02@gmail.com" style="{btn}; background: {WHITE}; color: {INK}">rohan.jain02@gmail.com</a>
<a href="{LINKEDIN}" style="{btn}; border: 1.5px solid #5c6d63; color: {WHITE}">LinkedIn</a>
<a href="https://github.com/rohanj-02" style="{btn}; border: 1.5px solid #5c6d63; color: {WHITE}">GitHub</a>
</p>
</div>
</footer>
</div>'''
css=f"body{{margin:0;background:{WHITE}}}a{{text-decoration:none}}a:focus-visible,button:focus-visible{{outline:3px solid #7fb89a;outline-offset:3px}}::selection{{background:{G};color:#fff}}"
open('/home/user/mockups/project/K1Poster.dc.html','w').write(page("K1 · Research poster, revised","family=Archivo:wdth,wght@62..125,400..800&amp;family=Public+Sans:wght@400;600;700",css,body,3700))
print('ok')
