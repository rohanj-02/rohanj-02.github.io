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
  paper-fill: '#eff1f4'
  paper-grid: '#d5dae2'
  slate-ink: '#535a67'
  navy-mist: '#b9c1ce'
  white: '#ffffff'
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
    fontSize: 'clamp(40px, 4.8vw, 66px)'
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: '-0.01em'
  headline:
    fontFamily: 'Besley, Georgia, serif'
    fontSize: 'clamp(38px, 4.2vw, 56px)'
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: '-0.01em'
  case-title:
    fontFamily: 'Besley, Georgia, serif'
    fontSize: 'clamp(34px, 4.2vw, 54px)'
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: '-0.015em'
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
  lead:
    fontFamily: 'Libre Franklin, system-ui, sans-serif'
    fontSize: 'clamp(21px, 2vw, 27px)'
    fontWeight: 500
    lineHeight: 1.35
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
    backgroundColor: '{colors.crimson}'
    textColor: '{colors.white}'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: '0 24px'
    height: '50px'
  button-primary-hover:
    backgroundColor: '{colors.off-white}'
    textColor: '{colors.midnight}'
  button-copy:
    textColor: '{colors.off-white}'
    rounded: '{rounded.sm}'
    padding: '0 20px'
    height: '50px'
  button-copy-hover:
    backgroundColor: '{colors.off-white}'
    textColor: '{colors.midnight}'
  tab:
    backgroundColor: '{colors.off-white}'
    textColor: '{colors.midnight}'
    rounded: '{rounded.tab}'
    padding: '0 16px'
    height: '46px'
  tab-hover:
    backgroundColor: '{colors.off-white}'
    textColor: '{colors.crimson}'
  tab-active:
    backgroundColor: '{colors.midnight}'
    textColor: '{colors.off-white}'
  nav-link:
    textColor: '{colors.navy-mist}'
    padding: '12px 0'
  nav-link-hover:
    textColor: '{colors.crimson-light}'
  nav-link-active:
    textColor: '{colors.off-white}'
  archive-card:
    backgroundColor: '{colors.off-white}'
    textColor: '{colors.midnight}'
    padding: '24px'
  archive-card-hover:
    backgroundColor: '{colors.paper-fill}'
---

# Design System: Rohan Jain

## Overview

**Creative North Star: "The Field Ledger"**

The site is a careful record of work done in the field. Each project is a ledger row: when and where, what he did and his part, and what it showed, written down plainly the way a surveyor logs a measurement. The contour lines come from his hiking and stay in the background as the landscape the ledger was kept in; they never compete with the entries.

Two materials carry the whole system. Midnight navy is the cover: the opening screen, the top bar and the closing contact band, with Crimson used as fine lines and one button. Off-white paper is the page: a neutral, faintly gridded sheet where the work and experience rows sit in Midnight ink. The serif is reserved for what was found, the sans does everything else, and nothing is set in a code font for effect.

Confirmed rejections: templated heroes that fill the screen with claims and no evidence; gimmicks that upstage the work; layouts that get hard on a phone; anything that reads bland or "no taste"; monospace worn as a developer costume; the overused AI-site faces (Inter, Geist, Space Grotesk, Fraunces and the like).

**Key Characteristics:**

- A navy cover over a gridded paper ledger, joined by a shared Crimson accent.
- One serif result line per project, always the loudest thing in its row.
- Contour lines as quiet landscape, and once as the frame around the portrait.
- Flat, tonal depth: stacked navies and thin Crimson lines, never shadows.
- Every colour comes from one theme block, so the whole palette can be swapped.

## Colors

Rohan's own colours from the original site: midnight navy with a crimson accent over off-white paper. Midnight (round 15) is the default theme and the only one the site uses (`data-theme="midnight"` in `layout.tsx`); the green themes at the end of this section stay available in `styles/globals.css`, and every role keeps its name.

### Primary

- **Midnight** (#1a2331): the cover (`--ground`) and the ink on paper (`--ink`). Top bar, opening screen (top of its gradient), the selected tab, headlines, result lines, body text and focus rings on paper.
- **Midnight Lifted** (#222d3f): the second navy layer (`--g2`). Bottom of the opening-screen gradient, the whole contact band and the footer, so the cover has depth without shadows.
- **Midnight Slate** (#33425c): the third layer (`--g3`), used only for small track glyphs on paper.

### Secondary

- **Crimson** (#d23047): the accent (`--metal`). The primary button with White text (4.9:1), the name in "Hello, I am Rohan Jain!", the availability dot, the nav underline and reading progress, the selected tab's bottom edge, and on paper the section double rules, the EROS figures and link hovers (4.8:1 on Off-white). It is only 3.2:1 on Midnight and 2.8:1 on Midnight Lifted, so on navy it is for the large greeting, lines and fills, never small text.
- **Crimson Light** (#ff7385): crimson text on navy (`--metal-text`, 6.0:1 on Midnight, 5.3:1 on Midnight Lifted): the "Latest finding" label, link hovers, the selected tab's glyph, the contact headline and focus rings on dark.

### Neutral

- **Off-white** (#fcfbfb): the paper (`--paper`) and the text on navy (`--on`). With `--tint: 0%` the paper is not tinted toward the accent.
- **Paper Fill** (#eff1f4): quiet fills on paper (`--paper2`): card hovers, technology tags and the result callout on a case study.
- **Paper Grid** (#d5dae2): the 32px grid on paper (`--line`), drawn at 50% strength, and light borders on project pages.
- **Slate Ink** (#535a67): secondary text on paper (`--ink2`, 6.7:1 on Off-white): dates, "My part", captions, intros; also the rules between ledger rows.
- **Navy Mist** (#b9c1ce): secondary text on navy (`--on2`, 8.7:1 on Midnight): nav links, the credential line, the finding.
- **White** (#ffffff): text on a Crimson fill (`--on-metal`), nothing else.
- **Contour Slate** (#56688a): the contour lines (`--topo`), so they stay quiet instead of turning red.

### Alternate themes (green)

Not used on the site. Racing, brewster, jade and highland are kept in `styles/globals.css`; the colours below are racing's: deep motor-racing green with brass fittings, over warm surveyor's paper. The top bar logo, the two cursors and the browser `theme-color` are navy and crimson files or values outside the theme block, so a real switch to green has to change those too.

- **Paddock Green** (#04392d): racing's cover colour, in Midnight's place.
- **Paddock Green Lifted** (#0b4a3b): the second green layer, in place of Midnight Lifted.
- **Contour Green** (#155c4a): the third layer, for small track glyphs on paper.
- **Brass** (#d9c287): the accent on green, in place of both crimsons, and the contour lines.
- **Tarnished Brass** (#716f50): Brass darkened toward Ledger Ink so it can live on paper. Section double rules and large figures (40px EROS numbers). It is 4.4:1 on Field Paper, so it is for large text and lines only.
- **Field Paper** (#eceee4): the body background, racing's paper tinted 10% toward Brass so it reads as the same object as the cover.
- **Field Paper Deep** (#dfe4d6): quiet fills on paper.
- **Grid Line** (#cad1bd): the 32px grid on paper, drawn at 50% strength.
- **Ledger Ink** (#10201a): body text, titles and row rules on paper.
- **Pencil** (#43544b): secondary text on paper.
- **Chalk** (#f4f2e8): text on green.
- **Sage Mist** (#b9ccc1): secondary text on green (7.7:1 on Paddock Green).

### Named Rules

**The Brass Is Hardware Rule.** The accent (Crimson on Midnight, Brass on green) appears as lines, one button, one dot, numbers, the name in the greeting and hover states, never as body text on paper and never as a fill bigger than a button.

**The One Theme Block Rule.** Each theme defines only `--ground --g2 --g3 --metal --paper --paper2 --ink --ink2 --line --on --on2`. Paper, quiet fill, grid line and the accent that sits on paper are derived from them as `--pw`, `--pw2`, `--lw` and `--accent-ink`: the first three mix the accent into `--paper`, `--paper2` and `--line` at 1, 1.4 and 2 times `--tint`, and the last mixes `--ink` into the accent at 4.8 times `--tint`, all in oklab, so swapping the theme never needs a second edit to the page's CSS. A theme whose accent is darker than its ground (Midnight) also sets four optional roles: `--metal-text` for accent text on dark, `--on-metal` for text on an accent fill, `--topo` for the contour lines and `--tint` for how much the accent tints the paper (default 10%; Midnight sets 0%, so its four derived colours are Off-white, Paper Fill, Paper Grid and Crimson themselves). Midnight ships as the default; racing, brewster, jade and highland are kept as alternatives.

## Typography

**Display Font:** Besley (fallback Georgia, serif). A Clarendon with heavy slab-like serifs, the face of ledgers and railway timetables; it gives findings weight.
**Body Font:** Libre Franklin (fallback system-ui, sans-serif). Franklin Gothic's plain, civic voice for everything that isn't a finding, with tabular figures for dates.

### Hierarchy

- **Display** (400, clamp(40px, 4.8vw, 66px), 1.08, -0.01em): the greeting, "Hello, I am Rohan Jain!", with the name in Crimson.
- **Headline** (400, clamp(38px, 4.2vw, 56px), 1.05, -0.01em): section heads ("Work, and what it showed", "Experience", the contact question) and the projects archive title.
- **Case title** (400, clamp(34px, 4.2vw, 54px), 1.08, -0.015em, max 24ch): the project name on its case study page.
- **Result** (400, 19px, 1.45, max 44ch, Midnight; 18px on phones): what a project showed. One sentence, always smaller than the project title; 22px at 1.4 in a case study's result callout, or 19px when the result is a list.
- **Figure** (400, 40px, 1.1, tabular): standalone numbers such as the EROS counts.
- **Lead** (500, clamp(21px, 2vw, 27px), 1.35, max 32ch): the one opening statement, under the greeting.
- **Title** (600, 21px, 1.25; project titles are 24px where the row stacks): project and role names. Where the row stacks, everything under "What it showed" is indented behind a 3px line, so it reads as part of the project.
- **Body** (400, 18px, 1.6, max 60ch): descriptions; 16px for "My part" and secondary lines, 20px for a case study's summary.
- **Date** (400, 14px, 1.45, tabular figures, Slate Ink; the date itself 600 in Midnight): the When column.
- **Label** (600, 15px, 0.04em tracking, uppercase): the "Latest finding" label on the cover. Project pages use the same style at 13px to 15px with 0.04em to 0.05em tracking for section headings, tracks and the jump bar.
- **Caption** (400, 13px, 1.4): figure captions and technology tags; the smallest text on the page apart from the construction crew's signs (11px, 9.5px on phones).

### Named Rules

**The Serif Means Found Rule.** Besley sets headlines, results and figures, nothing else. If a line is not a finding or a heading, it is Libre Franklin. The one exception is the email address in the contact band.

**The No Costume Rule.** No monospace anywhere. Dates and numbers line up with tabular figures, not a code font.

## Layout

A centred column, max 1240px wide with 56px side padding (24px on paper at 980px and below, 24px everywhere at 860px and below, 16px for the bar, cover and contact band at 560px and below). The cover is a two-column grid: copy on the left, portrait on the right at clamp(176px, 21.6vw, 304px) with a clamp(48px, 6vw, 96px) gap; at 860px and below the portrait drops and a small round avatar sits above the name. The cover is kept short (48px top, 64px bottom) so the Work heading is on the first screen at 1440x900.

The ledger is a three-column grid (150px | 1fr | 1.1fr, 32px gap) with 32px row padding and a 1px rule between rows; Experience uses the same grid with 22px rows. At 980px and below the columns stack and each result gets a small "What it showed" label. Sections on paper use 88px top padding (56px for Work, 24px for Experience) and 96px bottom.

Project pages use the same paper column. The archive sets recent work in two columns (20px gap) and earlier work in three (16px gap). A case study with media puts it beside the text (1fr | 1.15fr, 40px gap) under a sticky jump bar, with three related projects and a previous/next pager at the end.

Breakpoints: 980px (ledger and case study stack, earlier work drops to two columns), 860px (cover stacks, side padding 24px, project grids go to one column), 600px (construction crew's signs shrink and its phone positions apply), 560px (tabs tighten), 420px (nav trims to the RJ monogram).

## Elevation & Depth

Flat. Depth comes from tonal layers: Midnight for the bar, a vertical gradient from Midnight to Midnight Lifted on the cover, Midnight Lifted for the contact band and footer, and paper below. Crimson hairlines at 30–35% strength separate the bar and the contact band from what's next to them.

**Shadow Vocabulary:** none. The sticky top bar, the case study jump bar, the construction crew and the cursor sit above the page without shadows. The mockup theme switcher does not ship.

### Named Rules

**The Flat Ledger Rule.** No box-shadow, glow or blur on anything that ships. If something needs to stand out, give it a different navy or a Crimson line.

### Known Exceptions

Older Tailwind components that still break the rules above. They are listed so nobody copies them; the rule stands until Rohan decides.

- **MediaCarousel** (case studies) breaks the Flat Ledger Rule: round previous and next buttons with a large shadow, and a full-screen button with a medium shadow and 6px corners. All three are 40px, under the 44px tap target.
- **Modal** (the full-screen media viewer) breaks it too: a panel with an extra-large shadow and 8px corners over a 75% grey backdrop that isn't a theme colour, and a close button with 6px corners.
- **ProjectCard** breaks it, but is unused: an extra-large shadow and 8px corners. Only `ProjectSection` imports it and no page uses that, so it doesn't reach the site.
- **Rounded where they should be square, no shadow:** the technology pills and link icons on case studies (fully round), and the buttons and description box inside the media viewer (6px and 8px).

## Shapes

Mostly square. The primary and copy buttons have a 4px radius; filter tabs are folder tabs with 6px top corners and a 3px bottom edge; the RJ monogram has 7px corners and the crew's signs 3px; everything else (rows, sections, bands, project cards) is square-cornered with 1px rules, apart from the known exceptions above. Section heads sit on a 3px double rule in Crimson.

The one organic shape is the portrait: a soft, lopsided blob from Rohan's own SVG (`clipPath` in object-bounding-box units, `BLOB_PATH` in `art.ts`) on a 4:5 frame, with the photo cropped so the face sits just above the blob's centre. A backup shape, `BLOB_PATH_SHAPE1`, is kept in the same file with its crop in `docs/redesign/round16/`. No rings. Phones show a round avatar instead. The background contours ring the portrait like the lines around a summit: about a dozen rings, warped into lobes and bays; the slope changes around the summit so rings bunch up on one side and spread on another, a lower rise nearby bends them, and the outer rings smooth out (`TOPO_INNER` in `art.ts`, generated from `BLOB_PATH` by `docs/redesign/round16/contours.py`). The SVG is anchored to the portrait's frame, so the rings stay centred on the blob at every width; it fades out radially with distance, at 0.22 opacity, every fifth ring slightly heavier like an index contour, with uneven gaps between rings. At 860px and below the frame stays, off the top-right corner, with the photo hidden and the rings at 70% of that strength.

## Components

### Buttons

Solid, quiet and singular: one per screen.

- **Primary** ("Email me"): Crimson fill, White text, 600 weight, 50px tall, 24px side padding, 4px radius. Hover fills it with Off-white from the left and turns the text Midnight; press moves it down 1px. Focus ring: 2px Off-white, 4px out.
- **Secondary actions** (LinkedIn, GitHub, Résumé (PDF)) are underlined text links in Off-white with 12px vertical padding for a 44px+ target; hover turns them Crimson Light and draws a 2px bar in from the left. Focus ring: 2px Crimson Light on navy, 2px Midnight on paper.
- **Copy address** (contact band): outlined in Off-white at 35% strength, 50px tall, 4px radius, with the same Off-white fill on hover; announces "Address copied" to screen readers.

### Filter tabs

Folder tabs for tracks (All work, AI engineering, NLP, Robotics and vision). 46px tall, 1px Midnight border with a 3px bottom edge, Off-white fill. Hover: the tab rises 3px, still on an Off-white face, with a Crimson outline, label and glyph. Selected: Midnight fill, Off-white text, Crimson bottom edge and Crimson Light glyph. The archive uses the same tabs plus "Earlier work". A polite live line under them says "Showing n of total projects".

### Navigation

A sticky 68px Midnight bar (60px at 860px and below) with the RJ monogram from the original site and the name on the left, and Work / Projects / Experience / Contact on the right in Navy Mist; the current section or page is Off-white with a 1px Crimson underline (scroll-spy on the home page), and hover is Crimson Light. Crimson hairline below. At 420px and below the monogram stands in for the name.

### Ledger row (signature component)

When | What I did | What it showed. The When column has the date (600, Midnight), place, and track glyphs in Midnight Slate. The middle column has the title, a plain description and "My part: …" in Slate Ink at 16px. The right column leads with one Result line in Besley, then supporting text, an optional method diagram drawn in Midnight line art with a caption, and links ("Read the write-up →", "Code ↗") at 44px tall. Rows without a result yet say "Where it stands" instead.

### Blob portrait (signature component)

The portrait clipped to the blob, placed right of the opening statement. Its alt text is the name; on phones the avatar version beside the name uses empty alt.

### Project cards and case studies

Quiet paper cards that lead to a longer record.

- **Archive card:** Off-white, square, 1px Slate Ink border, 24px padding (18px by 20px for earlier work), with tracks and date, a Title, a short description and technology tags on Paper Fill. Hover: Paper Fill with a Midnight border. Focus ring: 2px Midnight.
- **Jump bar:** a sticky Off-white strip under the top bar with a 1px Midnight border and a 3px bottom edge, like the tabs. Links are 44px tall; the current section has a Midnight fill, Off-white text and a Crimson bottom edge.
- **Result callout:** Paper Fill with a 3px Midnight line on the left and the result in Besley.

### Contact band

Midnight Lifted, a Crimson hairline on top, a Besley headline in Crimson Light ("Hiring for Summer 2027?"), the email address in Besley as a link, then Copy address, LinkedIn, GitHub and Résumé (PDF).

## Motion

Motion explains what changed and otherwise stays out of the way. It lives in `styles/motion.css` and `src/lib/motion.ts`.

- **Tokens.** One arrival curve, `--ease-out` (cubic-bezier(0.16, 1, 0.3, 1)), and `--ease-in` for exits. Durations: `--dur-press` 110ms (press, tab release), `--dur-hover` 180ms (link and button colour), `--dur-state` 260ms (small state changes), `--dur-enter` 420ms (arrivals). Exits are faster than entrances.
- **Focal moment: the contour field.** Points of light walk along the hero's contour lines, on the same polylines as the SVG, and a nearby pointer lifts their brightness and pace. Points only travel where they can be seen (near enough to the portrait for the rings to show, clear of the text, not behind the photo) and fade with distance from it, as the rings do; every visible stretch of line gets one before any gets more, and neighbouring contours flow in opposite directions. One canvas, at most 72 points (30 on phones), paused off screen and in hidden tabs.
- **Hero entrance.** The opening text rises in 10px with a 40ms step; everything has arrived by about 580ms.
- **Ledger.** Section heads rise while their double rule is ruled in from the left; rows below the fold rise in once; method diagrams draw their lines the first time they scroll into view. Changing the track filter fades out rows that no longer match, then slides the rest into place and fades new ones in.
- **Expense extractor figures.** Three small stories told once, on first scroll into view, in under four seconds: records folding into one expense (home page), the agent tracing one payment, and 189 dots filling in tier by tier (write-up, each with a Replay button). The finished figure is the default state; made-up examples say so in the caption.
- **Word Before the Verdict figures.** On the home page, one gavel strike lands ten overruled verdicts for a weak reviewer, then another for a strong one, in about three seconds. In the write-up's Problem, the visitor picks the better of two answers, then the author tags trade places; it waits for a click. In Result, a note drops onto a beam that tilts to +9.8 and −10.9 points, drawn to scale, once on first scroll into view.
- **Groundwork figures.** On the home page, a runner lands, a line drops from the hip, and the overstriding landing fades in over it. It plays once when scrolled into view. In the Problem section of the write-up, two runners loop until you pick the one overstriding. In Approach, a slider moves both runners through one stride. In Result, a real clip loops at half speed with the tracking drawn on it and pauses at each landing. The runners are drawn from tracked positions. The far arm is hidden in the video, so it copies the near one.
- **Top bar.** One crimson underline slides to the section in view; a 2px crimson line along the bar's bottom edge shows reading progress where scroll-driven animation is supported.
- **Hover.** On the home page and in the top bar, every link and button changes two things. Text links turn crimson while a 2px crimson bar draws in from the left; the crimson button and the copy button fill with Off-white from the left and their text turns navy; filter tabs rise 3px on an Off-white face with a crimson outline, label and glyph (brighter than at rest, never greyer).
- **Construction crew.** Small stick-figure workers in crimson hard hats work on parts of the page, each with a sign: "Work in progress" on the portrait, "Working on it", "Under maintenance", "Improvements are coming" and so on elsewhere, and "Oops, you weren't supposed to see this" on any TODO placeholder (preview builds). Each spot sets a pose and a facing: kneeling and hammering the edge, sitting with legs tucked aside and tapping beside him, or standing and nailing up his own sign (the sign sits in front of him; otherwise behind him, beside his feet). He hammers from the elbow: the forearm does the work, the upper arm lifts a little, a spark on the strike (1.1s, each worker out of step). Between bouts of hammering (five to nine knocks) a worker gets up, ambles a few steps along his edge (up to about 110px, at about 38px a second, his sign closes while he walks and pops back up when he starts again, always on the page), and starts again there, sometimes facing the other way; the one on the portrait stays put, and so does any with no room on his edge. They live in one overlay layer over the page body (`ConstructionCrew.tsx`, spots chosen by selector per page), under the sticky bars and never on headings: one per 1000px of page height (two to five), at least 520px apart. Positions come from layout offsets, so scrolling and the rise-in reveals never shift them. Bring the pointer within about 69px and he does a double take (he springs up, hands up, hat off his head, a crimson "!?", a shiver) for about 0.6s, then runs away from the pointer, arms pumping and the hammer swinging low, off the nearest edge of the screen; move away and he walks back and gets on with it (a tap does the same on touch). Scrolling alone never scares one off. Every moving part is its own box animated with transform and opacity only, so it all runs on the compositor; workers out of view stop. Decorative and aria-hidden; with reduced motion they hold still and never run.
- **Cursor.** Mouse and trackpad only. A navy arrow with an off-white edge becomes a crimson pointing hand over anything clickable; the arrow shrinks and turns away as the hand turns in (260ms), and back again on leaving. It sits exactly on the pointer, with no easing or trail. With reduced motion, the same two shapes are plain system cursors. Form fields keep the text caret.

### Named Rules

**The Visible By Default Rule.** Nothing is hidden before script runs. Reveal states are classes added by script, and only to content still below the fold.

**The Reduced Motion Rule.** With `prefers-reduced-motion: reduce` there is no canvas, no animated cursor, no entrance or reveal, and filter changes are instant. Colour and state changes remain.

## Do's and Don'ts

### Do:

- **Do** keep exactly one Besley result line per project and make it the loudest text in the row (26px, Midnight).
- **Do** take every colour from the theme block and the four derived mixes; change the palette by editing one theme, not single components.
- **Do** keep the accent to lines, the one primary button, the availability dot, numbers, the name in the greeting, the "Latest finding" label, the contact headline and hover states.
- **Do** keep the cover short enough that the Work heading shows on the first screen at 1440x900.
- **Do** use tabular figures (`font-variant-numeric: tabular-nums`) for dates and numbers.
- **Do** keep tap targets at 44px or more and contrast at 4.5:1 or more for body text (Crimson on navy only for text 24px and up).
- **Do** keep the blob shape for the portrait only.

### Don't:

- **Don't** use monospace, or any of Inter, Roboto, Geist, Space Grotesk, Fraunces, Instrument Sans or Plus Jakarta Sans.
- **Don't** add drop shadows, glows, gradients on text, or a radial spotlight behind the portrait.
- **Don't** set small text in Crimson (#d23047) on navy; use Crimson Light (#ff7385). On a green theme, don't set Brass (#d9c287) as text on Field Paper; use Tarnished Brass (#716f50) at 24px or larger.
- **Don't** raise the background contour lines above 0.22 opacity or let them run under the opening statement at full strength.
- **Don't** fill the opening screen with claims: it carries the name, one credential line, one statement, one linked finding, contact links, the résumé and availability, and nothing more.
- **Don't** ship the theme switcher; it exists only to compare themes in the mockups.
- **Don't** put grid paper behind the navy sections, or navy behind the ledger.
