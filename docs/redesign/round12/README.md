# Round 12: C1

Rohan asked for one combination: keep Q2's opening screen (round 11) and keep the work and experience sections as N1 had them (round 9), without making the whole page green.

## What's in it

- **Opening screen** (green, from Q2): small face photo with name and "MCS at UIUC · 3 years at Goldman Sachs", the one-sentence headline, the sub-line, Email me / LinkedIn / GitHub, and "Open to Summer 2027 internships". Contour lines sit faintly behind it.
- **Work** (light grid paper, from N1): track tabs, then one row per project in three columns: when and where, what I did (with "My part"), and what it showed, with the result in serif, the diagram, and the write-up and code links. On phones the columns stack and each result gets its own small label.
- **Experience** (from N1): the same row layout, dates, organisation and title, then the points.
- **Contact**: a short green band at the bottom with the email address, a copy button, LinkedIn and GitHub.

The only change to N1's body is the type: it uses Q2's fonts (Source Serif 4 and Schibsted Grotesk) so the opening screen and the body read as one page.

Colour themes are the same four as rounds 9 to 11 (`?theme=racing|brewster|jade|highland`, or the switcher bottom-right).

## Checks

- Rendered at 1440×900 and 390×844: no sideways scrolling at either size.
- Impeccable's detector across all four themes at both sizes: two findings, both expected. One is an advisory on the grid-paper background, which Rohan asked to keep from N1. The other is the racing theme's known false positive on grey text over green (the real contrast is 7.66:1).
- No full Impeccable critique this round. Rohan's eye picks first, then the critique runs on the approved page.

## Files

- `c1.py` builds `c1.html` (run from the repo root: `python3 docs/redesign/round12/c1.py`).
- `img/rohan-face.jpg` is the crop from round 11; the site's own photo file is unchanged.
- `shots/` has desktop and phone screenshots and the four-theme grid.

## C2

C1 with a large portrait on the right of the opening screen (a 4:5 crop of the Highlands photo, `img/rohan-portrait-crop.jpg`). Below 860px wide it falls back to C1's small round photo so the phone's first screen keeps the headline and contact links. Built by `c2.py`.

## C1 critique (full Impeccable run)

26/36 (72%, Good), heuristic 10 n/a. On the /28 basis used in rounds 9 and 10 (7, 9 and 10 n/a) that's 20/28; M2 was 19/28 and M3 18/28. Full report: `.impeccable/critique/2026-12-12T14-11-22Z__docs-redesign-round12-c1-html.md`.

Fonts: the detector's overused-font rule flags none of Source Serif 4, Schibsted Grotesk or JetBrains Mono. The design review called the serif + grotesk + mono trio itself a reflex kit, JetBrains Mono most of all. `shots/fonts-hero.jpg` and `shots/fonts-row.jpg` show C2 in the current fonts and three alternatives: Besley + Libre Franklin; Spectral + Public Sans + Fragment Mono; Literata + Atkinson Hyperlegible Next + Atkinson Hyperlegible Mono.
