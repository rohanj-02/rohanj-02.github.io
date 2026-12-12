"""Round 13b: light theme. Every band is light; colour is one accent. Mockup only."""
import re, json, pathlib, importlib.util
spec = importlib.util.spec_from_file_location('pal', pathlib.Path(__file__).with_name('palettes.py'))
# reuse the colour helpers without re-running palettes.py's page build
src_py = pathlib.Path(__file__).with_name('palettes.py').read_text()
helpers = src_py[:src_py.index('def dark(')]
ns = {}; exec(helpers, ns)
oklch, to_oklab, cr, mix = ns['oklch_to_hex'], ns['to_oklab'], ns['cr'], ns['mix']
import math

def light(name, label, accent, text=None):
    L, a, b = to_oklab(accent); h = math.degrees(math.atan2(b, a))
    text = text or accent
    return dict(name=name, label=label, accent=accent, text=text,
        page=oklch(0.988, 0.003, h), paper=oklch(0.972, 0.005, h), paper2=oklch(0.948, 0.008, h),
        line=oklch(0.885, 0.012, h), ink=oklch(0.22, 0.012, h), ink2=oklch(0.44, 0.012, h))

P = [
  light('l-racing', 'L1 · Racing green', '#04392d'),
  light('l-jade', 'L2 · Jade', '#0b6e5a'),
  light('l-copper', 'L3 · Copper', '#b4552b', '#a24b24'),
  light('l-petrol', 'L4 · Petrol', '#0b5c6e'),
  light('l-vermilion', 'L5 · Vermilion', '#c63f2c', '#b23624'),
  light('l-cobalt', 'L6 · Cobalt', '#2c4cc0'),
  light('l-aubergine', 'L7 · Aubergine', '#6a2b62'),
]
need = {'button text': 4.5, 'accent text on page': 4.5, 'accent text on paper': 4.5, 'body text': 7, 'muted text': 4.5}
for p in P:
    pw = mix(p['paper'], p['accent'], 0.97)
    c = {'button text': cr('#ffffff', p['accent']), 'accent text on page': cr(p['text'], p['page']),
         'accent text on paper': cr(p['text'], pw), 'body text': cr(p['ink'], pw), 'muted text': cr(p['ink2'], pw)}
    p['checks'] = {k: round(v, 2) for k, v in c.items()}; p['fails'] = [k for k, v in c.items() if v < need[k]]

theme_css = '\n'.join(
  '[data-theme="%s"]{--accent:%s;--atext:%s;--page:%s;--paper:%s;--paper2:%s;--line:%s;--ink:%s;--ink2:%s;--metal:%s;--ground:%s;--g2:%s;--g3:%s;--on:%s;--on2:%s}'
  % (p['name'], p['accent'], p['text'], p['page'], p['paper'], p['paper2'], p['line'], p['ink'], p['ink2'],
     p['accent'], p['text'], p['paper2'], p['ink2'], p['ink'], p['ink2']) for p in P)

# Light layer: overrides the C3 rules that paint the hero, bar and contact band dark.
LIGHT = """
[data-mode=light]{--pw:color-mix(in oklab,var(--paper) 97%,var(--accent));--pw2:color-mix(in oklab,var(--paper2) 95%,var(--accent));--lw:var(--line);--accent-ink:var(--atext)}
[data-mode=light] ::selection{background:var(--accent);color:#fff}
[data-mode=light] :focus-visible,[data-mode=light] .dark :focus-visible{outline-color:var(--accent)}
[data-mode=light] .dark{background:var(--page);color:var(--ink)}
[data-mode=light] .dark a:hover{color:var(--atext)}
[data-mode=light] .bar{background:color-mix(in oklab,var(--page) 92%,transparent);backdrop-filter:blur(8px);color:var(--ink);border-bottom:1px solid var(--line)}
[data-mode=light] nav.top .r a{color:var(--ink2)}
[data-mode=light] nav.top .r a:hover,[data-mode=light] nav.top .r a[aria-current]{color:var(--ink)}
[data-mode=light] nav.top .r a[aria-current]{border-bottom-color:var(--accent)}
[data-mode=light] .hero{background:var(--page)}
[data-mode=light] .hero .topo{color:var(--accent);opacity:.55}
[data-mode=light] .hero h1{color:var(--ink)}
[data-mode=light] .id .n{color:var(--ink)}
[data-mode=light] .id .s,[data-mode=light] .proof{color:var(--ink2)}
[data-mode=light] .proof b,[data-mode=light] .proof a,[data-mode=light] .trackline a{color:var(--atext)}
[data-mode=light] .btn,[data-mode=light] .btn:hover{background:var(--accent);color:#fff!important}
[data-mode=light] .btn:focus-visible{outline-color:var(--accent)}
[data-mode=light] .row a:not(.btn){color:var(--ink)}
[data-mode=light] .avail{color:var(--ink)}
[data-mode=light] .avail::before{background:var(--accent)}
[data-mode=light] .rings{stroke:var(--accent)}
[data-mode=light] h2{color:var(--ink)}
[data-mode=light] .tabs button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}
[data-mode=light] .tabs button[aria-pressed=true] svg{color:#fff}
[data-mode=light] .count a,[data-mode=light] .more a,[data-mode=light] .links a.go{color:var(--atext)}
[data-mode=light] .showed{color:var(--atext)}
[data-mode=light] .art{color:var(--atext)}
[data-mode=light] .sym{color:var(--ink2)}
[data-mode=light] .contact{background:var(--paper2);border-top:2px solid var(--accent)}
[data-mode=light] .contact h2{color:var(--atext)}
[data-mode=light] .contact p{color:var(--ink2)}
[data-mode=light] .contact .em{color:var(--ink);text-decoration-color:var(--accent)}
[data-mode=light] .copy{color:var(--ink);border-color:color-mix(in oklab,var(--ink) 30%,transparent)}
[data-mode=light] .copy:hover{border-color:var(--accent);color:var(--atext)}
[data-mode=light] footer.dark{background:var(--paper2)}
[data-mode=light] footer{color:var(--ink2)}
"""

btns = ''.join('<button type="button" data-set-theme="%s" aria-pressed="false" title="%s" aria-label="%s" style="background:%s;box-shadow:inset 0 0 0 5px %s,inset 0 0 0 14px %s"></button>'
               % (p['name'], p['label'], p['label'], p['page'], p['page'], p['accent']) for p in P)
s = (pathlib.Path(__file__).parent.parent/'round12'/'c3.html').read_text()
s, n = re.subn(r'(:root,)?\[data-theme="(racing|brewster|jade|highland)"\]\{[^}]*\}\n?', '', s); assert n == 4
s = s.replace('<style>', '<style>:root,'+theme_css+'\n', 1)
s = s.replace('</style>', LIGHT+'</style>', 1)
s = s.replace('<html', '<html data-mode="light"', 1)
s = re.sub(r'(<div class="themer"[^>]*><span>Colour</span>).*?(</div>)', lambda m: m.group(1)+btns+m.group(2), s, count=1, flags=re.S)
s = s.replace("setTheme(q||saved||'racing')", "setTheme(q||saved||'l-racing')")
s = s.replace('src="img/', 'src="../round12/img/').replace("'r9theme'", "'r13ltheme'")
s = s.replace('<meta name="theme-color" content="#04392d">', '<meta name="theme-color" content="#fbfbf9">')
pathlib.Path(__file__).with_name('light.html').write_text(s)
pathlib.Path(__file__).with_name('light.json').write_text(json.dumps(P, indent=1))
for p in P: print('%-12s %-5s %s' % (p['name'], 'OK' if not p['fails'] else 'FAIL', p['fails'] or p['checks']))
