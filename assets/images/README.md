Your images go here.

In use:

  keyimage.jpg   key image, 4000 × 1848
  diagram.jpg    system diagram, 1920 × 1080

Still wanted, for the four gallery slots:

  still-01.jpg   stills, 4:5
  still-02.jpg   stills, 1:1
  still-03.jpg   stills, 3:4
  still-04.jpg   stills, 16:10 (roughly 2400 × 1500)

JPG or WebP, around 1600–2000 px on the long side. Keep each file under
about 500 KB so the page stays quick on a phone.

The key image sits in a wide landscape frame (3:2). On a desktop it starts before
the title's column ends, so its left edge runs under the right end of the title and
fades into the page there, and it stops short of the right edge of the screen. About
70% of its width is visible, so set --hero-focus on .frame--hero in style.css to
choose which part stays in view — e.g. 30% 50% keeps more of the left, 50% 20% keeps
more of the top. --hero-air on the same rule is the space between the frame and the
right edge: raise it to pull the image further left and make it narrower, lower it to
push it back out. On a phone and a tablet the frame is the same 3:2 shape at full
width, with the caption underneath.

To swap any other image in: drop the file here with the name above, open
index.html, find the frame with that name, delete the
<div class="frame__empty"> block and uncomment the <img> line underneath
it. The dashed placeholder panel then disappears and your image fades in.
