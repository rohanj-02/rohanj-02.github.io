"""Round 14b: two W1 variants with the template parts removed. Mockups only.
Same facts as build.py. Shared helpers come from build.py."""
import pathlib
from build import P, X, E, ACC, IMG, BASE, topo, fig, arrow

FONT = 'family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=IBM+Plex+Mono:wght@400;500'
MAIL = 'rohan.jain02@gmail.com'
LI = 'https://www.linkedin.com/in/rohanj02/'
GH = 'https://github.com/rohanj-02'
PK = {p['k']: p for p in P}


def head(title, css):
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?{FONT}&display=swap" rel="stylesheet"><style>{css}</style></head><body>'''


COMMON = BASE + f'''
body{{font:400 19px/1.6 "Bricolage Grotesque",system-ui,sans-serif;font-optical-sizing:auto;color:#1c1e1d;background:#fbfaf7}}
.mono{{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:.8em;letter-spacing:-.01em}}
.hl{{background:linear-gradient(transparent 58%,#0b6e5a2e 58%,#0b6e5a2e 92%,transparent 92%);-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 .1em}}
.go{{color:{ACC};font-weight:600;text-decoration:none;white-space:nowrap}}.go:hover{{text-decoration:underline}}
.top{{display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:22px 0;font-size:16px;color:#55595a}}.top b{{color:#1c1e1d;font-weight:650}}
.top nav{{display:flex;gap:24px}}.top a{{text-decoration:none}}.top a:hover{{color:#1c1e1d;text-decoration:underline}}
.part{{color:#666a68;font-size:16px;margin:10px 0 0}}
.fig figcaption{{font-size:13px}}
@media(max-width:640px){{body{{font-size:18px}}.top nav a.h{{display:none}}}}'''


# ---------- W1a: the letter ----------
def w1a():
    css = COMMON + f'''
.g{{display:grid;grid-template-columns:minmax(0,200px) minmax(0,640px) minmax(0,250px);gap:48px;justify-content:space-between}}
.letter{{position:relative;padding:56px 0 96px;overflow:hidden}}
.letter .topo{{left:auto;width:62%;opacity:.5;-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}}
.letter .g{{position:relative}}
.print{{align-self:start;margin:6px 0 0;background:#fff;padding:9px 9px 0;box-shadow:0 1px 2px rgba(0,0,0,.08),0 14px 30px -16px rgba(30,40,35,.4);transform:rotate(-2.5deg);width:200px}}
.print img{{aspect-ratio:4/5;object-fit:cover;width:100%}}.print figcaption{{padding:8px 2px 10px;color:#55595a}}
.open{{font-size:clamp(30px,3.3vw,40px);line-height:1.22;font-weight:500;letter-spacing:-.022em;margin:0;text-wrap:pretty}}.open b{{font-weight:700}}
.letter p:not(.open){{font-size:21px;line-height:1.58;color:#343837;margin:26px 0 0;text-wrap:pretty}}
.letter a{{text-decoration-color:#0b6e5a80}}.letter a:hover{{color:{ACC}}}
a.mail{{color:{ACC};font-weight:600;text-decoration-thickness:2px}}
h2{{font-size:clamp(26px,2.6vw,32px);line-height:1.2;font-weight:650;letter-spacing:-.015em;margin:0}}
.work{{padding:72px 0 24px;border-top:1px solid #e5e2db}}
.e{{padding:38px 0;border-bottom:1px solid #ece9e3}}.e:last-child{{border-bottom:0}}
.e .m{{color:#666a68;font-size:15px;line-height:1.5;padding-top:6px}}.e .m .mono{{display:block;color:#1c1e1d;font-size:14px}}
.e p,.e .lp{{margin:0;font-size:20px;line-height:1.6;color:#343837;text-wrap:pretty}}
.e h3{{display:inline;font:inherit;font-weight:700;color:#1c1e1d}}.e .q{{font-style:normal;color:#55595a}}
.e .f{{display:block;margin-top:12px;color:#123c32;font-weight:500;font-size:21px}}
.e .fig{{padding-top:6px}}.e .part{{font-size:16px;color:#666a68;margin-top:10px}}
.xp{{padding:64px 0;border-top:1px solid #e5e2db}}.xp ol{{list-style:none;margin:28px 0 0;padding:0}}
.xp li{{padding:12px 0}}.xp li .m{{color:#1c1e1d;padding-top:4px}}.xp li p{{margin:0;color:#43474a;font-size:18px}}.xp li b{{color:#1c1e1d;font-weight:650}}
.ps{{padding:64px 0 100px;border-top:1px solid #e5e2db}}.ps p{{font-size:22px;line-height:1.55;margin:0;color:#343837}}.ps p+p{{margin-top:22px}}
.sig{{font-size:30px;font-weight:650;letter-spacing:-.02em;color:#1c1e1d}}
@media(max-width:1080px){{.g{{grid-template-columns:minmax(0,170px) minmax(0,1fr);gap:40px}}.g>.side{{grid-column:2;max-width:340px}}.print{{width:170px}}}}
@media(max-width:760px){{.g{{grid-template-columns:1fr;gap:14px}}.g>.side{{grid-column:auto}}.letter{{padding:28px 0 64px}}.print{{width:150px;margin-bottom:14px}}
.letter .topo{{width:100%;opacity:.35}}.e .m{{padding-top:0}}.e .m .mono{{display:inline;margin-right:8px}}.xp li .m{{font-size:13px}}.letter p:not(.open){{font-size:19px}}.e p{{font-size:18px}}.e .f{{font-size:19px}}.ps p{{font-size:20px}}}}'''
    ents = ''.join(f'''<article class="e g" id="{p['k']}"><div class="m"><span class="mono">{E(p['when'])}</span>{E(p['where'])}</div>
<div><div class="lp"><h3>{E(p['t'])}.</h3> <span class="q">{E(p['q'])}</span><span class="f"><span class="hl">{E(p['a'])}</span></span></div>
<p style="margin-top:10px;font-size:18px;color:#55595a">{E(p['more'])}</p><p class="part">My part: {E(p['part'])}</p>
<p style="margin-top:12px;font-size:17px"><a class="go" href="{p['href']}">Read the write-up{arrow()}</a></p></div>
<div class="side">{fig(p)}</div></article>''' for p in P)
    xp = ''.join(f'<li class="g"><span class="m mono">{E(d)}</span><p><b>{E(t)}.</b> {E(x)}</p></li>' for d, t, x in X)
    return head('W1a · The letter', css) + f'''
<div class="wrap top"><b>Rohan Jain</b><nav><a href="#work">Work</a><a class="h" href="#xp">Experience</a><a href="mailto:{MAIL}">Email</a></nav></div>
<header class="letter">{topo()}<div class="wrap g">
<figure class="print"><img src="{IMG}rohan-portrait-crop.jpg" alt="Rohan Jain" width="800" height="1000"><figcaption class="mono">Rohan, MCS at UIUC</figcaption></figure>
<div><p class="open"><b>Hi, I'm Rohan.</b> I build AI systems, then check whether they hold up on real data.</p>
<p>I spent three years at Goldman Sachs shipping production software. Now I'm doing an MCS at UIUC, testing LLM judges, vision models and railway sensor data. Before I compare anything, I make sure the baseline is right: on Binocular, our code matched <a href="#binocular">45 of 45 published scores</a> first.</p>
<p>I'm looking for a Summer 2027 AI/ML engineering internship. Email is the quickest way to reach me: <a class="mail" href="mailto:{MAIL}">{MAIL}</a>. I'm also on <a href="{LI}">LinkedIn</a> and <a href="{GH}">GitHub</a>, and here's my <a href="#">résumé</a>.</p></div>
<div></div></div></header>
<main><section class="work" id="work"><div class="wrap"><div class="g"><div></div><h2>Five things I've tested</h2><div></div></div>{ents}</div></section>
<section class="xp" id="xp"><div class="wrap"><div class="g"><div></div><h2>Where I've been</h2><div></div></div><ol>{xp}</ol></div></section>
<section class="ps"><div class="wrap g"><div></div><div><p>P.S. If your team is hiring for Summer 2027, I'd love to hear what you're building. Write to <a class="mail" href="mailto:{MAIL}">{MAIL}</a>.</p>
<p class="sig">Rohan</p></div><div></div></div></section></main></body></html>'''


# ---------- W1b: each project its own shape ----------
def w1b():
    css = COMMON + f'''
.hero{{position:relative;padding:48px 0 88px;overflow:hidden}}.hero .topo{{opacity:.42;-webkit-mask-image:linear-gradient(180deg,transparent,#000 55%);mask-image:linear-gradient(180deg,transparent,#000 55%)}}
.hg{{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,380px);gap:72px;align-items:center}}
h1{{font-size:clamp(40px,5.2vw,72px);line-height:1.02;font-weight:650;letter-spacing:-.03em;margin:0;text-wrap:balance}}h1 em{{font-style:normal;color:{ACC}}}
.lede{{font-size:22px;line-height:1.55;color:#343837;max-width:31em;margin:28px 0 0;text-wrap:pretty}}
.reach{{margin:34px 0 0;display:flex;flex-wrap:wrap;align-items:baseline;gap:10px 26px;font-size:18px}}
.reach a.mail{{font-size:24px;font-weight:650;color:{ACC};text-decoration-thickness:2px}}.reach a{{font-weight:500}}
.ph{{position:relative}}.ph img{{border-radius:22px;aspect-ratio:4/5;object-fit:cover;transform:rotate(2deg);box-shadow:0 22px 44px -22px rgba(20,30,25,.45)}}
.ph figcaption{{position:absolute;left:-26px;bottom:34px;background:#fbfaf7;border:1px solid #e1ded7;border-radius:12px;padding:10px 14px;font-size:15px;line-height:1.35;max-width:230px;transform:rotate(-1.5deg)}}.ph figcaption b{{color:{ACC}}}
h2{{font-size:clamp(30px,3.2vw,42px);line-height:1.1;font-weight:650;letter-spacing:-.025em;margin:0}}
.work{{padding:80px 0 20px;border-top:1px solid #e5e2db}}.work>.wrap>h2{{margin-bottom:12px}}
.p{{padding:52px 0;border-bottom:1px solid #ece9e3}}
.p .m{{color:#666a68;font-size:15px}}.p .m .mono{{color:#1c1e1d;margin-right:10px;font-size:14px}}
.p h3{{font-size:28px;line-height:1.15;font-weight:650;letter-spacing:-.02em;margin:6px 0 0}}
.p .q{{margin:12px 0 0;color:#55595a;font-size:19px}}.p .f{{margin:16px 0 0;font-size:23px;line-height:1.45;font-weight:500;color:#123c32;text-wrap:pretty}}
.p .more{{margin:10px 0 0;color:#55595a;font-size:18px}}.p .go{{display:inline-block;margin-top:16px}}
.split{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,460px);gap:64px;align-items:center}}
.band{{margin:28px 0 0;padding:28px 0;border-block:1px dashed #d8d5ce}}.band .fig svg{{max-height:150px}}.band .fig figcaption,.strip .fig figcaption{{text-align:center}}
.cols{{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;margin-top:8px}}
.strip .fig{{margin:22px 0 8px}}.strip .fig svg{{max-height:140px}}
.pair{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px}}.pair .p{{border-bottom:0}}.pair .fig{{max-width:300px;margin-top:22px}}
.pair h3{{font-size:24px}}.pair .f{{font-size:20px}}
.big{{font:500 clamp(54px,6vw,84px)/1 "IBM Plex Mono",monospace;color:{ACC};letter-spacing:-.05em;margin:22px 0 0}}
.xp{{padding:72px 0;border-top:1px solid #e5e2db}}.xp ol{{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:0 48px}}
.xp li{{padding:18px 0;border-top:1px solid #ece9e3}}.xp .mono{{color:{ACC}}}.xp b{{display:block;margin-top:4px;font-weight:650}}.xp p{{margin:4px 0 0;color:#55595a;font-size:17px}}
.end{{padding:72px 0 96px;border-top:1px solid #e5e2db}}.end p{{font-size:22px;color:#343837;margin:0;max-width:30em}}.end a.mail{{display:inline-block;margin-top:14px;font-size:clamp(26px,3.6vw,46px);font-weight:650;letter-spacing:-.025em;color:{ACC};text-decoration-thickness:2px;text-underline-offset:.15em}}
.end .reach{{margin-top:20px}}
@media(max-width:960px){{.hg,.split,.cols,.pair{{grid-template-columns:1fr;gap:28px}}.ph{{max-width:300px}}.ph figcaption{{left:auto;right:-10px}}.pair{{gap:0}}.pair .p+.p{{border-top:1px solid #ece9e3}}}}
@media(max-width:640px){{.hero{{padding:24px 0 64px}}.ph{{max-width:230px}}.ph figcaption{{position:static;transform:none;margin-top:14px;max-width:none}}.lede{{font-size:19px}}.p .f{{font-size:20px}}.p h3{{font-size:24px}}.reach a.mail{{font-size:20px}}}}'''

    def meta(p):
        return f'<div class="m"><span class="mono">{E(p["when"])}</span>{E(p["where"])}</div>'

    def txt(p, fl=True):
        return f'''<p class="q">{E(p['q'])}</p><p class="f"><span class="hl">{E(p['a'])}</span></p><p class="more">{E(p['more'])}</p><p class="part">My part: {E(p['part'])}</p><a class="go" href="{p['href']}">Read the write-up{arrow()}</a>'''

    w, b, r, x, s = (PK[k] for k in ('wbv', 'binocular', 'railtec', 'expense', 'eros'))
    work = f'''
<article class="p" id="wbv"><div class="split"><div>{meta(w)}<h3>{E(w['t'])}</h3>{txt(w)}</div><div>{fig(w)}</div></div></article>
<article class="p" id="binocular">{meta(b)}<h3>{E(b['t'])}</h3><div class="band">{fig(b)}</div>
<div class="cols"><div><p class="f"><span class="hl">{E(b['a'])}</span></p><p class="more">{E(b['more'])}</p></div><div><p class="q" style="margin-top:16px">{E(b['q'])}</p><p class="part">My part: {E(b['part'])}</p><a class="go" href="{b['href']}">Read the write-up{arrow()}</a></div></div></article>
<article class="p strip" id="railtec">{meta(r)}<h3>{E(r['t'])}</h3>{fig(r)}<div class="cols"><div><p class="q">{E(r['q'])}</p><p class="f"><span class="hl">{E(r['a'])}</span></p></div><div><p class="more" style="margin-top:12px">{E(r['more'])}</p><p class="part">My part: {E(r['part'])}</p><a class="go" href="{r['href']}">Read the write-up{arrow()}</a></div></div></article>
<div class="pair"><article class="p" id="expense">{meta(x)}<h3>{E(x['t'])}</h3>{txt(x)}{fig(x)}</article>
<article class="p" id="eros">{meta(s)}<h3>{E(s['t'])}</h3><p class="big">0.58 F1</p>{txt(s)}</article></div>'''
    xp = ''.join(f'<li><span class="mono">{E(d)}</span><b>{E(t)}</b><p>{E(xx)}</p></li>' for d, t, xx in X)
    return head('W1b · Each project its own shape', css) + f'''
<div class="wrap top"><b>Rohan Jain</b><nav><a href="#work">Work</a><a class="h" href="#xp">Experience</a><a href="mailto:{MAIL}">Email</a></nav></div>
<header class="hero">{topo()}<div class="wrap hg"><div>
<h1><em>Hi, I'm Rohan.</em> I build AI systems, then check whether they hold up on real data.</h1>
<p class="lede">Three years shipping production software at Goldman Sachs, now an MCS at UIUC. I'm looking for a Summer 2027 AI/ML engineering internship.</p>
<p class="reach"><a class="mail" href="mailto:{MAIL}">{MAIL}</a><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a><a href="#">Résumé</a></p></div>
<figure class="ph" style="margin:0"><img src="{IMG}rohan-portrait-crop.jpg" alt="Rohan Jain" width="800" height="1000">
<figcaption>Latest: <a href="#wbv"><b>position bias in LLM judges showed up mainly in older small models.</b></a></figcaption></figure></div></header>
<main><section class="work" id="work"><div class="wrap"><h2>What I've been testing</h2>{work}</div></section>
<section class="xp" id="xp"><div class="wrap"><h2>Where I've been</h2><ol>{xp}</ol></div></section>
<section class="end"><div class="wrap"><p>Hiring for Summer 2027? I'd love to hear what your team is building.</p><a class="mail" href="mailto:{MAIL}">{MAIL}</a>
<p class="reach"><a href="{LI}">LinkedIn</a><a href="{GH}">GitHub</a><a href="#">Résumé</a></p></div></section></main></body></html>'''


if __name__ == '__main__':
    for name, fn in [('w1a', w1a), ('w1b', w1b)]:
        pathlib.Path(__file__).with_name(name + '.html').write_text(fn())
    print('built')
