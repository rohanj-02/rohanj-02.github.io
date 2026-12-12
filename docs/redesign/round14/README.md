# Round 14: vibe concepts

Rohan rejected every colour round (13, 13b, 13c). The problem wasn't the colour: the C3 page felt too formal and too templated. He wants it warm and approachable, and sharp and technical.

So this round changes the whole feel, not the palette. All three use one jade accent (#0b6e5a) on light, neutral pages, keep the contour lines, and use only facts from PRODUCT.md, `src/data/*.ts` and `src/projects/*.json`. Mockups only; the site code is unchanged.

- **W1, A note from Rohan** (`w1.html`). Figtree + IBM Plex Mono. Reads like a letter: "Hi, I'm Rohan.", first-person lede, tilted photo. Each project is a note: Asked / Found / My part, with its diagram.
- **W2, Results first** (`w2.html`). Schibsted Grotesk + Fragment Mono. Heavy headline with a "Recent results" log beside it, each result ticked off. Work cards lead with the number.
- **W3, Right now** (`w3.html`). Onest + Spline Sans Mono. Big photo, then a "now" list (Studying, Testing, Building, Before, Looking for). Projects as tiles, Binocular as the big one.

New wording that needs Rohan's OK: the question framing for each project, "Hi, I'm Rohan.", the first-person ledes, the stat labels (e.g. "1–12 mo forecast horizon"), and W2's "These are the results that survived."

`build.py` regenerates all three. Screenshots: `shots/*-fold-pair.jpg` (first screen, desktop + phone) and `shots/*-full-pair.jpg` (whole page).
