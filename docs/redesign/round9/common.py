# Shared content, themes, artifacts and scripts for round 9 mockups.
# Facts come only from PRODUCT.md, src/data/site.ts and src/projects/*.json.
import os, sys, html
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "round8"))
from content import contour_svg, NAME, TAGLINE, SUB, SEEK, EMAIL, LI, GH, PAPER, ARXIV, PORTRAIT, WIDE, ALT  # noqa

E = html.escape
TRACKS = [("ai", "AI engineering"), ("nlp", "NLP"), ("robotics", "Robotics and vision")]

# Colour themes. Every mockup reads the same roles, so any theme fits any page.
THEMES = {
    "racing":   dict(label="Aston racing green", ground="#04392d", g2="#0b4a3b", g3="#155c4a", metal="#d9c287", paper="#eef3ee", paper2="#e0e9e2", ink="#10201a", ink2="#43544b", line="#c6d4ca", on="#f4f2e8", on2="#b9ccc1"),
    "brewster": dict(label="Porsche Brewster green", ground="#1c3128", g2="#253f33", g3="#2f4d3f", metal="#d1aa7f", paper="#f0f1ec", paper2="#e3e6de", ink="#181f1b", ink2="#4a524c", line="#cfd4cb", on="#f3f0e9", on2="#c1c8bf"),
    "jade":     dict(label="Jade", ground="#064a40", g2="#0b5b4f", g3="#13705f", metal="#9fe3c8", paper="#ebf5f1", paper2="#dbece5", ink="#0e2420", ink2="#3c5852", line="#c0dbd1", on="#f0f8f4", on2="#b3d6ca"),
    "highland": dict(label="Spruce and heather (Impeccable's pick)", ground="#13322a", g2="#1b4034", g3="#245040", metal="#d6bfe3", paper="#eff2ee", paper2="#e2e8e1", ink="#14201a", ink2="#46534b", line="#cbd5cc", on="#f3f1f4", on2="#c3cdc6"),
}

def theme_css():
    out = []
    for k, t in THEMES.items():
        sel = ":root" if k == "racing" else f'[data-theme="{k}"]'
        if k == "racing":
            sel = ':root,[data-theme="racing"]'
        out.append(sel + "{" + ";".join(f"--{r}:{v}" for r, v in t.items() if r != "label") + "}")
    return "\n".join(out)

THEME_WIDGET_CSS = """
.themer{position:fixed;right:16px;bottom:16px;z-index:50;display:flex;gap:6px;align-items:center;padding:8px 10px;border-radius:999px;background:rgba(255,255,255,.94);box-shadow:0 6px 24px rgba(0,0,0,.18);font:600 13px/1 system-ui,sans-serif;color:#222}
.themer span{padding:0 4px}
.themer button{width:28px;height:28px;border-radius:50%;border:2px solid #fff;outline:1px solid #bbb;cursor:pointer;padding:0}
.themer button[aria-pressed=true]{outline:2px solid #111}
@media print{.themer{display:none}}
"""

def theme_widget():
    b = "".join(
        f'<button type="button" data-set-theme="{k}" aria-pressed="{str(k=="racing").lower()}" title="{E(t["label"])}" aria-label="{E(t["label"])}" style="background:{t["ground"]};box-shadow:inset 0 0 0 5px {t["ground"]},inset 0 0 0 14px {t["metal"]}"></button>'
        for k, t in THEMES.items())
    return f'<div class="themer" role="group" aria-label="Mockup only: try a colour"><span>Colour</span>{b}</div>'

PROJECTS = [
    dict(slug="word-before-the-verdict", name="Word Before the Verdict", when="Fall 2026", where="CS 546, UIUC", tracks=["nlp", "ai"],
         tested="Whether LLM judges change their verdict when the answer order, a cited source or recency changes, across open models on JudgeBench and RewardBench. A bias only counts if it beats the noise between repeated runs.",
         showed="Position bias showed up mainly in older small models such as Llama 3.1 8B and Mistral 7B. A meta-judge overcorrected; only a reviewer stronger than the judge reliably helped.",
         role="Built the team's shared evaluation harness.", code="https://github.com/rohanj-02/word-before-verdict", art="swap"),
    dict(slug="binocular", name="Binocular", when="Fall 2026", where="CS 444, UIUC", tracks=["robotics", "ai"],
         tested="Fusing two frozen foundation models, SAM3 and DINOv3, into an attention-gated U-Net for binary segmentation of cluttered and camouflaged scenes.",
         showed="Before comparing anything, our evaluator reproduced SAM2-UNeXT's published scores on 45 of 45 dataset and metric pairs. In controlled swaps, DINOv3 beat ViT-L by 0.57 S-measure points on a 0 to 100 scale.",
         role="Data pipelines, validation tuning and the evaluation code. With Kinjalk Parth and Yashwin Agrawal.", code="https://github.com/MasterKinjalk/Binocular", art="grid45"),
    dict(slug="railtec", name="Track alignment forecasting", when="Fall 2026 to now", where="RailTEC, UIUC", tracks=["robotics", "ai"],
         tested="Forecasting how railway track alignment degrades between maintenance cycles, from repeated inspection-car runs that are noisy and never line up exactly.",
         showed="Method so far: align runs along the track, measure how much of each signal is sensor noise, then forecast peak alignment 1 to 12 months out with gradient-boosted models. Results stay internal for now.",
         role="Data pipeline, noise analysis and forecasting models.", code="", art="runs"),
    dict(slug="expense-extractor", name="Expense extractor", when="2026", where="Personal project", tracks=["ai"],
         tested="An LLM pipeline that turns bank statements and transaction emails into expense records, each purchase counted once.",
         showed="Built the hand-labelled ground-truth set first, so every change is checked against it. Nothing reaches the database without passing a review screen.",
         role="Solo: design, pipeline, evaluation and review UI.", code="https://github.com/rohanj-02/expense-tracker-ai", art="pipe"),
]
PAPER_ITEM = dict(slug="eros", name="EROS: entity-driven policy summarization", when="2024", where="LREC-COLING, Torino", tracks=["nlp"],
    tested="Privacy policies bury the details people care about. We built PD-Sum, 150 policies with 9,094 labelled entities, and steered summaries toward those entities with PPO.",
    showed="Our span-based extractor set the state of the art on privacy-entity extraction at 0.58 F1.",
    role="Co-author, with Joykirat Singh, Sehban Fazili and Md. Shad Akhtar.", code="", art="paper", href=PAPER)

ROLES = [
    dict(org="UIUC", title="Master of Computer Science, AI systems", dates="Aug 2026 to May 2028", y=2026.6,
         points=["Fall 2026: Deep Learning for Computer Vision, Advanced NLP.", "Spring 2027: Autonomous Vehicle System Engineering, Robot Learning."]),
    dict(org="RailTEC, UIUC", title="Data science, track geometry", dates="Fall 2026 to now", y=2026.7,
         points=["Forecasting track alignment from repeated inspection-car runs."]),
    dict(org="Goldman Sachs", title="Software Engineer II, Secure-SDLC Engineering", dates="2023 to 2026", y=2023.5,
         points=["Built and ran a high-throughput platform on Spring Boot and AWS: latency, reliability, CI/CD, observability.", "Built a RAG prototype over internal governance policies.", "Promoted to Software Engineer II in January 2026."]),
    dict(org="Goldman Sachs", title="Summer Analyst", dates="2022", y=2022.5, points=[]),
    dict(org="Memboro", title="Founding engineer", dates="2020 to 2021", y=2020.5,
         points=["Creator subscription platform from scratch: Next.js, Django, Razorpay payments."]),
    dict(org="IIIT Delhi", title="B.Tech in Computer Science, CGPA 9.26", dates="2019 to 2023", y=2019.6,
         points=["NLP research in the LCS2 lab, which led to the EROS paper."]),
]
TOOLS = "Python, PyTorch, Hugging Face, TypeScript, React and Java."

ICON_ARROW = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
ICON_EXT = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7 9"/></svg>'

# Track symbols, drawn like map waymarks: square, circle, triangle.
SYM = {
    "all": '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 9h14M9 2v14"/></svg>',
    "ai": '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="12" height="12"/></svg>',
    "nlp": '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="9" r="6.5"/></svg>',
    "robotics": '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 2.5 16 15H2z"/></svg>',
}

def count(track):
    items = PROJECTS + [PAPER_ITEM]
    return len(items) if track == "all" else sum(track in p["tracks"] for p in items)

# ---------- Artifacts: drawn diagrams of real methods and real counts. No invented data. ----------
def art(kind, w=320):
    if kind == "swap":
        return f'''<figure class="art"><svg viewBox="0 0 320 150" role="img" aria-labelledby="swapt"><title id="swapt">The order-swap test: the same two answers are shown to the judge in both orders. If the verdict follows the position instead of the answer, that is position bias.</title>
<g font-size="13" font-weight="600" fill="currentColor"><text x="0" y="18">Order 1</text><text x="0" y="98">Order 2</text></g>
<g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="70" y="4" width="44" height="26"/><rect x="122" y="4" width="44" height="26"/><rect x="70" y="84" width="44" height="26"/><rect x="122" y="84" width="44" height="26"/>
<path d="M176 17h40M208 11l8 6-8 6M176 97h40M208 91l8 6-8 6"/><path d="M92 34c0 20 52 26 52 46M144 34c0 20-52 26-52 46" stroke-dasharray="3 4" opacity=".7"/></g>
<g font-size="14" font-weight="700" fill="currentColor" text-anchor="middle"><text x="92" y="22">A</text><text x="144" y="22">B</text><text x="92" y="102">B</text><text x="144" y="102">A</text></g>
<g font-size="13" fill="currentColor"><text x="226" y="22">picks A</text><text x="226" y="102">picks A?</text></g>
<text x="0" y="140" font-size="13" fill="currentColor" opacity=".8">Same pair, swapped. Repeat runs set the noise floor.</text></svg><figcaption>How the bias test works</figcaption></figure>'''
    if kind == "grid45":
        cells = ""
        for i in range(45):
            x = (i % 9) * 30 + 4; y = (i // 9) * 22 + 4
            cells += f'<rect x="{x}" y="{y}" width="26" height="18"/><path d="M{x+8} {y+9}l4 4 7-8"/>'
        return f'''<figure class="art"><svg viewBox="0 0 280 118" role="img" aria-labelledby="g45t"><title id="g45t">45 squares, each ticked: every published dataset and metric pair was reproduced.</title>
<g fill="none" stroke="currentColor" stroke-width="1.4">{cells}</g></svg><figcaption>45 of 45 published scores reproduced before any comparison</figcaption></figure>'''
    if kind == "runs":
        import math
        def line(off, amp, ph, dash=""):
            pts = " ".join(f"{x},{60+off+amp*math.sin((x+ph)/17)+5*math.sin((x+ph)/5.3):.1f}" for x in range(0, 301, 6))
            return f'<polyline points="{pts}" {dash}/>'
        return f'''<figure class="art"><svg viewBox="0 0 300 120" role="img" aria-labelledby="runt"><title id="runt">Illustration, not real data: three inspection runs of the same track, offset from each other, to be aligned before forecasting.</title>
<g fill="none" stroke="currentColor" stroke-width="1.5">{line(-22,9,0)}{line(0,9,14,'opacity=".65"')}{line(22,9,-9,'opacity=".4"')}</g></svg><figcaption>Illustration: three runs over the same track, before alignment</figcaption></figure>'''
    if kind == "pipe":
        steps = ["Statements, emails", "Extract to schema", "Match merchant", "Dedupe", "Human review"]
        g = ""
        for i, s in enumerate(steps):
            y = i * 26 + 4
            g += f'<rect x="0" y="{y}" width="190" height="20" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="10" y="{y+14.5}" font-size="13" fill="currentColor">{s}</text>'
            if i < len(steps) - 1:
                g += f'<path d="M95 {y+20}v6" stroke="currentColor" stroke-width="1.4"/>'
        g += '<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M190 14h40v104h-40M222 110l8 8-8 8" /></g><text x="236" y="70" font-size="13" fill="currentColor">checked</text><text x="236" y="85" font-size="13" fill="currentColor">against</text><text x="236" y="100" font-size="13" fill="currentColor">labels</text>'
        return f'<figure class="art"><svg viewBox="0 0 300 134" role="img" aria-labelledby="pipt"><title id="pipt">Pipeline stages: statements and emails, extract to a schema, match merchant, deduplicate, human review; every stage is checked against a hand-labelled set.</title>{g}</svg><figcaption>Every stage checked against a labelled set</figcaption></figure>'
    if kind == "paper":
        return '''<figure class="art"><dl class="nums"><div><dt>Policies</dt><dd>150</dd></div><div><dt>Labelled entities</dt><dd>9,094</dd></div><div><dt>Extraction F1</dt><dd>0.58</dd></div></dl><figcaption>PD-Sum, the dataset we built</figcaption></figure>'''
    return ""

FILTER_JS = """<script>
(function(){
  var root=document.documentElement;
  function setTheme(k){root.dataset.theme=k;document.querySelectorAll('[data-set-theme]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setTheme===k)});try{localStorage.setItem('r9theme',k)}catch(e){}}
  var q=new URLSearchParams(location.search).get('theme'); var saved=null; try{saved=localStorage.getItem('r9theme')}catch(e){}
  setTheme(q||saved||'racing');
  document.querySelectorAll('[data-set-theme]').forEach(function(b){b.addEventListener('click',function(){setTheme(b.dataset.setTheme)})});
  var groups=document.querySelectorAll('[data-filter]');
  function apply(t){
    groups.forEach(function(group){
      var list=document.getElementById(group.dataset.filter), n=0, total=0;
      group.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.track===t)});
      list.querySelectorAll('[data-tracks]').forEach(function(item){total++;var show=t==='all'||item.dataset.tracks.split(' ').indexOf(t)!==-1;item.hidden=!show;if(show)n++;});
      var c=document.getElementById(group.dataset.filter+'-count'); if(c) c.textContent=t==='all'?'Showing all '+total:'Showing '+n+' of '+total;
      var r=document.getElementById(group.dataset.filter+'-reset'); if(r) r.hidden=(t==='all');
    });
  }
  groups.forEach(function(group){group.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){apply(b.dataset.track);history.replaceState(null,'',b.dataset.track==='all'?location.pathname+location.search:'#track='+b.dataset.track)})})});
  document.querySelectorAll('[data-reset]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();apply('all');history.replaceState(null,'',location.pathname+location.search)})});
  var m=location.hash.match(/track=(\\w+)/); if(m) apply(m[1]);
  var spy=document.querySelectorAll('[data-spy] a[href^="#"]');
  if(spy.length&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){spy.forEach(function(a){a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
    spy.forEach(function(a){var s=document.querySelector(a.getAttribute('href')); if(s) io.observe(s)});
  }
})();
</script>"""

def doc(title, fonts, css, body):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet">
<style>{theme_css()}
{THEME_WIDGET_CSS}
{css}</style></head><body>{body}{theme_widget()}{FILTER_JS}</body></html>'''

def filter_group(listid, cls="filter", sym=True, counts=False):
    b = ""
    for k, v in [("all", "All work")] + TRACKS:
        s = SYM[k] if sym else ""
        c = f'<span class="n">{count(k)}</span>' if counts else ""
        b += f'<button type="button" data-track="{k}" aria-pressed="{str(k=="all").lower()}">{s}<span class="l">{v}</span>{c}</button>'
    return f'<div class="{cls}" role="group" aria-label="Show work for one track" data-filter="{listid}">{b}</div>'

def status(listid):
    return f'<p class="count"><span id="{listid}-count" aria-live="polite">Showing all {count("all")}</span> <a href="#" id="{listid}-reset" data-reset hidden>Show all work</a></p>'

def links(p, cls="links"):
    href = p.get("href") or f'/projects/{p["slug"]}'
    label = "Read the paper" if p.get("href") else "Read the write-up"
    code = f'<a href="{p["code"]}">Code {ICON_EXT}</a>' if p["code"] else ""
    arx = f'<a href="{ARXIV}">arXiv {ICON_EXT}</a>' if p.get("href") else ""
    return f'<p class="{cls}"><a class="go" href="{href}">{label} {ICON_ARROW}</a>{code}{arx}</p>'

THEME_WIDGET_CSS += """@media (max-width:560px){.themer{right:8px;bottom:8px;padding:6px 8px;gap:4px}.themer span{display:none}.themer button{width:24px;height:24px}}"""

def sticky_bar(cls="sbar"):
    return f'<nav class="{cls}" aria-label="Sections" data-spy><a class="sb-name" href="#top">Rohan Jain</a><span class="sb-links"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></span><a class="sb-mail" href="mailto:{EMAIL}">Email me</a></nav>'

STICKY_CSS = """
.sbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:8px 28px;padding:0 32px;min-height:56px;background:var(--ground);color:var(--on);border-bottom:1px solid color-mix(in oklab,var(--metal) 45%,transparent)}
.sbar a{display:inline-flex;align-items:center;min-height:44px;color:var(--on2);text-decoration:none;font-weight:700;font-size:16px;border-bottom:2px solid transparent}
.sbar .sb-name{color:var(--metal);margin-right:auto}
.sbar .sb-links{display:flex;gap:0 24px}
.sbar a[aria-current]{color:var(--on);border-bottom-color:var(--metal)}
.sbar .sb-mail{color:var(--ground);background:var(--metal);padding:0 16px;border-radius:2px;min-height:40px;border:0}
@media (max-width:640px){.sbar{padding:0 16px;gap:0 16px}.sbar .sb-name{display:none}.sbar .sb-links{gap:0 16px;margin-right:auto}.sbar .sb-mail{padding:0 12px}}
"""
