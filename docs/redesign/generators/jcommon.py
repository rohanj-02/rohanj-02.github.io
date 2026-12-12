import json
def js(o): return json.dumps(o, ensure_ascii=False)
CODE={"verdict":"https://github.com/rohanj-02/word-before-verdict","expense":"https://github.com/rohanj-02/expense-tracker-ai"}
PROJECTS=[
 {"key":"railtec","name":"Track alignment forecasting","tracks":["ai","robotics"],"trackText":"Data science","when":"Fall 2026 to now","where":"RailTEC, UIUC",
  "blurb":"How fast does railway track drift out of line between repairs? I line up repeated inspection-car runs, measure how noisy the sensors are, then forecast 1 to 12 months ahead.",
  "check":"Aligning runs to each other, measuring sensor noise, gradient-boosted forecasts."},
 {"key":"binocular","name":"Binocular","tracks":["robotics","ai"],"trackText":"Vision","when":"Fall 2026","where":"CS 444 with Kinjalk Parth and Yashwin Agrawal",
  "blurb":"Two frozen foundation models, SAM3 and DINOv3, working together to pick out one object in a cluttered or camouflaged scene.",
  "check":"Before comparing anything, our evaluator had to reproduce the published scores. It matched all 45."},
 {"key":"verdict","name":"Word Before the Verdict","tracks":["nlp","ai"],"trackText":"NLP","when":"Fall 2026","where":"CS 546, UIUC",
  "blurb":"LLM judges grade other models' answers. We checked whether they change their minds when only the answer order, source or date changes.",
  "check":"A bias only counted if it beat the noise from re-running the same prompt. Llama 3.1 8B and Mistral 7B moved the most."},
 {"key":"expense","name":"Expense extractor","tracks":["ai"],"trackText":"AI engineering","when":"2026","where":"Personal project",
  "blurb":"Reads bank statements and transaction emails and turns them into clean expense records.",
  "check":"I labelled a test set before writing any features, so every change gets scored."},
 {"key":"ifind","name":"iFind","tracks":["robotics"],"trackText":"Mobile vision","when":"Undergraduate","where":"Android",
  "blurb":"An Android app that helps you find your way with on-device perception, image captions and AR tracking.","check":""},
]
TRK={"ai":"AI engineering","nlp":"NLP","robotics":"Robotics & vision"}
for p in PROJECTS:
    p["href"]="/projects/"+p["key"]; p["code"]=CODE.get(p["key"],""); p["hasCode"]=bool(p["code"]); p["hasCheck"]=bool(p["check"])
    p["trackList"]=[{"t":TRK[t]} for t in p["tracks"]]
ROLES=[
 {"dates":"2026 – 2028","org":"University of Illinois Urbana-Champaign","title":"Master of Computer Science, AI systems","points":["Fall 2026: deep learning for vision (CS 444) and advanced NLP (CS 546).","Spring 2027: robot learning and autonomous vehicles."]},
 {"dates":"2026 – now","org":"RailTEC, UIUC","title":"Research on railway track alignment","points":["Forecasting how fast track drifts out of line, 1 to 12 months ahead, from inspection-car data."]},
 {"dates":"2023 – 2026","org":"Goldman Sachs, Bengaluru","title":"Software Engineer II, Secure-SDLC Engineering","points":["Promoted to Software Engineer II in January 2026.","Built a RAG prototype over internal engineering policies."]},
 {"dates":"Undergrad","org":"LCS2 lab, IIIT Delhi","title":"Research with Dr. Md. Shad Akhtar","points":["Co-author of EROS, published at LREC-COLING 2024."]},
 {"dates":"2019 – 2023","org":"IIIT Delhi","title":"B.Tech in Computer Science, CGPA 9.26","points":[]},
]
for r in ROLES: r["points"]=[{"t":x} for x in r["points"]]; r["hasPoints"]=bool(r["points"])
PORTRAIT="/_blob/b5d2f21ba8d2a739582c3dd744c4018b"; WIDE="/_blob/9482c2b92e562c3f97a8c9bf40d3c32e"
def script(h, extra=""):
    return ('''<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":%d}}'>
class Component extends DCLogic {
constructor(props) { super(props); this.state = { track: 'all' }; }
renderVals() {
const projects = %s;
const defs = [{ id: 'all', label: 'Everything' }, { id: 'ai', label: 'AI engineering' }, { id: 'nlp', label: 'NLP' }, { id: 'robotics', label: 'Robotics & vision' }];
const track = this.state.track;
const chips = defs.map((d) => ({ label: d.label, on: d.id === track, off: d.id !== track, pick: () => this.setState({ track: d.id }) }));
const shown = track === 'all' ? projects : projects.filter((p) => p.tracks.indexOf(track) !== -1);
return { chips: chips, shown: shown, countLabel: track === 'all' ? 'Showing all 5 projects' : 'Showing ' + shown.length + ' of 5 projects', roles: %s, filtered: track !== 'all', reset: () => this.setState({ track: 'all' }) %s };
}
}
</script>''' % (h, js(PROJECTS), js(ROLES), extra))
def chips(on_style, off_style):
    return ('<sc-for list="{{chips}}" as="c" hint-placeholder-count="4">'
     f'<sc-if value="{{{{c.on}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" onClick="{{{{c.pick}}}}" aria-pressed="true" style="{on_style}">{{{{c.label}}}}</button></sc-if>'
     f'<sc-if value="{{{{c.off}}}}" hint-placeholder-val="{{{{ true }}}}"><button type="button" onClick="{{{{c.pick}}}}" aria-pressed="false" style="{off_style}">{{{{c.label}}}}</button></sc-if>'
     '</sc-for>')
def page(title, fonts, css, body, h):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?{fonts}&amp;display=swap" rel="stylesheet">
<style>{css}</style>
</helmet>
{body}
</x-dc>
{script(h)}
</body>
</html>'''
PAPER="https://aclanthology.org/2024.lrec-main.551"; ARXIV="https://arxiv.org/abs/2403.00141"; LINKEDIN="https://www.linkedin.com/in/rohanj02/"; GH="https://github.com/rohanj-02"
