# Round 13: colour combinations

Mockups only. Same approved C3 layout, with only the colour roles swapped. Nothing in the site code changed.

Open `palettes.html` and use the colour dots in the bottom-right corner, or add `?theme=<name>` to the URL. `palettes.py` regenerates the page and runs the contrast checks; `sheets.py` builds the comparison images from raw screenshots, which aren't committed.

Each sheet row shows the desktop first screen, the phone first screen, a work row (EROS, with the accent numbers) and the contact band.

- `shots/palettes-1.jpg`: A to C
- `shots/palettes-2.jpg`: D to F
- `shots/palettes-3.jpg`: G to I

| | Name | Hero | Accent | Paper | Contrast |
|---|---|---|---|---|---|
| A | Racing green & brass (current) (`racing`) | `#04392d` | `#d9c287` | `#eef3ee` | passes |
| B | Racing green & copper (`copper`) | `#04392d` | `#e0946a` | `#eef4f0` | passes |
| C | Racing green & signal red (`livery`) | `#04392d` | `#f08a78` | `#eef4f0` | passes |
| D | Petrol blue & tangerine (`petrol`) | `#003d49` | `#f4a95e` | `#edf4f5` | passes |
| E | Prussian blue & ice (`prussian`) | `#112b50` | `#b9d9f3` | `#eff3f7` | passes |
| F | Oxblood & blush (`oxblood`) | `#53131b` | `#f3c6bc` | `#f7f1f0` | passes |
| G | Aubergine & sage (`aubergine`) | `#3a1c38` | `#bfd8b3` | `#f0f3ef` | passes |
| H | Graphite & lime (`graphite`) | `#1e231f` | `#c9e35e` | `#f2f3ef` | passes |
| I | Daylight: pale hero, racing-green ink (`daylight`) | `#e3e9df` | `#04392d` | `#f6f8f4` | passes |

Contrast checks per palette: hero text 7:1, muted hero text and accent labels 4.5:1, button text 4.5:1, body text 7:1, muted body text 4.5:1, accent numbers 3:1 (large type). All nine pass.

Daylight (I) keeps a pale hero, but the body and footer stay racing green, because body headings and results are set in the hero colour.
