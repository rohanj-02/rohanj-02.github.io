# Critique of board I (Forest, full)

⚠️ DEGRADED: single-context (one reviewer did both passes; I couldn't render the board here, so this reads the markup, not a screenshot)

## Design health score

| # | Heuristic | Score | Key issue |
|---|-----------|-------|-----------|
| 1 | Visibility of system status | 3 | Track filter shows its state; résumé link label changes with it |
| 2 | Match with the real world | 3 | Plain language; "write-up" is clear |
| 3 | User control and freedom | 3 | Filter is one tap to undo (All) |
| 4 | Consistency and standards | 2 | Two corner radii, five letter-spaced caps labels styled unlike headings (F1, F7 → 3) |
| 5 | Error prevention | 2 | Résumé links point at PDFs that don't exist yet; placeholders in live copy (F5, F11 → 3) |
| 6 | Recognition over recall | 3 | Everything is on one page |
| 7 | Flexibility and efficiency | n/a | Portfolio, no repeat use |
| 8 | Aesthetic and minimalist design | 2 | Bento tiles and kicker labels read as template (F1, F3, F8 → 3) |
| 9 | Error recovery | n/a | No forms or errors |
| 10 | Help and documentation | n/a | Not needed |
| **Total** | | **18/28 (64%)** | **Acceptable** |

## Design specificity verdict

Category-interchangeable. Swap the name and the projects and this board serves any CS grad student. Nothing in the layout comes from Rohan's actual story (security engineer who checks whether models survive messy data; three tracks).

Detector: 3 findings on Forest.dc.html. Fraunces is an overused face, Inter is an overused face, and the cream background (#f2f1ea) is the default "tasteful AI" surface. All three agree with the design read. No false positives.

## What's working
- The forest green itself: it reads steady and sure, and it suits his top strengths (Consistency, Deliberative).
- The track filter is the one product-specific idea on the page. It maps straight to his three-track plan.
- The timeline gives experience room for real detail.

## Priority issues
- **F1 · P1 Kicker labels.** "RIGHT NOW", "SUMMER 2027", "TOOLS I USE MOST", "PAPER · LREC-COLING 2024" sit as letter-spaced caps above content. This is the most recognisable AI-template move. Fix: delete them; let the heading or the content carry it.
- **F2 · P1 Default type.** Fraunces + Inter, twelve font sizes from 12 to 84px with no scale. Fix: a new pairing and a 5-step scale.
- **F3 · P1 Bento grid as page structure.** Same-shaped rounded tiles carry every section. Fix: one reading column with a distinct treatment per section (timeline, project list, paper as a citation).
- **F8 · P2 Name as the hero.** The 84px name is the portfolio default; the hook ("which models still work once the data gets messy") is body text. Fix: lead with the claim, name smaller.
- **F11 · P1 Dead résumé links.** Track résumés don't exist yet. Fix: hide per-track links until each PDF exists.

## All findings
| ID | P | H | Where | What | Fix |
|----|---|---|-------|------|-----|
| F1 | P1 | 4, 8 | Hero, tools, paper | Letter-spaced caps kickers | Delete; use the heading |
| F2 | P1 | 8 | Whole page | Fraunces + Inter, 12 sizes | New pair, 5-step scale |
| F3 | P1 | 8 | Whole page | Bento tiles as structure | One column, section-specific forms |
| F4 | P2 | 8 | Background | Cream #f2f1ea | Cooler, deliberate ground |
| F5 | P1 | 5 | Hero, tools, timeline | [PLANNED], [EDIT THIS LIST], [ROLE TITLE] | Fill before build |
| F6 | P2 | 4 | Project cards | Same "Read the write-up →" on every card | Title is the link; one small "Code" link |
| F7 | P2 | 4 | Tiles, chips | 4px and 6px radii mixed | One radius |
| F8 | P2 | 8 | Hero | Name is the headline | Lead with the claim |
| F9 | P3 | 4 | Buttons | Unicode arrows as icons | Real icon set or none |
| F10 | P2 | 8 | Work footer | "All 70+ projects" sends recruiters into old coursework | Link to pinned repos |
| F11 | P1 | 5 | Résumé links | Track PDFs don't exist | Hide until made |

## Cognitive load
1 failure (visual hierarchy: name outranks the thesis). Low.

## Personas
- Jordan (first look): sees a big name and tiles, has to read body copy to learn what Rohan does.
- Casey (phone): tiles stack into a long scroll of same-looking boxes; the filter is the only landmark.
- Riley (checks claims): taps a track résumé and gets a missing file.
- Recruiter screening for robotics (project persona): the robotics track holds one planned project; filtering to it looks thin.
