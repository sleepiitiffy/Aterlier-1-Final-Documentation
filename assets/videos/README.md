Your video goes here.

In use:

  demo.mp4   3388 × 1272 (about 2.66:1), 34 seconds, 49 MB

It is already wired into the film section of index.html: the glass frame
shows its own poster and play button, and pressing play swaps in the film
with the browser's own controls. To change the film, replace demo.mp4 or
edit the src on the <video class="video__file"> line in index.html.

Two things to watch if you swap it:

  - The frame takes the film's shape from aspect-ratio on .video in
    style.css (3388 / 1272). Set it to your film's width / height so
    nothing is cropped or letterboxed.
  - 49 MB is heavy: the file is only fetched when someone presses play,
    but it still costs a lot of mobile data. A 34 second web cut at
    1080p is usually 8–15 MB; HandBrake or `ffmpeg -crf 24` gets it there.
    Keep the file under about 25 MB. GitHub refuses anything over 100 MB.

Prefer YouTube or Vimeo? Clear the src above (or delete the <video>), put
the embed URL in data-embed on the same frame in index.html, and the play
button loads that player instead.
