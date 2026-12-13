Video files go here, if you would rather host the film yourself than embed
it from YouTube or Vimeo.

Titled .mp4 (H.264) plays on iPhone, Android, Windows and Mac. A 30 second
clip at 1080p is usually 8–15 MB; keep it under about 25 MB, or host it on
YouTube and embed instead.

To use a file from here, replace the whole <div class="video glass"> block's
placeholder in index.html with:

  <div class="video">
    <video controls playsinline poster="assets/images/video-poster.jpg"
           style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">
      <source src="assets/videos/project-film.mp4" type="video/mp4">
    </video>
  </div>

Embedding is easier: put the YouTube or Vimeo embed URL in data-embed on the
existing frame and the play button swaps in the player. Nothing to add here.
