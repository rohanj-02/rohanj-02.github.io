# Round 16: portrait blob

Rohan supplied two blob shapes. Shape 2 (his SVG path, 4:5) is on the site. Shape 1 (traced from
his first reference image, 9:10) is the backup:

- path: `BLOB_PATH_SHAPE1` in `src/components/Home/art.ts`
- photo crop: `portrait-shape1.jpg` (900x1000)
- comparison: `shapes-1-and-2.png`

To switch to shape 1: use `BLOB_PATH_SHAPE1` as the clip path, copy `portrait-shape1.jpg` into
`public/images/` under a new name, set `.fl .portrait img` to `aspect-ratio: 9/10`, and give the
hero `Image` width 900 and height 1000.
