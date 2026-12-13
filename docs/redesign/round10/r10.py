# Shared pieces for round 10 (N1b and P1). Builds on round 9's content and themes.
# Facts come only from PRODUCT.md, src/data/site.ts and src/projects/*.json.
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "round9"))
from common import *  # noqa: F401,F403  (THEMES, PROJECTS, PAPER_ITEM, art, SYM, E, EMAIL, ...)

TRACK_LABEL = dict(TRACKS)
WBV, BINO, RAIL, EXP = PROJECTS
EROS = PAPER_ITEM

# Date order, newest first (critique F7). Each entry says whether its third cell is a
# result or a status (F3), and which sentence of it leads in display type (F12).
ENTRIES = [
    dict(WBV, role="Built the shared evaluation harness for a six-person team: JudgeBench and RewardBench ingestion, overnight sweeps and a results dashboard.", tested_label="What I tested", kind="result", lead=WBV["showed"].split(". ")[0] + ".", rest=WBV["showed"].split(". ", 1)[1]),
    dict(BINO, tested_label="What I tested", kind="result",
         lead="Before trusting any comparison, our evaluation code reproduced SAM2-UNeXT's published scores from its released prediction maps on 45 of 45 dataset and metric pairs.",
         rest="In controlled swaps, DINOv3 beat ViT-L by 0.57 S-measure points on a 0 to 100 scale."),
    dict(RAIL, name="Railway track forecasting", tested_label="The problem", status_label="Where it stands", kind="status", lead="", rest=RAIL["showed"]),
    dict(EXP, tested_label="What I built", status_label="How it's checked", kind="status", lead="", rest=EXP["showed"]),
    dict(EROS, tested_label="What we built", kind="result", lead=EROS["showed"], rest="",
         tested="Privacy policies bury the details people care about. We built PD-Sum, a dataset of labelled privacy entities, and steered summaries toward those entities with PPO."),
]

def tracks_text(p):
    return " · ".join(TRACK_LABEL[t] for t in p["tracks"])

def total():
    return len(ENTRIES)

def tcount(t):
    return total() if t == "all" else sum(t in p["tracks"] for p in ENTRIES)

# Experience, from site.ts (F34, F35, F36 fixed).
ROLES10 = [
    dict(org="University of Illinois Urbana-Champaign", short="UIUC", title="Master of Computer Science, AI systems focus", dates="Aug 2026 to May 2028",
         points=["Fall 2026: CS 444 (Deep Learning for Computer Vision) and CS 546 (Advanced NLP).", "Spring 2027: CS 588 (Autonomous Vehicle System Engineering) and ECE 587 (Robot Learning)."]),
    dict(org="RailTEC, UIUC", short="RailTEC", title="Data science, track geometry", dates="Fall 2026 to now",
         points=["Forecasting how railway track alignment degrades between maintenance cycles, from repeated inspection-car runs."]),
    dict(org="Goldman Sachs", short="Goldman Sachs", title="Software Engineer II (promoted January 2026)", dates="2023 to 2026",
         points=["Secure-SDLC Engineering: built and ran a high-throughput platform on Spring Boot and AWS, working on latency, reliability, CI/CD and observability.", "Built a retrieval-augmented generation prototype over internal governance policies.", "Joined after a 2022 summer analyst internship."]),
    dict(org="Memboro", short="Memboro", title="Founding engineer", dates="2020 to 2021",
         points=["Helped build a creator subscription platform from the ground up: Next.js front end, Django back end, Razorpay payments."]),
    dict(org="IIIT Delhi", short="IIIT Delhi", title="B.Tech in Computer Science, CGPA 9.26/10", dates="2019 to 2023",
         points=["NLP research in the LCS2 lab, which led to the EROS paper."]),
]

EROS_CITE = "Joykirat Singh, Sehban Fazili, Rohan Jain and Md. Shad Akhtar. 2024. EROS: Entity-Driven Controlled Policy Document Summarization. In Proceedings of LREC-COLING 2024, Torino, Italy."

# ---------- Diagrams (round 9 art, with critique fixes F14, F15, F24, F26, F27) ----------
def art10(kind):
    if kind == "swap":
        return '''<svg viewBox="0 0 320 172" role="img" aria-labelledby="swapt"><title id="swapt">The order-swap test: the same two answers are shown to the judge in both orders. A fair judge picks the same answer both times; a biased one follows the first slot.</title>
<g font-size="13" font-weight="600" fill="currentColor"><text x="0" y="22">Order 1</text><text x="0" y="98">Order 2</text></g>
<g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="70" y="4" width="44" height="28"/><rect x="122" y="4" width="44" height="28"/><rect x="70" y="80" width="44" height="28"/><rect x="122" y="80" width="44" height="28"/>
<path d="M176 18h36M204 12l8 6-8 6M176 94h36M204 88l8 6-8 6"/><path d="M92 36c0 18 52 22 52 40M144 36c0 18-52 22-52 40" stroke-dasharray="3 4" opacity=".7"/></g>
<g font-size="14" font-weight="700" fill="currentColor" text-anchor="middle"><text x="92" y="23">A</text><text x="144" y="23">B</text><text x="92" y="99">B</text><text x="144" y="99">A</text></g>
<g font-size="13" fill="currentColor"><text x="222" y="23">picks A</text><text x="222" y="99">picks A again?</text></g>
<g font-size="13" fill="currentColor"><text x="0" y="140">Same pick both times: fair.</text><text x="0" y="160">Pick follows the first slot: position bias.</text></g></svg>'''
    if kind == "grid45":
        cells = ""
        for i in range(45):
            x = (i % 9) * 30 + 4; y = (i // 9) * 22 + 4
            cells += f'<rect x="{x}" y="{y}" width="26" height="18"/><path d="M{x+8} {y+9}l4 4 7-8"/>'
        return f'<svg viewBox="0 0 280 118" role="img" aria-labelledby="g45t"><title id="g45t">45 squares, each ticked: every published dataset and metric pair was reproduced.</title><g fill="none" stroke="currentColor" stroke-width="1.4">{cells}</g></svg>'
    if kind == "runs":
        def wig(x0, off, ph, op):
            pts = " ".join(f"{x0+x},{off+6*math.sin((x+ph)/9)+3*math.sin((x+ph)/3.1):.1f}" for x in range(0, 81, 3))
            return f'<polyline points="{pts}" opacity="{op}"/>'
        g = '<g fill="none" stroke="currentColor" stroke-width="1.4">'
        g += wig(0, 40, 0, 1) + wig(10, 52, 0, .6) + wig(-6, 64, 0, .35)          # offset runs
        g += wig(112, 52, 0, 1) + wig(112, 52, 1.2, .6) + wig(112, 52, -1, .35)  # aligned
        g += '<path d="M206 70h108M206 64v12M314 64v12"/><path d="M206 52c24-2 44-10 64-18s30-10 44-12" stroke-dasharray="4 4"/>'
        g += '<path d="M90 52h14M98 47l6 5-6 5"/></g>'
        g += '<g font-size="13" fill="currentColor"><text x="0" y="106">offset runs</text><text x="124" y="106">aligned</text><text x="206" y="88">1</text><text x="314" y="88" text-anchor="end">12 mo</text><text x="260" y="106" text-anchor="middle">forecast</text></g>'
        return f'<svg viewBox="0 0 320 112" role="img" aria-labelledby="runt"><title id="runt">Method sketch, not real data: offset inspection runs, the same runs aligned, then a forecast 1 to 12 months ahead.</title>{g}</svg>'
    if kind == "pipe":
        steps = ["Statements, emails", "Extract to schema", "Match merchant", "Dedupe", "Human review"]
        g = ""
        for i, s in enumerate(steps):
            y = i * 26 + 14
            g += f'<rect x="0" y="{y}" width="180" height="20" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="10" y="{y+14.5}" font-size="13" fill="currentColor">{s}</text>'
            if i < len(steps) - 1:
                g += f'<path d="M90 {y+20}v6" stroke="currentColor" stroke-width="1.4"/>'
        g += '<rect x="-0" y="2" width="300" height="150" rx="2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" opacity=".7"/>'
        g += '<g font-size="13" fill="currentColor"><text x="196" y="66">every change</text><text x="196" y="82">checked against</text><text x="196" y="98">a hand-labelled</text><text x="196" y="114">set</text></g>'
        return f'<svg viewBox="-2 0 304 156" role="img" aria-labelledby="pipt"><title id="pipt">Pipeline stages: statements and emails, extract to a schema, match merchant, deduplicate, human review. Every change to the pipeline is checked against a hand-labelled set.</title>{g}</svg>'
    return ""

CAPTION = {
    "swap": "How the bias test works.",
    "grid45": "45 of 45 published scores reproduced before any comparison.",
    "runs": "Method sketch, not real data: align the runs, then forecast.",
    "pipe": "Every change checked against a hand-labelled set.",
}

def eros_nums(cls="nums"):
    return f'''<div class="{cls}"><dl><div><dt>Policies in PD-Sum</dt><dd>150</dd></div><div><dt>Labelled entities</dt><dd>9,094</dd></div></dl><dl><div><dt>Our extractor, F1</dt><dd>0.58</dd></div></dl></div>'''

def links10(p, cls="links"):
    out = []
    if p.get("href"):
        out.append(f'<a class="go" href="{p["href"]}">Read the paper {ICON_EXT}</a>')
        out.append(f'<a href="{ARXIV}">arXiv {ICON_EXT}</a>')
    else:
        out.append(f'<a class="go" href="/projects/{p["slug"]}">Read the write-up {ICON_ARROW}</a>')
    if p.get("code"):
        out.append(f'<a href="{p["code"]}">Code {ICON_EXT}</a>')
    return f'<p class="{cls}">{"".join(out)}</p>'

def copy_button(cls="copy"):
    return f'<button type="button" class="{cls}" data-copy="{EMAIL}"><span>Copy address</span></button>'

THEMER_FIX = ".themer button:focus-visible{outline:3px solid #111;outline-offset:2px}"

# Filter + theme + copy + scroll-spy. Fixes F8 (aliases, unknown -> all), F23 (hashchange),
# F29 (reset keeps focus), F1 (data-trackline announces a deep-linked track near the top).
JS10 = """<script>
(function(){
  var root=document.documentElement;
  function setTheme(k){root.dataset.theme=k;document.querySelectorAll('[data-set-theme]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setTheme===k)});try{localStorage.setItem('r9theme',k)}catch(e){}}
  var q=new URLSearchParams(location.search).get('theme'),saved=null;try{saved=localStorage.getItem('r9theme')}catch(e){}
  setTheme(q||saved||'racing');
  document.querySelectorAll('[data-set-theme]').forEach(function(b){b.addEventListener('click',function(){setTheme(b.dataset.setTheme)})});
  var LABEL={all:'All work',ai:'AI engineering',nlp:'NLP',robotics:'Robotics and vision'};
  var ALIAS={ml:'ai','ai-engineering':'ai',engineering:'ai',vision:'robotics',robot:'robotics',cv:'robotics',language:'nlp'};
  function norm(t){t=(t||'all').toLowerCase();t=ALIAS[t]||t;return LABEL[t]?t:'all'}
  var groups=document.querySelectorAll('[data-filter]');
  function apply(t){
    t=norm(t);
    groups.forEach(function(group){
      group.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.track===t)});
    });
    var n=0,total=0,seen={};
    document.querySelectorAll('[data-tracks]').forEach(function(item){var show=t==='all'||item.dataset.tracks.split(' ').indexOf(t)!==-1;item.hidden=!show;var k=item.dataset.key;if(k&&!seen[k]){seen[k]=1;total++;if(show)n++}});
    document.querySelectorAll('[data-count]').forEach(function(c){c.textContent=t==='all'?'Showing all '+total+' projects':'Showing '+n+' of '+total+' projects: '+LABEL[t]});
    document.querySelectorAll('[data-reset]').forEach(function(r){r.hidden=(t==='all')});
    document.querySelectorAll('[data-trackline]').forEach(function(el){el.hidden=(t==='all');var a=el.querySelector('a');if(a)a.textContent='Showing '+n+' '+LABEL[t]+' projects of '+total+'. Jump to them'});
    return t;
  }
  function fromHash(){var m=location.hash.match(/track=([\\w-]+)/);apply(m?m[1]:'all')}
  groups.forEach(function(group){group.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var t=apply(b.dataset.track);history.replaceState(null,'',t==='all'?location.pathname+location.search:'#track='+t)})})});
  document.querySelectorAll('[data-reset]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();apply('all');history.replaceState(null,'',location.pathname+location.search);var b=document.querySelector('[data-filter] button[data-track=all]');if(b)b.focus()})});
  window.addEventListener('hashchange',function(){if(/track=/.test(location.hash))fromHash()});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!id||/track=/.test(id))return;var el=document.getElementById(id);if(!el)return;if(el.hidden||el.closest('[hidden]')){e.preventDefault();apply('all');history.replaceState(null,'',location.pathname+location.search);el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});var h=el.querySelector('h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}});
  if(/track=/.test(location.hash))fromHash();
  document.querySelectorAll('[data-copy]').forEach(function(b){var s=b.querySelector('span'),orig=s.textContent;b.addEventListener('click',function(){var live=document.getElementById('live');var done=function(){s.textContent='Copied';if(live)live.textContent='Address copied';setTimeout(function(){s.textContent=orig},2000)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(b.dataset.copy).then(done,function(){s.textContent=b.dataset.copy;if(live)live.textContent='Copy failed. The address is '+b.dataset.copy})}else{s.textContent=b.dataset.copy}})});
  var spy=document.querySelectorAll('[data-spy] a[href^="#"]');
  if(spy.length&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){spy.forEach(function(a){a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
    spy.forEach(function(a){var h=a.getAttribute('href');if(h.length>1&&h!=='#top'){var s=document.querySelector(h);if(s)io.observe(s)}});
  }
})();
</script>"""

def doc10(title, fonts, css, body):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet">
<style>{theme_css()}
{THEME_WIDGET_CSS}
{THEMER_FIX}
{css}</style></head><body>{body}<div aria-live="polite" class="vh" id="live"></div>{theme_widget()}{JS10}</body></html>'''

def filter_buttons(listid, cls, counts=True):
    b = ""
    for k, v in [("all", "All work")] + TRACKS:
        c = f' <span class="n">{tcount(k)}</span>' if counts else ""
        b += f'<button type="button" data-track="{k}" aria-pressed="{str(k=="all").lower()}">{v}{c}</button>'
    return f'<div class="{cls}" role="group" aria-label="Show projects for one track" data-filter="{listid}">{b}</div>'

TOOLS = "Python, PyTorch, Hugging Face, React and Java."  # TypeScript dropped: not in any source
