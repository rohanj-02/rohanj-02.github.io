# Round 14: vibe concepts

Rohan rejected every colour round (13, 13b, 13c). The problem wasn't the colour: the C3 page felt too formal and too templated. He wants it warm and approachable, and sharp and technical.

So this round changes the whole feel, not the palette. All three use one jade accent (#0b6e5a) on light, neutral pages, keep the contour lines, and use only facts from PRODUCT.md, `src/data/*.ts` and `src/projects/*.json`. Mockups only; the site code is unchanged.

- **W1, A note from Rohan** (`w1.html`). Figtree + IBM Plex Mono. Reads like a letter: "Hi, I'm Rohan.", first-person lede, tilted photo. Each project is a note: Asked / Found / My part, with its diagram.
- **W2, Results first** (`w2.html`). Schibsted Grotesk + Fragment Mono. Heavy headline with a "Recent results" log beside it, each result ticked off. Work cards lead with the number.
- **W3, Right now** (`w3.html`). Onest + Spline Sans Mono. Big photo, then a "now" list (Studying, Testing, Building, Before, Looking for). Projects as tiles, Binocular as the big one.

New wording that needs Rohan's OK: the question framing for each project, "Hi, I'm Rohan.", the first-person ledes, the stat labels (e.g. "1–12 mo forecast horizon"), and W2's "These are the results that survived."

`build.py` regenerates all three. Screenshots: `shots/*-fold-pair.jpg` (first screen, desktop + phone) and `shots/*-full-pair.jpg` (whole page).

## 14b: W1 without the template parts

Rohan liked W1 but it still read as a template. The template parts were the small "Hi, I'm Rohan." label over a big headline, the pill button and pill "Open to" badge, grey subtitles under headings, five identical project rows and the "Hiring for…?" end section. Both variants drop all of them. Both use Bricolage Grotesque + IBM Plex Mono, so the comparison is about structure, and both mark each project's finding with a highlighter stroke.

- **W1a, the letter** (`w1a.html`). The top is a short letter in your voice, with the photo as a slightly tilted print in the margin. Contact links sit inside the sentences, with no buttons. Each project opens with a run-in bold name, then the question, then the highlighted finding, with dates in the left margin and the diagram as a side note on the right. It ends with a P.S. and "Rohan".
- **W1b, each project its own shape** (`w1b.html`). A big headline with "Hi, I'm Rohan." in green, the email address as the main contact and a larger tilted photo with a "Latest" note pinned to it. Each project's layout comes from its diagram: the bias test beside the text, the 45 ticks as a full-width band, the forecast sketch as a strip, and the expense extractor and EROS side by side, with "0.58 F1" set large. It ends with the email address in large type.

`build2.py` regenerates both (it reuses the data in `build.py`).
