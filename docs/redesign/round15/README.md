# Round 15: C1 in Rohan's own identity

Rohan rejected round 14 (W1, W1a, W1b) as generic startup pages. He said C1's layout was better and only needed colour grading. He also pointed at the old site on master as the version that had taste and felt like his.

What the master site has that's his: midnight navy #1a2331 with a crimson accent #d23047 on off-white #fcfbfb, Poppins, "Hello, I am Rohan Jain!" with the name in crimson, the RJ monogram, and the round photo with a bright blue crescent behind it.

## master.html (the main one)

C1's layout, unchanged: top bar, hero, the work ledger with diagrams, experience, the contact band and the contour lines. It's dressed in the master identity:
- navy hero and bands, crimson button and name, off-white paper with a faint grid
- RJ monogram in the top bar
- "Hello, I am Rohan Jain!" (his own wording from master) above C1's headline
- the photo in C3's blob cutout on the right (Rohan dropped the blue crescent)
- a crimson rule down the "What it showed" column

Two versions, switched with the dots in the corner or `?theme=`:
- `master`: exactly the master colours, flat
- `graded`: the same colours with a soft glow, light film grain and warmer paper

All pass the contrast checks (white on crimson 4.9:1, crimson text on navy uses a lighter #ff7385).

## grades.html

C1 in seven colour grades (racing green, teal and amber, faded film, moss and bone, night forest, golden hour, ink and oxide). Built before Rohan pointed at master. `shots/grades-sheet.jpg` shows all seven.

`master.py` and `grades.py` regenerate the pages from `round12/c1.html`.

Rohan likes these colours. The hero still reads too close to a course landing page; he'll rework it himself later.

## master-bf.html

The same page with the branch's own fonts instead of Poppins: Besley (400) for the greeting, section headings, findings, numbers and the email address; Libre Franklin for everything else. This matches DESIGN.md's type rules.
