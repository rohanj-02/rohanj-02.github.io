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

## C3

C2 with Rohan's picks after the C1 critique (built by `c3.py`):

- Portrait cut out as an irregular blob, with four gold contour lines around it (the same contour motif as the hero background). The small phone photo uses the same blob.
- Fonts: Besley for headlines and results, Libre Franklin for everything else, with tabular figures for dates. No monospace.
- Racing green is the default theme. The other three stay on the switcher.
- Colour carried through: the hero lifts from ground to g2, the contact band is g2, the paper and grid lines are tinted a little toward each theme's accent, and a darker accent (`--accent-ink`) draws the section rules, the active tab's bottom edge and the EROS numbers.
- Proof above the fold: the hero is shorter, so the "Work, and what it showed" heading is on the first screen at 1440x900. The sub-line is replaced by one linked finding ("Latest finding", from the Word Before the Verdict row).
- "Résumé (PDF)" in the hero and contact band (links to `resume.pdf`, which Rohan still has to supply), and "Open to Summer 2027 AI/ML engineering internships".

Checks: no sideways scroll at 1440 or 390. Detector across four themes and both sizes: grid-paper advisory (kept on purpose), racing's known gray-on-color false positive, and on brewster only a cream-palette advisory because the tan-tinted paper reads as cream.

## C3 critique (approved design)

26/36 (72%, Good), heuristic 10 n/a; 20/28 on the older basis. The same total as C1: the C1 issues that were fixed (no proof above the fold, accent dying at the fold, no résumé, mono costume) were replaced by new ones the fixes exposed. Top issues: tabs jump when clicked (the hero trackline appears above them), invisible focus ring in the top bar, placeholder résumé link, hero finding repeating row 1 word for word. Full report: `.impeccable/critique/` (c3 snapshot). DESIGN.md was written from C3.
