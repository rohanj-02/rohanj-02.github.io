# Round 9 (Dec 12, 2026)

Three mockups built after Rohan's round 8 feedback ("bland, no taste"). Each one is a static page; open it with a local server from the repo root so `/images/...` resolves (`python3 -m http.server` in a folder that holds these files plus a link to `public/images`). Rebuild with `python3 n1.py n1.html` (and n2, n3); shared content and themes live in `common.py`.

The pages share one content change: every project now leads with what it showed (a real result from `src/projects/*.json`), next to a drawn diagram of the method. The diagrams use real counts only (45 of 45, 150 / 9,094 / 0.58). The RailTEC drawing is labelled as an illustration.

## The mockups

| | Idea | Score after fixes (/28) |
|---|---|---|
| N1 Field book | A cloth-bound surveyor's book: green bookcloth cover with debossed contours and gilt name, then a ledger of "what I tested / what it showed". | 21 |
| N2 Summit | Raises M2: full-bleed Highlands photo, very wide name, findings as large statements, experience drawn as a trail profile (one step up per milestone). | 20 |
| N3 Map sheet | Raises M3: the sidebar becomes a map cover with a legend that filters the work and shows counts; the column is a paper sheet over a map grid. | 21 |

Round 8, scored the same way on rendered pages: M2 19/28, M3 18/28.

Before fixes: N1 20, N2 16, N3 20. Reviewer's ranking after fixes: N1 first (the only page with taste and evidence in every row), N3 second (best mechanics, still template-like), N2 third (strongest first impression, but the hero sells a face, not the work).

## Colours

Every page has a "Colour" switcher (mockup only; bottom right). Add `?theme=` to the URL to pick one:

| Theme | Ground | Accent |
|---|---|---|
| `racing` (Aston Martin racing green) | #04392d | gilt #d9c287 |
| `brewster` (Porsche 911 Brewster green) | #1c3128 | tan #d1aa7f |
| `jade` | #064a40 | pale jade #9fe3c8 |
| `highland` (Impeccable's pick: spruce with heather) | #13322a | heather #d6bfe3 |

## Still open
- WBV and expense extractor "Code" links: PRODUCT.md says both repos are public, but their JSON files have no GitHub link (WBV's says to wait for the team). Confirm before launch.
- iFind is left out: every field in its JSON is TODO, so it has no write-up to link.
- Tools line and "Scottish Highlands" caption come from earlier approved rounds, not from site.ts.
- N1 next steps if picked: one proof line above the phone fold, real index tabs for the filter, N3's legend counts.
- Critique method: Impeccable's dual-agent critique (design review and detector run separately). The direction roll ran degraded (impeccable.style is blocked from this environment), so there were no catalog challengers. No DESIGN.md yet; it gets written once Rohan picks a direction.
- `shots/` has desktop (1440) and phone (390) captures, fold and full page, for M2, M3 and N1–N3, plus a 2x2 theme grid per page.
