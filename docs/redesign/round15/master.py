"""Round 15b: C1's layout in the identity of the site on master. Mockup only.
Kept from master: midnight navy #1a2331, crimson #d23047, off-white #fcfbfb, Poppins,
"Hello, I am Rohan Jain!" with the name in crimson, the RJ monogram. The photo uses the blob cutout from C3 (Rohan dropped the crescent).
Kept from C1: the top bar, hero order, ledger work section with diagrams, experience, contact band, contour lines."""
import re, pathlib
HERE = pathlib.Path(__file__).parent
s = (HERE.parent/'round12'/'c1.html').read_text()
BLOB = re.search(r'<clipPath id="blob".*?</clipPath>', (HERE.parent/'round12'/'c3.html').read_text(), re.S).group(0)
logo = pathlib.Path('/tmp/claude-0/s/343479474005/scratchpad/rj-logo.svg').read_text().strip()
logo = logo.replace('<svg width="128" height="128"', '<svg class="rj" width="34" height="34" aria-hidden="true"')

T = [
 ('master', 'As on master: navy, crimson, blue crescent',
  dict(ground='#1a2331', g2='#222d3f', g3='#33425c', metal='#d23047', metalt='#ff7385', onm='#ffffff', paper='#fcfbfb', paper2='#eff1f4', ink='#1a2331', ink2='#535a67',
       line='#d5dae2', on='#fcfbfb', on2='#b9c1ce', moon='#0a7bff', topo='#56688a', ring='#1a2331'), 'none', 0, '30%'),
 ('graded', 'Graded: glow, grain, warmer paper',
  dict(ground='#18202e', g2='#212b3c', g3='#33425c', metal='#d23047', metalt='#ff7385', onm='#ffffff', paper='#f8f6f2', paper2='#eeebe5', ink='#1a2331', ink2='#545862',
       line='#dcd7ce', on='#fbf8f3', on2='#bcc3cf', moon='#0a7bff', topo='#56688a', ring='#232f45'),
  'radial-gradient(70% 70% at 80% 55%,#27344d 0%,transparent 65%),radial-gradient(50% 50% at 0% 100%,#2c1f2a 0%,transparent 70%),linear-gradient(180deg,#18202e,#131a25)', .12, '26%'),
]

def lum(h):
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]
    c = [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True); return (la+.05)/(lb+.05)
for k, lab, c, *_ in T:
    chk = [('on', 'ground', 7), ('on2', 'ground', 4.5), ('metalt', 'ground', 4.5), ('onm', 'metal', 4.5), ('ink', 'paper', 7), ('ink2', 'paper', 4.5),
           ('ground', 'paper', 7), ('metal', 'paper', 4.5), ('ink2', 'paper2', 4.5), ('on2', 'g2', 4.5)]
    f = [f'{a}/{b} {cr(c[a], c[b]):.2f}' for a, b, t in chk if cr(c[a], c[b]) < t]
    print(f'{k:7s}', 'OK' if not f else 'FAIL '+', '.join(f))

theme = ''.join((':root,' if i == 0 else '') + f'[data-theme="{k}"]{{' + ';'.join(f'--{n}:{v}' for n, v in c.items()) + f';--hero:{bg};--grain:{gr};--grid:{gd}}}\n'
                for i, (k, lab, c, bg, gr, gd) in enumerate(T))

GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
extra = f'''
body{{font-family:Poppins,system-ui,sans-serif;font-size:17px}}
.dark{{background:var(--ground);background-image:var(--hero)}}.bar{{background:var(--ground)}}
.hero,.contact{{position:relative;isolation:isolate}}
.hero::after,.contact::after{{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:{GRAIN};background-size:220px;opacity:var(--grain);mix-blend-mode:soft-light}}
.hero .topo{{color:var(--topo)}}
.paper{{background-image:linear-gradient(color-mix(in oklab,var(--line) var(--grid),transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in oklab,var(--line) var(--grid),transparent) 1px,transparent 1px)}}
nav.top>a{{display:inline-flex;align-items:center;gap:12px}}.rj{{flex:none;border-radius:7px}}
.hg{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px);gap:72px;align-items:center}}
h1.hello{{margin:0;max-width:none;font:600 clamp(38px,4.6vw,62px)/1.1 Poppins,sans-serif;letter-spacing:-.02em;color:var(--on)}}h1.hello span{{color:var(--metal)}}
.lead{{margin:26px 0 0;max-width:30ch;font:500 clamp(22px,2.2vw,29px)/1.35 Poppins,sans-serif;color:var(--on);text-wrap:balance}}
.sub{{font-size:17px}}
.cres{{position:relative;margin:0;width:100%;max-width:400px;justify-self:end}}.cres svg.defs{{position:absolute;width:0;height:0}}
.cres img{{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;clip-path:url(#blob)}}
.btn{{color:var(--onm)!important;border-radius:6px}}.btn:hover{{filter:brightness(1.1)}}
.dark a:hover{{color:var(--metalt)}}.trackline a{{color:var(--metalt)}}.avail::before{{background:var(--metal)}}
::selection{{background:var(--metal);color:#fff}}
h2{{font:600 clamp(32px,3.4vw,44px)/1.1 Poppins,sans-serif;letter-spacing:-.02em}}
.showed{{font:500 22px/1.4 Poppins,sans-serif;color:var(--ink)}}.showed::first-line{{}}
.c-show{{border-left:3px solid var(--metal);padding-left:22px}}
.nums dd{{font:600 36px/1.1 Poppins,sans-serif;color:var(--metal)}}
.contact .em{{font:500 clamp(20px,2.4vw,28px)/1.3 Poppins,sans-serif;text-decoration-color:var(--metal)}}
.tabs button,.copy{{font-family:Poppins,sans-serif}}h3{{font-family:Poppins,sans-serif;font-weight:600}}
.tabs button[aria-pressed=true]{{background:var(--ground)}}
@media (max-width:860px){{.hg{{grid-template-columns:1fr;gap:36px}}.cres{{justify-self:start;max-width:260px}}.c-show{{padding-left:16px}}}}
'''

a, b = s.index('<style>')+7, s.index('.themer{')
s = s[:a] + theme + '\n' + s[b:]
s = s.replace('</style>', extra + '</style>', 1)
s = re.sub(r'<link href="https://fonts.googleapis.com/css2\?[^"]*"', '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap"', s, count=1)
s = s.replace('"Source Serif 4",Georgia,serif', 'Poppins,sans-serif').replace('"Source Serif 4",serif', 'Poppins,sans-serif').replace('"Schibsted Grotesk",system-ui,sans-serif', 'Poppins,system-ui,sans-serif').replace('"Schibsted Grotesk",sans-serif', 'Poppins,sans-serif')
s = s.replace('<a href="#top" aria-label="Rohan Jain, top of page"><strong>Rohan Jain</strong></a>', f'<a href="#top" aria-label="Rohan Jain, top of page">{logo}<strong>Rohan Jain</strong></a>', 1)
old_id = '<div class="id"><img src="img/rohan-face.jpg" alt="Rohan Jain" width="480" height="480"><div><p class="n">Rohan Jain</p><p class="s">MCS at UIUC · 3 years at Goldman Sachs</p></div></div>\n<h1>I build AI systems and test whether they still work on real data, not just on the benchmark.</h1>'
assert old_id in s
s = s.replace(old_id, '<div class="hg"><div>\n<h1 class="hello">Hello, I am <span>Rohan Jain!</span></h1>\n<p class="lead">I build AI systems and test whether they still work on real data, not just on the benchmark.</p>', 1)
old_end = '<p class="trackline" data-trackline hidden><a href="#work"></a></p>\n</div></header>'
assert old_end in s
s = s.replace(old_end, '<p class="trackline" data-trackline hidden><a href="#work"></a></p>\n</div><figure class="cres"><svg class="defs" aria-hidden="true"><defs>BLOB</defs></svg><img src="../round12/img/rohan-portrait-crop.jpg" alt="Rohan Jain" width="800" height="1000"></figure></div>\n</div></header>', 1)
s = s.replace('src="img/', 'src="../round12/img/')
s = s.replace("setTheme(q||saved||'racing')", "setTheme(q||saved||'master')").replace("'r9theme'", "'r15master'")
btns = ''.join(f'<button type="button" data-set-theme="{k}" aria-pressed="{str(i==0).lower()}" title="{lab}" aria-label="{lab}" style="background:{c["ground"]};box-shadow:inset 0 0 0 5px {c["ground"]},inset 0 0 0 14px {c["metal"]}"></button>' for i, (k, lab, c, *_) in enumerate(T))
s = re.sub(r'(<div class="themer"[^>]*><span>)Colour(</span>).*?(</div>)', lambda m: m.group(1)+'Version'+m.group(2)+btns+m.group(3), s, count=1, flags=re.S)
s = re.sub(r'<title>.*?</title>', '<title>Round 15 · C1 in the master identity</title>', s, count=1)
s = s.replace('BLOB', BLOB)
(HERE/'master.html').write_text(s)
bf = s.replace('family=Poppins:wght@400;500;600;700&family=JetBrains+Mono', 'family=Besley:wght@400&family=Libre+Franklin:wght@400;500;600;700&family=JetBrains+Mono')
bf = bf.replace('Poppins,system-ui,sans-serif', '"Libre Franklin",system-ui,sans-serif').replace('Poppins,sans-serif', '"Libre Franklin",sans-serif')
OVR = 'h1.hello,h2,.showed,.nums dd,.contact .em{font-family:Besley,Georgia,serif;font-weight:400}h1.hello{letter-spacing:-.01em}h2{letter-spacing:-.005em}'
bf = bf.replace('</style>', OVR + '</style>', 1)
bf = bf.replace('<title>Round 15 · C1 in the master identity</title>', '<title>Round 15 · master colours, Besley and Libre Franklin</title>')
(HERE/'master-bf.html').write_text(bf)
print('bf serif rules', bf.count('Besley,Georgia,serif'), 'poppins left', bf.count('Poppins'))
print('buttons', s.count('data-set-theme="'), 'serif left', s.count('Source Serif'), 'schibsted left', s.count('Schibsted'))
