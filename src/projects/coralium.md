---
title: Coralium
order: 5
clientLabel: Project
client: Master’s Graduation Project
roles:
  - Art Direction
  - Graphic Design
  - Motion Design

# Credits, one per line under the description (project.njk, .project__credits)
credits:
  - "In collaboration with Salomé Thorel, Louisa Hidalgo Barquero and Valentin Horn-Vogenstahl"
  # Before: "Fictional project produced in collaboration with …"

# Cover: the new image (coralium-cover.png, web copy in optimized/), the same
# everywhere: Index preview, project page, desktop and mobile.
cover:
  file: optimized/coralium-cover.jpg
  position: 50% 50%

# Videos in the gallery: their image (web/….jpg) shows while they load, and
# stays in place of the video when motion is reduced (main.js).
videoFallback: poster

# Gallery (23/12), in the numbered order of the folder: teaser (photo1),
# photo2, one video per poster (photo3, photo4), photo5, photo6, photo7.
# Web copies: videos in web/ (H.264, no sound, .jpg poster = first frame),
# heavy images in optimized/ (2400 px max, JPEG 95). Originals kept untouched.
gallery:
  - layout: full
    images: [web/coralium-video-teaser.mp4]       # coralium-photo1-video-teaser.mp4
  - layout: full
    images: [optimized/coralium-photo2.jpg]
  - layout: full
    images: [web/coralium-video-poster-1.mp4]     # "coralium-photo3-video-posters 2.mov"
  - layout: full
    images: [web/coralium-video-poster-2.mp4]     # "coralium-photo4-video-posters 2.mov"
  - layout: full
    images: [coralium-photo5.png]
  - layout: full
    images: [coralium-photo6.png]
  - layout: full
    images: [optimized/coralium-photo7.jpg]

# Before (23/12, 1h): teaser, photo2, web/coralium-video-posters.mp4 (both
# posters in one video), coralium-photo4.png, coralium-photo5.png,
# optimized/coralium-photo8.jpg

# Before (22/12): animated logo over the old cover, 4:5 preview, photo3 to photo8
# cover:
#   file: coralium-cover.jpg
#   position: 50% 55%
#
# coverVideo:
#   file: web/coralium-video-logo.mp4
#   fit: cover
#
# # Index preview in 4:5 like the other projects (centred crop of the cover, original kept)
# preview:
#   file: coralium-cover-vertical.jpg
#
#
# gallery:
#   - layout: full
#     images: [web/coralium-video-posters.mp4]   # video: muted, loops, can be paused
#   - layout: full
#     images: [coralium-photo3.png]
#   - layout: full
#     images: [coralium-photo4.png]
#   - layout: full
#     images: [coralium-photo5.png]
#   - layout: full
#     images: [coralium-photo6.png]
#   - layout: full
#     images: [coralium-photo7.png]
#   - layout: full
#     images: [coralium-photo8.png]
---
Coralium is an exhibition about corals, designed to raise awareness of coral ecosystems among people who live far from the ocean. Developed as a collaborative graduation project, it brings together graphic design and motion to create a cohesive digital experience.
