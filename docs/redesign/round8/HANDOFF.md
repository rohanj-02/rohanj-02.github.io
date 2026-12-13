# Handoff for the next design round (Dec 11, 2026)

Rohan wants Claude Code to do the design work from here. This file is what a new session needs.

## Where things stand
- Branches: `portfolio-signal-fixes` (audit fixes, upgraded deps, PRODUCT.md), `portfolio-redesign` (this branch: brief, critiques, every mockup round, photos in public/images), `portfolio-mockups` (round 8 as static pages in public/mockups for Vercel previews). Master is untouched. No PR, no merge.
- Read first: PRODUCT.md (approved brief), docs/redesign/critique-*.md, this folder.
- Round 8 (this folder): m1/m2/m3 generators plus content.py (all real site content and a marching-squares contour generator). Rendered in a browser at 1440 and 500 wide; the Impeccable detector was clean. They were NOT scored on the 28-point rubric.

## What Rohan said about round 8
- M1 is out. He's torn between M2 (forest header with photo) and M3 (topo sidebar).
- All of it looks bland, "no taste". It reads as "this person is good", not "I should hire this person on my team right now". Rubric scores didn't fix that; his eye wins over scores.
- Keep the contour lines; they tie to his hiking.
- Keep color swappable (CSS variables). Explore a darker, luxury green: the dark greens on Aston Martin and the Porsche 911 (racing greens), jade, and any color Impeccable suggests.
- Install or pull in more design skills if they help (Impeccable is at github.com/pbakaus/impeccable).

## Rules that still hold
- Facts only from PRODUCT.md, src/data/site.ts and src/projects/*.json. No invented metrics.
- RailTEC: problem and methods only, no results.
- Binocular credits Kinjalk Parth and Yashwin Agrawal.
- Every project links to a write-up page, with a clear button.
- The tools line goes somewhere other than under the hero.
- No AI-sounding copy or slogans. Example he hated: "I like the part after the demo works, when you find out if it holds up."
- Work on branches only; never touch master or the production deployment. Vercel branch previews are fine.

## Open content gaps (leave out rather than guess)
Goldman start year (2023 assumed), RailTEC role title, LCS2 dates, what iFind was for, expense extractor results, resume PDF.
