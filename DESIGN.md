---
name: Rohan Jain
description: Portfolio of an AI/ML engineer who tests whether systems still work on real data.
colors:
  midnight: '#1a2331'
  midnight-lifted: '#222d3f'
  midnight-slate: '#33425c'
  crimson: '#d23047'
  crimson-light: '#ff7385'
  off-white: '#fcfbfb'
  contour-slate: '#56688a'
  paddock-green: '#04392d'
  paddock-green-lifted: '#0b4a3b'
  contour-green: '#155c4a'
  brass: '#d9c287'
  tarnished-brass: '#716f50'
  field-paper: '#eceee4'
  field-paper-deep: '#dfe4d6'
  grid-line: '#cad1bd'
  ledger-ink: '#10201a'
  pencil: '#43544b'
  chalk: '#f4f2e8'
  sage-mist: '#b9ccc1'
typography:
  display:
    fontFamily: 'Besley, Georgia, serif'
    fontSize: 'clamp(38px, 4.3vw, 60px)'
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: '-0.02em'
  headline:
    fontFamily: 'Besley, Georgia, serif'
    fontSize: 'clamp(38px, 4.2vw, 56px)'
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: '-0.01em'
  result:
    fontFamily: 'Besley, Georgia, serif'
    fontSize: '26px'
    fontWeight: 400
    lineHeight: 1.3
  figure:
    fontFamily: 'Besley, Georgia, serif'
    fontSize: '40px'
    fontWeight: 400
    lineHeight: 1.1
    fontFeature: '"tnum" 1'
  title:
    fontFamily: 'Libre Franklin, system-ui, sans-serif'
    fontSize: '21px'
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: 'Libre Franklin, system-ui, sans-serif'
    fontSize: '18px'
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: 'Libre Franklin, system-ui, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.6
  date:
    fontFamily: 'Libre Franklin, system-ui, sans-serif'
    fontSize: '14px'
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: '"tnum" 1'
  label:
    fontFamily: 'Libre Franklin, system-ui, sans-serif'
    fontSize: '15px'
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: '0.04em'
  caption:
    fontFamily: 'Libre Franklin, system-ui, sans-serif'
    fontSize: '13px'
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: '4px'
  tab: '6px 6px 0 0'
spacing:
  xs: '8px'
  sm: '14px'
  md: '24px'
  lg: '32px'
  xl: '56px'
  xxl: '88px'
components:
  button-primary:
    backgroundColor: '{colors.brass}'
    textColor: '{colors.paddock-green}'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: '0 24px'
    height: '50px'
  tab:
    backgroundColor: '{colors.field-paper}'
    textColor: '{colors.ledger-ink}'
    rounded: '{rounded.tab}'
    padding: '0 16px'
    height: '46px'
  tab-hover:
    backgroundColor: '{colors.field-paper-deep}'
  tab-active:
    backgroundColor: '{colors.paddock-green}'
    textColor: '{colors.chalk}'
  nav-link:
    textColor: '{colors.sage-mist}'
    padding: '12px 0'
  nav-link-active:
    textColor: '{colors.chalk}'
---

# Design System: Rohan Jain

## Overview

**Creative North Star: "The Field Ledger"**

The site is a careful record of work done in the field. Each project is a ledger row: when and where, what he did and his part, and what it showed, written down plainly the way a surveyor logs a measurement. The contour lines come from his hiking and stay in the background as the landscape the ledger was kept in; they never compete with the entries.

Two materials carry the whole system. Paddock Green is the cover: the opening screen, the top bar and the closing contact band, with Brass used as fine lines and one button. Field Paper is the page: a warm, faintly gridded sheet where the work and experience rows sit in Ledger Ink. The serif is reserved for what was found, the sans does everything else, and nothing is set in a code font for effect.

Confirmed rejections: templated heroes that fill the screen with claims and no evidence; gimmicks that upstage the work; layouts that get hard on a phone; anything that reads bland or "no taste"; monospace worn as a developer costume; the overused AI-site faces (Inter, Geist, Space Grotesk, Fraunces and the like).

**Key Characteristics:**

- A green cover over a gridded paper ledger, joined by a shared Brass accent.
- One serif result line per project, always the loudest thing in its row.
- Contour lines as quiet landscape, and once as the frame around the portrait.
- Flat, tonal depth: stacked greens and thin Brass lines, never shadows.
- Every colour comes from one theme block, so the green can be swapped.

## Colors

### Default theme: Midnight (round 15)

Rohan's own colours from the original site: midnight navy with a crimson accent over off-white paper. Midnight is now the default theme; the green themes below stay available and every role keeps its name.

- **Midnight** (#1a2331): the cover (`--ground`) and the ink on paper. **Midnight Lifted** (#222d3f) and **Midnight Slate** (#33425c) are the second and third layers.
- **Crimson** (#d23047): the accent (`--metal`). Filled button with white text (4.9:1), the name in "Hello, I am Rohan Jain!", the availability dot, nav underline, section rules and the EROS figures on paper (4.9:1 on Off-white).
- **Crimson Light** (#ff7385): crimson text on navy (`--metal-text`, 5.7:1), because plain crimson is only 3.2:1 there: the "Latest finding" label, link hovers, the contact headline and focus rings on dark.
- **Off-white** (#fcfbfb) paper with #eff1f4 fills and #d5dae2 grid lines. With `--tint: 0%` the paper is not tinted toward the accent.
- **Contour Slate** (#56688a): the contour lines (`--topo`), so they stay quiet instead of turning red.

The RJ monogram from the original site sits in the top bar. The portrait is the blob cutout without contour rings.

### Green themes

Deep motor-racing green with brass fittings, over warm surveyor's paper.

### Primary

- **Paddock Green** (#04392d): the cover colour. Top bar, opening screen (top of its gradient), footer, the selected tab, and the result lines on paper.
- **Paddock Green Lifted** (#0b4a3b): the second green layer. Bottom of the opening-screen gradient and the whole contact band, so the cover has depth without shadows.
- **Contour Green** (#155c4a): the third layer, used only for small track glyphs on paper.

### Secondary

- **Brass** (#d9c287): the accent on green. The primary button, the availability dot, the "Latest finding" label, the active nav underline, the contour rings around the portrait, the contact headline and focus rings on dark.
- **Tarnished Brass** (#716f50): Brass darkened toward Ledger Ink so it can live on paper. Section double rules and large figures (40px EROS numbers). It is 4.4:1 on Field Paper, so it is for large text and lines only.

### Neutral

- **Field Paper** (#eceee4): the body background, Paddock paper tinted about 10% toward Brass so it reads as the same object as the cover.
- **Field Paper Deep** (#dfe4d6): tab hover and quiet fills on paper.
- **Grid Line** (#cad1bd): the 32px grid on paper, drawn at 50% strength.
- **Ledger Ink** (#10201a): body text, titles and row rules on paper.
- **Pencil** (#43544b): secondary text on paper: dates, "My part", captions, intros.
- **Chalk** (#f4f2e8): text on green.
- **Sage Mist** (#b9ccc1): secondary text on green (7.7:1 on Paddock Green).

### Named Rules

**The Brass Is Hardware Rule.** Brass appears as lines, one button, one dot and numbers, never as body text on paper and never as a fill bigger than a button.

**The One Theme Block Rule.** Each theme defines only `--ground --g2 --g3 --metal --paper --paper2 --ink --ink2 --line --on --on2`. Field Paper, Field Paper Deep, Grid Line and Tarnished Brass are derived from them (`color-mix(in oklab, var(--paper) 90%, var(--metal))`, `color-mix(in oklab, var(--paper2) 86%, var(--metal))`, `color-mix(in oklab, var(--line) 80%, var(--metal))`, `color-mix(in oklab, var(--metal) 52%, var(--ink))`), so swapping the green never needs a second edit. A theme whose accent is darker than its ground (Midnight) also sets four optional roles: `--metal-text` for accent text on dark, `--on-metal` for text on an accent fill, `--topo` for the contour lines and `--tint` for how much the accent tints the paper (default 10%). Midnight ships as the default; racing, brewster, jade and highland are kept as alternatives.

## Typography

**Display Font:** Besley (fallback Georgia, serif). A Clarendon with heavy slab-like serifs, the face of ledgers and railway timetables; it gives findings weight.
**Body Font:** Libre Franklin (fallback system-ui, sans-serif). Franklin Gothic's plain, civic voice for everything that isn't a finding, with tabular figures for dates.

### Hierarchy

- **Display** (400, clamp(38px, 4.3vw, 60px), 1.1, -0.02em, max 21ch): the one opening statement.
- **Headline** (400, clamp(38px, 4.2vw, 56px), 1.05, -0.01em): section heads ("Work, and what it showed", "Experience", the contact question).
- **Result** (400, 26px, 1.3, max 32ch, Paddock Green): what a project showed. One sentence, the loudest line in its row.
- **Figure** (400, 40px, 1.1, tabular): standalone numbers such as the EROS counts.
- **Title** (600, 21px, 1.25): project and role names.
- **Body** (400, 18px, 1.6, max 60ch): descriptions; 16px for "My part" and secondary lines.
- **Date** (400, 14px, 1.45, tabular figures, Pencil; the date itself 600 in Ledger Ink): the When column.
- **Label** (600, 15px, 0.04em tracking, uppercase): only the "Latest finding" label on the cover.
- **Caption** (400, 13px, 1.4): figure captions; the smallest text on the page.

### Named Rules

**The Serif Means Found Rule.** Besley sets headlines, results and figures, nothing else. If a line is not a finding or a heading, it is Libre Franklin.

**The No Costume Rule.** No monospace anywhere. Dates and numbers line up with tabular figures, not a code font.

## Layout

A centred column, max 1240px wide with 56px side padding (24px at 860px and below). The cover is a two-column grid: copy on the left, portrait on the right at clamp(176px, 21.6vw, 304px) with a clamp(48px, 6vw, 96px) gap; at 860px and below the portrait drops and a small round avatar sits above the name. The cover is kept short (48px top, 64px bottom) so the Work heading is on the first screen at 1440x900.

The ledger is a three-column grid (150px | 1fr | 1.1fr, 32px gap) with 32px row padding and a 1px rule between rows; Experience uses the same grid with 22px rows. At 980px and below the columns stack and each result gets a small "What it showed" label. Sections on paper use 88px top padding (56px for Work, 24px for Experience) and 96px bottom. Breakpoints: 980px (ledger stacks), 860px (cover stacks, side padding 24px), 560px (tabs tighten), 420px (nav trims).

## Elevation & Depth

Flat. Depth comes from tonal layers: Paddock Green for the bar, a vertical gradient from Paddock Green to Paddock Green Lifted on the cover, Paddock Green Lifted for the contact band, and paper below. Brass hairlines at 30–35% strength separate the bar and the contact band from what's next to them.

**Shadow Vocabulary:** none. The only floating element is the mockup theme switcher, which does not ship.

### Named Rules

**The Flat Ledger Rule.** No box-shadow, glow or blur on anything that ships. If something needs to stand out, give it a different green or a Brass line.

## Shapes

Mostly square. The primary button has a 4px radius; filter tabs are folder tabs with 6px top corners and a 3px bottom edge; everything else (rows, sections, bands) is square-cornered with 1px rules. Section heads sit on a 3px double rule in Tarnished Brass.

The one organic shape is the portrait: a soft, lopsided blob from Rohan's own SVG (`clipPath` in object-bounding-box units, `BLOB_PATH` in `art.ts`) on a 4:5 frame, with the photo cropped so the face sits just above the blob's centre. A backup shape, `BLOB_PATH_SHAPE1`, is kept in the same file with its crop in `docs/redesign/round16/`. No rings. Phones show a round avatar instead. The background contours ring the portrait like the lines around a summit: about a dozen rings, warped into lobes and bays; the slope changes around the summit so rings bunch up on one side and spread on another, a lower rise nearby bends them, and the outer rings smooth out (`TOPO_INNER` in `art.ts`, generated from `BLOB_PATH` by `docs/redesign/round16/contours.py`). The SVG is anchored to the portrait's frame, so the rings stay centred on the blob at every width; it fades out radially with distance, at 0.22 opacity, every fifth ring slightly heavier like an index contour, with uneven gaps between rings. On phones the frame stays, off the top-right corner, with the photo hidden.

## Components

### Buttons

Solid, quiet and singular: one per screen.

- **Primary** ("Email me"): Brass fill, Paddock Green text, 600 weight, 50px tall, 24px side padding, 4px radius. Hover brightens about 8%. Focus ring: 2px Brass on green.
- **Secondary actions** (LinkedIn, GitHub, Résumé (PDF)) are underlined text links in Chalk with 12px vertical padding for a 44px+ target; hover turns them Brass.
- **Copy address** (contact band): outlined in Chalk at low strength, 50px tall; announces "Address copied" to screen readers.

### Filter tabs

Folder tabs for tracks (All work, AI engineering, NLP, Robotics and vision). 46px tall, 1px Ledger Ink border with a 3px bottom edge, Field Paper fill. Hover: Field Paper Deep. Selected: Paddock Green fill, Chalk text, Brass bottom edge and Brass glyph. A polite live line under them says "Showing n of total projects".

### Navigation

A sticky 68px Paddock Green bar (60px on phones) with the name on the left and Work / Projects / Experience / Contact plus a compact outlined `Pause motion` / `Resume motion` button on the right in Sage Mist; the current section is Chalk with a 1px Brass underline (scroll-spy). At 680px and below the motion button collapses to a 44px icon-only target with a visually hidden label. Brass hairline below.

### Ledger row (signature component)

When | What I did | What it showed. The When column has the date (600, Ledger Ink), place, and track glyphs in Contour Green. The middle column has the title, a plain description and "My part: …" in Pencil at 16px. The right column leads with one Result line in Besley, then supporting text, an optional method diagram drawn in Paddock Green line art with a caption, and links ("Read the write-up →", "Code ↗") at 44px tall. Rows without a result yet say "Where it stands" instead.

### Blob portrait (signature component)

The portrait clipped to the blob, placed right of the opening statement. Its alt text is the name; on phones the avatar version beside the name uses empty alt.

### Contact band

Paddock Green Lifted, a Brass hairline on top, a Besley headline in Brass ("Hiring for Summer 2027?"), the email address in Besley as a link, then Copy address, LinkedIn, GitHub and Résumé (PDF).

## Motion

Motion explains what changed and otherwise stays out of the way. It lives in `styles/motion.css` and `src/lib/motion.ts`.

- **Tokens.** One arrival curve, `--ease-out` (cubic-bezier(0.16, 1, 0.3, 1)), and `--ease-in` for exits. Durations: `--dur-press` 110ms (press, tab release), `--dur-hover` 180ms (link and button colour), `--dur-state` 260ms (small state changes), `--dur-enter` 420ms (arrivals). Exits are faster than entrances.
- **Focal moment: the contour field.** Points of light walk along the hero's contour lines, on the same polylines as the SVG, and a nearby pointer lifts their brightness and pace. Points only travel where they can be seen (near enough to the portrait for the rings to show, clear of the text, not behind the photo) and fade with distance from it, as the rings do; every visible stretch of line gets one before any gets more, and neighbouring contours flow in opposite directions. One canvas, at most 72 points (30 on phones), paused off screen and in hidden tabs.
- **Hero entrance.** The opening text rises in 10px with a 40ms step; everything has arrived by about 580ms.
- **Ledger.** Section heads rise while their double rule is ruled in from the left; rows below the fold rise in once; method diagrams draw their lines the first time they scroll into view. Changing the track filter fades out rows that no longer match, then slides the rest into place and fades new ones in.
- **Top bar.** One crimson underline slides to the section in view; a 2px crimson line along the bar's bottom edge shows reading progress where scroll-driven animation is supported.
- **Hover.** Every link and button changes two things. Text links turn crimson while a 2px crimson bar draws in from the left; the crimson button and the copy button fill with chalk from the left and their text turns navy; filter tabs rise 3px on a white face with a crimson outline, label and glyph (brighter than at rest, never greyer).
- **Construction crew.** Small stick-figure workers in crimson hard hats work on parts of the page, each with a sign: "Work in progress" on the portrait, "Working on it", "Under maintenance", "Improvements are coming" and so on elsewhere, and "Oops, you weren't supposed to see this" on any TODO placeholder (preview builds). Each spot sets a pose and a facing: kneeling and hammering the edge, sitting with legs tucked aside and tapping beside him, or standing and nailing up his own sign (the sign sits in front of him; otherwise behind him, beside his feet). He hammers from the elbow: the forearm does the work, the upper arm lifts a little, a spark on the strike (1.1s, each worker out of step). Between bouts of hammering (five to nine knocks) a worker gets up, ambles a few steps along his edge (up to about 110px, at about 38px a second, his sign closes while he walks and pops back up when he starts again, always on the page), and starts again there, sometimes facing the other way; the one on the portrait stays put, and so does any with no room on his edge. They live in one overlay layer over the page body (`ConstructionCrew.tsx`, spots chosen by selector per page), under the sticky bars and never on headings: one per 1000px of page height (two to five), at least 520px apart. Positions come from layout offsets, so scrolling and the rise-in reveals never shift them. Bring the pointer within about 69px and he does a double take (he springs up, hands up, hat off his head, a crimson "!?", a shiver) for about 0.6s, then runs away from the pointer, arms pumping and the hammer swinging low, off the nearest edge of the screen; move away and he walks back and gets on with it (a tap does the same on touch). Scrolling alone never scares one off. Every moving part is its own box animated with transform and opacity only, so it all runs on the compositor; workers out of view stop. Decorative and aria-hidden; with reduced motion they hold still and never run.
- **Motion toggle.** A `Pause motion` / `Resume motion` button in the top bar pauses or resumes continuous decorative motion (the construction crew animations/loops and the hero contour field canvas). It initializes paused when `prefers-reduced-motion: reduce` is active, persists any explicit user override in `localStorage` (`site-motion-preference`), and mirrors the state onto `.site[data-motion='paused' | 'running']`. One-shot entrances, scroll reveals, hover transitions and the custom cursor remain governed by `prefers-reduced-motion`.
- **Cursor.** Mouse and trackpad only. A navy arrow with a chalk edge becomes a crimson pointing hand over anything clickable; the arrow shrinks and turns away as the hand turns in (260ms), and back again on leaving. It sits exactly on the pointer, with no easing or trail. With reduced motion, the same two shapes are plain system cursors. Form fields keep the text caret.

### Named Rules

**The Visible By Default Rule.** Nothing is hidden before script runs. Reveal states are classes added by script, and only to content still below the fold.

**The Reduced Motion Rule.** With `prefers-reduced-motion: reduce` there is no canvas, no animated cursor, no entrance or reveal, no crew motion, and filter changes are instant; colour and state changes remain. The top bar's `Pause motion` / `Resume motion` button initializes paused under `prefers-reduced-motion: reduce` and lets any visitor pause or explicitly resume the continuous decorative motion (the contour canvas and the construction crew), persisted in `localStorage`.

## Do's and Don'ts

### Do:

- **Do** keep exactly one Besley result line per project and make it the loudest text in the row (26px, Paddock Green).
- **Do** take every colour from the theme block and the four derived mixes; change the green by editing one theme, nothing else.
- **Do** keep Brass to lines, the one primary button, the availability dot, numbers and the contact headline.
- **Do** keep the cover short enough that the Work heading shows on the first screen at 1440x900.
- **Do** use tabular figures (`font-variant-numeric: tabular-nums`) for dates and numbers.
- **Do** keep tap targets at 44px or more and contrast at 4.5:1 or more for body text (Tarnished Brass only for text 24px and up).
- **Do** keep the blob shape for the portrait only.

### Don't:

- **Don't** use monospace, or any of Inter, Roboto, Geist, Space Grotesk, Fraunces, Instrument Sans or Plus Jakarta Sans.
- **Don't** add drop shadows, glows, gradients on text, or a radial spotlight behind the portrait.
- **Don't** set Brass (#d9c287) as text on Field Paper; use Tarnished Brass (#716f50) at 24px or larger.
- **Don't** raise the background contour lines above 0.2 opacity or let them run under the opening statement at full strength.
- **Don't** fill the opening screen with claims: it carries the name, one statement, one linked finding, contact links, the résumé and availability, and nothing more.
- **Don't** ship the theme switcher; it exists only to compare greens in the mockups.
- **Don't** put grid paper behind the green sections, or green behind the ledger.
