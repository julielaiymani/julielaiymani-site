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

# Gallery, in this order after the cover: teaser, photo2, posters video, then
# the next files in their numbered order (photo4, photo5, photo8).
# Web copies: videos in web/ (no sound), heavy images in optimized/
# (2400 px max, JPEG 95). Originals kept untouched in the folder.
gallery:
  - layout: full
    images: [web/coralium-video-teaser.mp4]
  - layout: full
    images: [optimized/coralium-photo2.jpg]
  - layout: full
    images: [web/coralium-video-posters.mp4]
  - layout: full
    images: [coralium-photo4.png]
  - layout: full
    images: [coralium-photo5.png]
  - layout: full
    images: [optimized/coralium-photo8.jpg]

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
