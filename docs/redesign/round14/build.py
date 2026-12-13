"""Round 14: three vibe concepts (warm + technical). Mockups only.
Facts come from src/data/home.ts and src/data/site.ts; the question framing is new wording of the same facts."""
import re, pathlib, html
ROOT = pathlib.Path(__file__).resolve().parents[3]
art = (ROOT/'src/components/Home/art.ts').read_text()
TOPO = re.search(r"TOPO_INNER\s*=\s*(`|')(.*?)\1", art, re.S).group(2)
TOPO_VB = '0 0 1440 760'
IMG = '../round12/img/'
E = html.escape
import json as _j
DG = _j.loads((pathlib.Path(__file__).with_name('diagrams.json')).read_text())
ACC = '#0b6e5a'

P = [
 dict(k='wbv', dg='swap', cap='How the bias test works.', t='Word Before the Verdict', when='Fall 2026', where='CS 546, UIUC', href='/projects/word-before-the-verdict',
      q='Do LLM judges change their verdict when the answer order, a cited source or recency changes?',
      a='Position bias showed up mainly in older small models, such as Llama 3.1 8B and Mistral 7B.',
      more='A meta-judge overcorrected. Only a reviewer stronger than the judge reliably helped.',
      part='I built the shared evaluation harness for a six-person team: benchmark ingestion, overnight sweeps and a results dashboard.',
      stat=('Position bias', 'mainly in older small models'), tags=['NLP', 'LLM evaluation']),
 dict(k='binocular', dg='grid45', cap='45 of 45 published scores reproduced before any comparison.', t='Binocular', when='Fall 2026', where='CS 444, UIUC', href='/projects/binocular',
      q='Do two frozen foundation models, SAM3 and DINOv3, segment camouflaged objects better together?',
      a="Before comparing anything, our evaluation code reproduced SAM2-UNeXT's published scores on 45 of 45 dataset and metric pairs.",
      more='In controlled swaps, DINOv3 beat ViT-L by 0.57 S-measure points on a 0 to 100 scale.',
      part='Data pipelines, validation tuning and the evaluation code, with Kinjalk Parth and Yashwin Agrawal.',
      stat=('45/45', 'published scores reproduced'), tags=['Vision', 'Evaluation']),
 dict(k='railtec', dg='runs', cap='Method sketch, not real data: align the runs, then forecast.', t='Railway track forecasting', when='Fall 2026 to now', where='RailTEC, UIUC', href='/projects/railtec',
      q='How fast does railway track alignment degrade between maintenance cycles?',
      a='In progress. Align noisy inspection-car runs, measure how much of each signal is sensor noise, then forecast 1 to 12 months out.',
      more='Results stay internal for now.',
      part='Data pipeline, noise analysis and gradient-boosted forecasting models.',
      stat=('1–12 mo', 'forecast horizon'), tags=['Time series', 'Research']),
 dict(k='expense', dg='pipe', cap='Every change checked against a hand-labelled set.', t='Expense extractor', when='2026', where='Personal project', href='/projects/expense-extractor',
      q='Can an LLM turn bank statements and emails into expense records without counting a purchase twice?',
      a='I built a hand-labelled ground-truth set first, so every change is checked against it.',
      more='Nothing reaches the database without passing a review screen.',
      part='Solo: design, pipeline, evaluation and review UI.',
      stat=('Reviewed', 'every record, before it reaches the database'), tags=['LLM pipeline']),
 dict(k='eros', t='EROS', when='2024', where='LREC-COLING 2024', href='https://aclanthology.org/2024.lrec-main.551',
      q='Can privacy-policy summaries be steered toward the details people actually care about?',
      a='Our span-based extractor set the state of the art on privacy-entity extraction at 0.58 F1.',
      more='PD-Sum: 150 policies, 9,094 labelled entities.',
      part='Co-author, with Joykirat Singh, Sehban Fazili and Md. Shad Akhtar.',
      stat=('0.58 F1', 'state of the art'), tags=['NLP', 'Paper']),
]
X = [('Aug 2026 – May 2028', 'MCS, University of Illinois Urbana-Champaign', 'AI systems focus. Deep learning for vision, advanced NLP, then robot learning.'),
     ('Fall 2026 – now', 'Data science, RailTEC at UIUC', 'Forecasting railway track degradation from inspection-car runs.'),
     ('2023 – 2026', 'Software Engineer II, Goldman Sachs', 'Built and ran a high-throughput Secure-SDLC platform on Spring Boot and AWS. Built a RAG prototype over internal governance policies.'),
     ('2020 – 2021', 'Founding engineer, Memboro', 'A creator subscription platform: React, Next.js, Django, Razorpay.'),
     ('2019 – 2023', 'B.Tech CS, IIIT Delhi', 'NLP research in the LCS2 lab, which led to the EROS paper.')]

FONTS = {
 'w1': 'family=Figtree:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500',
 'w2': 'family=Schibsted+Grotesk:wght@400;500;600;700;800&family=Fragment+Mono',
 'w3': 'family=Onest:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500',
}
def head(key, title, css):
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?{FONTS[key]}&display=swap" rel="stylesheet"><style>{css}</style></head><body>'''
def topo(cls='topo'):
    return f'<svg class="{cls}" viewBox="{TOPO_VB}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{TOPO}</svg>'
def fig(p, cls='fig'):
    if 'dg' not in p: return ''
    d = DG[p['dg']]
    return f'<figure class="{cls}"><svg viewBox="{d["viewBox"]}" role="img" aria-labelledby="{d["titleId"]}">{d["inner"]}</svg><figcaption>{E(p["cap"])}</figcaption></figure>'
def arrow():
    return '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def check():
    return '<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def dot():
    return '<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'

BASE = f'''*{{box-sizing:border-box;min-width:0}}html{{-webkit-text-size-adjust:100%;scroll-padding-top:72px}}body{{margin:0;overflow-x:clip;-webkit-font-smoothing:antialiased}}
img{{display:block;max-width:100%;height:auto}}a{{color:inherit;text-underline-offset:.2em;text-decoration-thickness:1px}}
.wrap{{max-width:1160px;margin:0 auto;padding:0 28px}}.ic{{width:16px;height:16px;vertical-align:-3px;margin-left:4px}}
.ck{{width:18px;height:18px;flex:none}}::selection{{background:{ACC};color:#fff}}:focus-visible{{outline:2px solid {ACC};outline-offset:3px;border-radius:2px}}
.btn{{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 22px;background:{ACC};color:#fff;text-decoration:none;font-weight:600;border-radius:999px}}
.btn:hover{{background:#095a4a}}.fig{{margin:0;color:{ACC}}}.fig svg{{width:100%;height:auto;display:block}}.fig figcaption{{margin-top:8px;font-size:14px;color:#6a6e6c}}.topo{{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;color:#a9b4ae}}
@media(max-width:640px){{.wrap{{padding:0 20px}}}}'''

# ---------- W1: a note from Rohan (warm first) ----------
def w1():
    css = BASE + f'''
body{{font:400 18px/1.6 Figtree,system-ui,sans-serif;color:#1d1f1e;background:#fbfaf8}}
.mono{{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:.82em;letter-spacing:-.01em}}
nav{{display:flex;justify-content:space-between;align-items:center;padding:22px 0}}nav b{{font-weight:700}}nav .r{{display:flex;gap:26px;color:#525654}}nav .r a{{text-decoration:none}}nav .r a:hover{{color:#1d1f1e}}
.hero{{position:relative;padding:40px 0 90px;overflow:hidden}}.hero .topo{{opacity:.45;-webkit-mask-image:linear-gradient(180deg,transparent,#000 60%);mask-image:linear-gradient(180deg,transparent,#000 60%)}}
.hgrid{{position:relative;display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:64px;align-items:start}}
.ph{{border-radius:28px;overflow:hidden;aspect-ratio:4/5;transform:rotate(-2deg);box-shadow:0 18px 40px -18px rgba(20,30,25,.35)}}.ph img{{width:100%;height:100%;object-fit:cover}}
.hi{{font:600 20px/1.2 Figtree;color:{ACC};margin:6px 0 14px}}
h1{{font:600 clamp(36px,4.6vw,58px)/1.06 Figtree;letter-spacing:-.025em;margin:0;max-width:16ch;text-wrap:balance}}
.lede{{font-size:21px;line-height:1.55;color:#3c403e;max-width:36em;margin:26px 0 0}}.lede a{{color:{ACC};font-weight:600}}
.act{{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:34px}}.act a:not(.btn){{font-weight:500}}
.open{{display:inline-flex;align-items:center;gap:10px;margin-top:22px;padding:8px 14px;border:1px solid #d9dcd9;border-radius:999px;font-size:16px;color:#3c403e;background:#fff}}.open i{{width:8px;height:8px;border-radius:50%;background:{ACC};box-shadow:0 0 0 4px #0b6e5a22}}
h2{{font:600 30px/1.2 Figtree;letter-spacing:-.015em;margin:0 0 8px}}.sub{{color:#525654;margin:0 0 40px;max-width:40em}}
.work{{padding:80px 0 40px;border-top:1px solid #e6e4df}}
.note{{display:grid;grid-template-columns:minmax(0,160px) minmax(0,1fr) minmax(0,280px);gap:40px;padding:36px 0;border-bottom:1px solid #e6e4df}}
.note .m{{color:#6a6e6c;font-size:15px;line-height:1.5}}.note .m .mono{{display:block;color:#1d1f1e;margin-bottom:2px}}
.note h3{{font:600 24px/1.25 Figtree;margin:0 0 10px;letter-spacing:-.01em}}
.q{{font-size:19px;color:#3c403e;margin:0}}.q::before{{content:"Asked: ";color:#6a6e6c}}
.a{{margin:14px 0 0;font-size:21px;line-height:1.45;font-weight:500;color:#123d33;max-width:34em}}.a::before{{content:"Found: ";color:{ACC};font-weight:600}}
.more{{margin:8px 0 0;color:#525654}}.part{{margin:12px 0 0;color:#6a6e6c;font-size:16px}}
.go{{display:inline-block;margin-top:14px;color:{ACC};font-weight:600;text-decoration:none}}.go:hover{{text-decoration:underline}}
.xp{{padding:70px 0}}.xp ol{{list-style:none;margin:0;padding:0}}.xp li{{display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:40px;padding:18px 0;border-bottom:1px solid #eeece8}}
.xp li b{{font-weight:600}}.xp li p{{margin:2px 0 0;color:#525654;font-size:16px}}
.end{{padding:70px 0 90px;border-top:1px solid #e6e4df}}.end h2{{font-size:clamp(30px,3.6vw,44px)}}.end p{{color:#3c403e;max-width:34em}}
@media(max-width:1000px){{.note{{grid-template-columns:minmax(0,160px) minmax(0,1fr)}}.note>div:last-child{{grid-column:2;max-width:320px}}}}
@media(max-width:860px){{.hgrid{{grid-template-columns:1fr;gap:28px}}.ph{{max-width:200px}}.note,.xp li{{grid-template-columns:1fr;gap:8px}}.note>div:last-child{{grid-column:auto}}}}
@media(max-width:640px){{nav .r a.h{{display:none}}.lede{{font-size:19px}}.a{{font-size:19px}}}}'''
    notes = ''.join(f'''<article class="note"><div class="m"><span class="mono">{E(p['when'])}</span>{E(p['where'])}</div><div>
<h3>{E(p['t'])}</h3><p class="q">{E(p['q'])}</p><p class="a">{E(p['a'])}</p><p class="more">{E(p['more'])}</p><p class="part">My part: {E(p['part'])}</p>
<a class="go" href="{p['href']}">Read the write-up{arrow()}</a></div><div>{fig(p)}</div></article>''' for p in P)
    xp = ''.join(f'<li><span class="mono">{E(d)}</span><div><b>{E(t)}</b><p>{E(x)}</p></div></li>' for d, t, x in X)
    return head('w1', 'W1 · A note from Rohan', css) + f'''
<div class="wrap"><nav><b>Rohan Jain</b><div class="r"><a href="#work">Work</a><a class="h" href="#xp">Experience</a><a href="mailto:rohan.jain02@gmail.com">Email</a></div></nav></div>
<header class="hero">{topo()}<div class="wrap hgrid"><div class="ph"><img src="{IMG}rohan-portrait-crop.jpg" alt="Rohan Jain" width="800" height="1000"></div>
<div><p class="hi">Hi, I'm Rohan.</p><h1>I build AI systems, then check whether they hold up on real data.</h1>
<p class="lede">I spent three years at Goldman Sachs shipping production software. Now I'm doing an MCS at UIUC, testing LLM judges, vision models and railway sensor data. My favourite recent result: <a href="#wbv">position bias in LLM judges showed up mainly in older small models</a>.</p>
<div class="act"><a class="btn" href="mailto:rohan.jain02@gmail.com">Email me</a><a href="https://www.linkedin.com/in/rohanj02/">LinkedIn</a><a href="https://github.com/rohanj-02">GitHub</a><a href="#">Résumé</a></div>
<span class="open"><i></i>Open to Summer 2027 AI/ML engineering internships</span></div></div></header>
<main><section class="work wrap" id="work"><h2>What I've been testing</h2><p class="sub">Each project started with a question. Here's what I asked, and what I found.</p>{notes}</section>
<section class="xp wrap" id="xp"><h2>Where I've been</h2><ol>{xp}</ol></section>
<section class="end wrap"><h2>Hiring for Summer 2027?</h2><p>I'd love to hear what your team is building. The quickest way to reach me is email.</p>
<div class="act"><a class="btn" href="mailto:rohan.jain02@gmail.com">rohan.jain02@gmail.com</a><a href="https://www.linkedin.com/in/rohanj02/">LinkedIn</a><a href="https://github.com/rohanj-02">GitHub</a></div></section></main></body></html>'''

# ---------- W2: results first (technical first) ----------
def w2():
    css = BASE + f'''
body{{font:400 17px/1.6 "Schibsted Grotesk",system-ui,sans-serif;color:#151716;background:#fff}}
.mono{{font-family:"Fragment Mono",ui-monospace,monospace;letter-spacing:-.01em}}
nav{{display:flex;justify-content:space-between;align-items:center;padding:20px 0;font-size:16px}}nav .r{{display:flex;gap:24px;color:#4d524f}}nav .r a{{text-decoration:none}}
.hero{{position:relative;padding:56px 0 72px;overflow:hidden;border-bottom:1px solid #e7e9e8}}.hero .topo{{opacity:.35;-webkit-mask-image:linear-gradient(90deg,transparent 35%,#000);mask-image:linear-gradient(90deg,transparent 35%,#000)}}
.hgrid{{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,520px);gap:56px;align-items:center}}
.who{{display:flex;align-items:center;gap:14px}}.who img{{width:64px;height:64px;border-radius:50%;object-fit:cover}}.who b{{display:block;font-size:19px}}.who span{{color:#4d524f;font-size:15px}}
h1{{font:800 clamp(38px,5vw,64px)/1.02 "Schibsted Grotesk";letter-spacing:-.035em;margin:28px 0 0;text-wrap:balance}}
.lede{{font-size:19px;color:#3a3f3c;max-width:32em;margin:20px 0 0}}
.act{{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:30px}}.act a:not(.btn){{font-weight:500}}
.btn{{border-radius:8px}}.open{{margin:20px 0 0;color:#3a3f3c;font-size:15px}}.open b{{color:{ACC}}}
.log{{background:#f6f7f6;border:1px solid #e2e5e3;border-radius:16px;padding:22px 24px}}
.log h2{{font:600 13px/1 "Fragment Mono",monospace;color:#5d625f;margin:0 0 14px;letter-spacing:.02em}}
.log a{{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:start;padding:14px 0;border-top:1px solid #e2e5e3;text-decoration:none}}
.log a:first-of-type{{border-top:0}}.log .ck{{color:{ACC};margin-top:3px}}.log .w .ck{{color:#8a8f8c}}
.log .n{{font:500 22px/1.15 "Fragment Mono",monospace;color:#151716;letter-spacing:-.02em}}.log .l{{display:block;color:#3a3f3c;font-size:15px;margin-top:4px}}
.log .p{{font-size:13px;color:#5d625f;white-space:nowrap;margin-top:6px}}.log a:hover .l{{color:{ACC}}}
h2.s{{font:800 34px/1.1 "Schibsted Grotesk";letter-spacing:-.025em;margin:0}}.work{{padding:80px 0 30px}}.shead{{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:28px}}.shead p{{margin:0;color:#4d524f;max-width:30em}}
.card{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);gap:40px;padding:34px 0;border-top:1px solid #e7e9e8}}
.card h3{{font:700 23px/1.2 "Schibsted Grotesk";margin:0;letter-spacing:-.015em}}.card .m{{font-size:14px;color:#5d625f;margin:4px 0 0}}
.card .q{{margin:16px 0 0;color:#3a3f3c}}.card .a{{margin:10px 0 0;font-weight:600;font-size:18px}}.card .more{{margin:6px 0 0;color:#4d524f}}
.card .part{{margin:10px 0 0;color:#5d625f;font-size:15px}}.go{{display:inline-block;margin-top:12px;color:{ACC};font-weight:600;text-decoration:none}}
.stat{{align-self:start;border-left:1px solid #e7e9e8;padding-left:24px}}.stat b{{display:block;font:500 clamp(30px,3vw,40px)/1 "Fragment Mono",monospace;color:{ACC};letter-spacing:-.03em}}.stat span{{display:block;margin-top:8px;color:#4d524f;font-size:15px}}.stat .fig{{margin-top:24px}}
.tags{{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}}.tags span{{font-size:13px;padding:3px 10px;border-radius:999px;background:#f1f3f2;color:#3a3f3c}}
.xp{{padding:60px 0}}.xp table{{width:100%;border-collapse:collapse}}.xp td{{padding:14px 0;border-top:1px solid #e7e9e8;vertical-align:top}}.xp td:first-child{{width:200px;color:#5d625f;font-size:14px}}.xp b{{font-weight:600}}.xp p{{margin:2px 0 0;color:#4d524f;font-size:15px}}
.end{{padding:60px 0 80px;border-top:1px solid #e7e9e8}}
@media(max-width:900px){{.hgrid{{grid-template-columns:1fr;gap:36px}}.card{{grid-template-columns:1fr;gap:16px}}.stat{{border-left:0;padding-left:0}}.shead{{display:block}}.shead p{{margin-top:8px}}}}
@media(max-width:640px){{.xp td:first-child{{width:110px}}.log{{padding:16px}}.log .p{{display:none}}}}'''
    log = ''.join(f'''<a href="#{p['k']}" class="{'w' if p['k'] in ('railtec',) else ''}">{dot() if p['k']=='railtec' else check()}<span><span class="n">{E(p['stat'][0])}</span><span class="l">{E(p['stat'][1])} · {E(p['t'])}</span></span><span class="p mono">{E(p['when'])}</span></a>''' for p in P if p['k'] != 'expense')
    cards = ''.join(f'''<article class="card" id="{p['k']}"><div><h3>{E(p['t'])}</h3><p class="m mono">{E(p['when'])} · {E(p['where'])}</p>
<p class="q">{E(p['q'])}</p><p class="a">{E(p['a'])}</p><p class="more">{E(p['more'])}</p><p class="part">My part: {E(p['part'])}</p>
<div class="tags">{''.join(f'<span>{E(t)}</span>' for t in p['tags'])}</div><a class="go" href="{p['href']}">Read the write-up{arrow()}</a></div>
<div class="stat"><b>{E(p['stat'][0])}</b><span>{E(p['stat'][1])}</span>{fig(p)}</div></article>''' for p in P)
    xp = ''.join(f'<tr><td class="mono">{E(d)}</td><td><b>{E(t)}</b><p>{E(x)}</p></td></tr>' for d, t, x in X)
    return head('w2', 'W2 · Results first', css) + f'''
<div class="wrap"><nav><b>Rohan Jain</b><div class="r"><a href="#work">Work</a><a href="#xp">Experience</a><a href="mailto:rohan.jain02@gmail.com">Email</a></div></nav></div>
<header class="hero">{topo()}<div class="wrap hgrid"><div><div class="who"><img src="{IMG}rohan-face.jpg" alt="" width="480" height="480"><div><b>Rohan Jain</b><span>MCS at UIUC · 3 years at Goldman Sachs</span></div></div>
<h1>I build AI systems and check they hold up on real data.</h1><p class="lede">Before I trust a result, I reproduce the baseline and measure the noise. These are the results that survived.</p>
<div class="act"><a class="btn" href="mailto:rohan.jain02@gmail.com">Email me</a><a href="https://www.linkedin.com/in/rohanj02/">LinkedIn</a><a href="https://github.com/rohanj-02">GitHub</a><a href="#">Résumé</a></div>
<p class="open"><b>●</b> Open to Summer 2027 AI/ML engineering internships</p></div>
<div class="log" aria-labelledby="lg"><h2 id="lg">Recent results</h2>{log}</div></div></header>
<main><section class="work wrap" id="work"><div class="shead"><h2 class="s">Work</h2><p>What I asked, what I found and what I built to find it.</p></div>{cards}</section>
<section class="xp wrap" id="xp"><h2 class="s" style="margin-bottom:20px">Experience</h2><table>{xp}</table></section>
<section class="end wrap"><h2 class="s">Hiring for Summer 2027?</h2><div class="act"><a class="btn" href="mailto:rohan.jain02@gmail.com">rohan.jain02@gmail.com</a><a href="https://www.linkedin.com/in/rohanj02/">LinkedIn</a><a href="https://github.com/rohanj-02">GitHub</a></div></section></main></body></html>'''

# ---------- W3: right now (warm + technical) ----------
def w3():
    css = BASE + f'''
body{{font:400 17px/1.6 Onest,system-ui,sans-serif;color:#191b1a;background:#f6f6f4}}
.mono{{font-family:"Spline Sans Mono",ui-monospace,monospace;font-size:.86em}}
nav{{display:flex;justify-content:space-between;align-items:center;padding:20px 0}}nav .r{{display:flex;gap:24px;color:#4f5351}}nav .r a{{text-decoration:none}}
.hero{{padding:24px 0 80px}}.hgrid{{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:56px;align-items:stretch}}
.ph{{position:relative;border-radius:24px;overflow:hidden;min-height:560px;background:#dfe3e0}}.ph img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}
.ph .topo{{z-index:1;color:#fff;opacity:.35;mix-blend-mode:screen}}
.ph figcaption{{position:absolute;left:18px;bottom:18px;z-index:2;background:rgba(255,255,255,.92);border-radius:999px;padding:8px 14px;font-size:15px;display:flex;gap:8px;align-items:center}}.ph figcaption i{{width:8px;height:8px;border-radius:50%;background:{ACC}}}
h1{{font:700 clamp(40px,5vw,66px)/1.02 Onest;letter-spacing:-.035em;margin:18px 0 0}}h1 span{{display:block;font-weight:400;color:#4f5351;font-size:.62em;letter-spacing:-.02em;margin-top:8px}}
.now{{margin:34px 0 0;padding:0;list-style:none;border-top:1px solid #dcdedb}}
.now li{{display:grid;grid-template-columns:minmax(0,130px) minmax(0,1fr);gap:18px;padding:14px 0;border-bottom:1px solid #dcdedb}}
.now .k{{color:#6a6e6c;font-size:15px;padding-top:2px}}.now .v{{font-size:18px}}.now .v a{{color:{ACC};font-weight:600;text-decoration:none}}.now .v a:hover{{text-decoration:underline}}
.act{{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:30px}}.act a:not(.btn){{font-weight:500}}
h2{{font:700 34px/1.1 Onest;letter-spacing:-.025em;margin:0}}.work{{padding:40px 0 20px}}.work>p{{color:#4f5351;margin:8px 0 28px}}
.grid{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}}
.tile{{background:#fff;border:1px solid #e3e5e2;border-radius:20px;padding:26px 26px 22px;display:flex;flex-direction:column}}
.tile.big{{grid-column:span 2;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:32px}}
.tile .m{{font-size:14px;color:#6a6e6c}}.tile h3{{font:700 22px/1.2 Onest;margin:6px 0 0;letter-spacing:-.015em}}
.tile .q{{margin:12px 0 0;color:#4f5351}}.tile .a{{margin:14px 0 0;font-size:19px;line-height:1.4;font-weight:500}}.tile .more{{margin:8px 0 0;color:#4f5351;font-size:16px}}
.tile .part{{margin:12px 0 0;color:#6a6e6c;font-size:15px}}.tf{{margin-top:20px;max-width:340px}}.tile .go{{margin-top:auto;padding-top:16px;color:{ACC};font-weight:600;text-decoration:none}}
.stat{{display:flex;flex-direction:column;justify-content:center;border-radius:14px;background:#f1f4f2;padding:24px}}.stat b{{font:500 clamp(40px,5vw,64px)/1 "Spline Sans Mono",monospace;color:{ACC};letter-spacing:-.04em}}.stat span{{margin-top:10px;color:#4f5351}}
.xp{{padding:70px 0 40px}}.xp ol{{list-style:none;margin:20px 0 0;padding:0}}.xp li{{display:grid;grid-template-columns:minmax(0,200px) minmax(0,1fr);gap:24px;padding:16px 0;border-top:1px solid #dcdedb}}.xp b{{font-weight:600}}.xp p{{margin:2px 0 0;color:#4f5351;font-size:15px}}
.end{{margin:40px 0 0;padding:64px 0 80px;background:#fff;border-top:1px solid #e3e5e2}}
@media(max-width:900px){{.hgrid{{grid-template-columns:1fr;gap:28px}}.ph{{min-height:0;aspect-ratio:4/3}}.grid{{grid-template-columns:1fr}}.tile.big{{grid-column:auto;grid-template-columns:1fr}}.xp li{{grid-template-columns:1fr;gap:4px}}}}
@media(max-width:640px){{.now li{{grid-template-columns:1fr;gap:2px}}.ph{{aspect-ratio:1/1}}}}'''
    def tile(p, big=False):
        body = f'''<div><span class="m mono">{E(p['when'])} · {E(p['where'])}</span><h3>{E(p['t'])}</h3><p class="q">{E(p['q'])}</p><p class="a">{E(p['a'])}</p><p class="more">{E(p['more'])}</p><p class="part">My part: {E(p['part'])}</p>{'' if big else fig(p, 'fig tf')}</div>'''
        if big:
            return f'<article class="tile big" id="{p["k"]}">{body}<div class="stat"><b>{E(p["stat"][0])}</b><span>{E(p["stat"][1])}</span>{fig(p, "fig tf")}<a class="go" href="{p["href"]}">Read the write-up{arrow()}</a></div></article>'
        return f'<article class="tile" id="{p["k"]}">{body}<a class="go" href="{p["href"]}">Read the write-up{arrow()}</a></article>'
    tiles = tile(P[1], True) + ''.join(tile(p) for p in (P[0], P[4], P[2], P[3]))
    xp = ''.join(f'<li><span class="mono">{E(d)}</span><div><b>{E(t)}</b><p>{E(x)}</p></div></li>' for d, t, x in X)
    now = [('Studying', 'MCS at UIUC, with an AI systems focus'),
           ('Testing', 'whether LLM judges change their verdict when you swap the answer order. <a href="#wbv">Position bias showed up mainly in older small models.</a>'),
           ('Building', 'an expense extractor that checks every change against a hand-labelled set'),
           ('Before', 'three years at Goldman Sachs, shipping a high-throughput platform on Spring Boot and AWS'),
           ('Looking for', 'a Summer 2027 AI/ML engineering internship')]
    nowh = ''.join(f'<li><span class="k">{k}</span><span class="v">{v}</span></li>' for k, v in now)
    return head('w3', 'W3 · Right now', css) + f'''
<div class="wrap"><nav><b>Rohan Jain</b><div class="r"><a href="#work">Work</a><a href="#xp">Experience</a><a href="mailto:rohan.jain02@gmail.com">Email</a></div></nav></div>
<header class="hero"><div class="wrap hgrid"><figure class="ph" style="margin:0">{topo()}<img src="{IMG}rohan-portrait-crop.jpg" alt="Rohan Jain" width="800" height="1000"><figcaption><i></i>Open to Summer 2027 internships</figcaption></figure>
<div><h1>Hi, I'm Rohan.<span>Here's what I'm up to.</span></h1><ul class="now">{nowh}</ul>
<div class="act"><a class="btn" href="mailto:rohan.jain02@gmail.com">Email me</a><a href="https://www.linkedin.com/in/rohanj02/">LinkedIn</a><a href="https://github.com/rohanj-02">GitHub</a><a href="#">Résumé</a></div></div></div></header>
<main><section class="work wrap" id="work"><h2>Things I've tested</h2><p>The question, what I found, and the part I did.</p><div class="grid">{tiles}</div></section>
<section class="xp wrap" id="xp"><h2>Experience</h2><ol>{xp}</ol></section>
<section class="end"><div class="wrap"><h2>Want to talk about Summer 2027?</h2><div class="act"><a class="btn" href="mailto:rohan.jain02@gmail.com">rohan.jain02@gmail.com</a><a href="https://www.linkedin.com/in/rohanj02/">LinkedIn</a><a href="https://github.com/rohanj-02">GitHub</a></div></div></section></main></body></html>'''

if __name__ == '__main__':
    for name, fn in [('w1', w1), ('w2', w2), ('w3', w3)]:
        pathlib.Path(__file__).with_name(name+'.html').write_text(fn())
    print('built')
