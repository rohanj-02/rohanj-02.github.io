"""Round 13c: neutral light theme. Backgrounds carry no colour at all; the accent is only on text and controls. Mockup only."""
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
        page='#ffffff', paper='#f6f6f5', paper2='#efefee', line='#dededc', ink='#171717', ink2='#555553')

P = [
  light('n-racing', 'N1 · Racing green', '#04392d'),
  light('n-jade', 'N2 · Jade', '#0b6e5a'),
  light('n-copper', 'N3 · Copper', '#b4552b', '#a24b24'),
  light('n-petrol', 'N4 · Petrol', '#0b5c6e'),
  light('n-vermilion', 'N5 · Vermilion', '#c63f2c', '#b23624'),
  light('n-cobalt', 'N6 · Cobalt', '#2c4cc0'),
  light('n-aubergine', 'N7 · Aubergine', '#6a2b62'),
]
need = {'button text': 4.5, 'accent text on page': 4.5, 'accent text on paper': 4.5, 'body text': 7, 'muted text': 4.5}
for p in P:
    pw = p['paper']
    c = {'button text': cr('#ffffff', p['accent']), 'accent text on page': cr(p['text'], p['page']),
         'accent text on paper': cr(p['text'], pw), 'body text': cr(p['ink'], pw), 'muted text': cr(p['ink2'], pw)}
    p['checks'] = {k: round(v, 2) for k, v in c.items()}; p['fails'] = [k for k, v in c.items() if v < need[k]]

theme_css = '\n'.join(
  '[data-theme="%s"]{--accent:%s;--atext:%s;--page:%s;--paper:%s;--paper2:%s;--line:%s;--ink:%s;--ink2:%s;--metal:%s;--ground:%s;--g2:%s;--g3:%s;--on:%s;--on2:%s}'
  % (p['name'], p['accent'], p['text'], p['page'], p['paper'], p['paper2'], p['line'], p['ink'], p['ink2'],
     p['accent'], p['text'], p['paper2'], p['ink2'], p['ink'], p['ink2']) for p in P)

# Light layer: overrides the C3 rules that paint the hero, bar and contact band dark.
LIGHT = """
[data-mode=light]{--pw:var(--paper);--pw2:var(--paper2);--lw:var(--line);--accent-ink:var(--atext)}
[data-mode=light] ::selection{background:var(--accent);color:#fff}
[data-mode=light] :focus-visible,[data-mode=light] .dark :focus-visible{outline-color:var(--accent)}
[data-mode=light] .dark{background:var(--page);color:var(--ink)}
[data-mode=light] .dark a:hover{color:var(--atext)}
[data-mode=light] .bar{background:color-mix(in oklab,var(--page) 92%,transparent);backdrop-filter:blur(8px);color:var(--ink);border-bottom:1px solid var(--line)}
[data-mode=light] nav.top .r a{color:var(--ink2)}
[data-mode=light] nav.top .r a:hover,[data-mode=light] nav.top .r a[aria-current]{color:var(--ink)}
[data-mode=light] nav.top .r a[aria-current]{border-bottom-color:var(--accent)}
[data-mode=light] .hero{background:var(--page)}
[data-mode=light] .hero .topo{color:#8d8d8a;opacity:.5}
[data-mode=light] .hero h1{color:var(--ink)}
[data-mode=light] .id .n{color:var(--ink)}
[data-mode=light] .id .s,[data-mode=light] .proof{color:var(--ink2)}
[data-mode=light] .proof b,[data-mode=light] .proof a,[data-mode=light] .trackline a{color:var(--atext)}
[data-mode=light] .btn,[data-mode=light] .btn:hover{background:var(--accent);color:#fff!important}
[data-mode=light] .btn:focus-visible{outline-color:var(--accent)}
[data-mode=light] .row a:not(.btn){color:var(--ink)}
[data-mode=light] .avail{color:var(--ink)}
[data-mode=light] .avail::before{background:var(--accent)}
[data-mode=light] .rings{stroke:#8d8d8a}
[data-mode=light] h2{color:var(--ink)}
[data-mode=light] .tabs button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}
[data-mode=light] .tabs button[aria-pressed=true] svg{color:#fff}
[data-mode=light] .count a,[data-mode=light] .more a,[data-mode=light] .links a.go{color:var(--atext)}
[data-mode=light] .showed{color:var(--atext)}
[data-mode=light] .art{color:var(--atext)}
[data-mode=light] .sym{color:var(--ink2)}
[data-mode=light] .contact{background:var(--page);border-top:1px solid var(--line)}
[data-mode=light] .contact h2{color:var(--atext)}
[data-mode=light] .contact p{color:var(--ink2)}
[data-mode=light] .contact .em{color:var(--ink);text-decoration-color:var(--accent)}
[data-mode=light] .copy{color:var(--ink);border-color:color-mix(in oklab,var(--ink) 30%,transparent)}
[data-mode=light] .copy:hover{border-color:var(--accent);color:var(--atext)}
[data-mode=light] footer.dark{background:var(--page)}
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
s = s.replace("setTheme(q||saved||'racing')", "setTheme(q||saved||'n-racing')")
s = s.replace('src="img/', 'src="../round12/img/').replace("'r9theme'", "'r13ntheme'")
s = s.replace('<meta name="theme-color" content="#04392d">', '<meta name="theme-color" content="#fbfbf9">')
pathlib.Path(__file__).with_name('neutral.html').write_text(s)
pathlib.Path(__file__).with_name('neutral.json').write_text(json.dumps(P, indent=1))
for p in P: print('%-12s %-5s %s' % (p['name'], 'OK' if not p['fails'] else 'FAIL', p['fails'] or p['checks']))
