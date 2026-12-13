# Critique: rounds 6 and 7 (boards J1–J3, K1–K3)

⚠️ DEGRADED: single-context and markup-only. One reviewer did both passes, and no browser could render the boards in this session, so scores come from reading the markup plus Impeccable's detector. A rendered re-check on a machine with a browser is the real test.

Detector: all six boards clean (exit 0). Contrast checked by hand: every text pair is 4.5:1 or better (lowest 5.63).
Heuristics 7, 9 and 10 n/a (portfolio, no forms, no repeat use), so the max is 28.

| Board | H1 | H2 | H3 | H4 | H5 | H6 | H8 | Total |
|---|---|---|---|---|---|---|---|---|
| I Forest (baseline) | 3 | 3 | 3 | 2 | 2 | 3 | 2 | 18 |
| J1 Research poster | 3 | 4 | 3 | 3 | 3 | 4 | 3 | 23 |
| J2 Field map | 3 | 3 | 3 | 3 | 3 | 4 | 3 | 22 |
| J3 Trail signs | 3 | 4 | 3 | 3 | 3 | 4 | 3 | 23 |
| K1 Poster, revised | 3 | 4 | 4 | 4 | 3 | 4 | 3 | 25 |
| **K2 Field map, revised** | 3 | 4 | 4 | 4 | 3 | 4 | 4 | **26** |
| K3 Signs, revised | 3 | 4 | 4 | 4 | 3 | 4 | 3 | 25 |

## What round 6 fixed from board I
F1 kickers gone; F2 new type (Archivo + Public Sans, Alegreya Sans, Overpass), no banned faces; F3 bento grid replaced by section-specific forms; F4 cream ground gone; F5 placeholders removed (no invented content); F8 hero leads with the claim; F9 SVG icons; F10 links to pinned repos; F11 one résumé link (the fixes branch already hides it until the PDF exists).

## Round 6 findings fixed in round 7
- R1 (H4) Two links per project to the same write-up (title + button). Title is now plain text; the button is the one CTA, plus "Code on GitHub" where code exists.
- R2 (H3) No visible way back from a filtered view besides the chip. Added "Show all projects" under the count; count is now a live region.
- R3 (H2, J2 only) "off the clean path" and "Route so far" were clever, not plain. Replaced with the shared claim and "Experience".
- R4 (H4, J3 only) Mixed 6px and 10px radii. Now 6px outer, 3px concentric inset.
- R5 (H8, J3 only) Gradient wash over the hero photo. Replaced with a solid sign board.

## Why K2 leads
Every piece comes from one world: contour lines in the hero, the track filter as a map key with drawn symbols, experience as a dotted route with waypoints, his Highlands photo. That world is tied to the forest green he chose and the photo he sent, which is what moved H8 to 4. K1 is a strong second if he wants the research angle louder.

## Still open (H5 = 3 on all)
- Write-up pages (/projects/<key>) are build scope; every project's CTA points to one.
- Résumé PDF not in the repo yet.
- Content gaps: Goldman start year (2023 inferred), RailTEC role title, LCS2 dates, iFind context, expense extractor results, confirm the tools list.
- H1 stays 3: no current-section indicator in the nav.
