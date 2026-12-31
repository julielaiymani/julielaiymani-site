---
title: Coralium
description: "Coralium, a fictional exhibition raising awareness of coral ecosystems: exhibition concept, visitor journey and visual identity across print and digital."   # for search engines, not shown on the page (31/12)
order: 5
clientLabel: Project
client: Master’s Graduation Project
roles:   # 23/12 14h (no Motion Design: not hers). Before: Creative Direction, Graphic Design, Exhibition Design, Motion Design, Creative Strategy
  - Art Direction
  - Creative Strategy
  - Visual Identity
  - Exhibition Design

# Credits, one per line under the description (project.njk, .project__credits)
credits:
  - "In collaboration with Salomé Thorel, Louisa Hidalgo Barquero and Valentin Horn-Vogenstahl"   # 23/12 14h. Before: "Graduation project in collaboration with …"
  - "Coral imagery: Coral Morphologic"   # before: "Coral imagery — Coral Morphologic"
  # Before (23/12): "In collaboration with Salomé Thorel, Louisa Hidalgo Barquero and Valentin Horn-Vogenstahl"
  # Before: "Fictional project produced in collaboration with …"

# 31/12, 20h20: the teaser (coralium-photo1-video-teaser.mp4), the video of the Index
# cover, opens the project page; the still (first frame) shows while it loads, if it
# can't play and when motion is reduced. The cover image comes second (gallery).
# Before: the image coralium-cover.png (web copy) first, the teaser second:
# cover:
#   file: optimized/coralium-cover.jpg
#   position: 50% 50%
cover:
  file: web/coralium-video-teaser.jpg
  position: 50% 50%
coverVideo:
  file: web/coralium-video-teaser.mp4
  fit: cover
  fallback: true

# Index cover (30/12, 21h): the teaser coralium-photo1-video-teaser.mp4, 16:9,
# desktop and phones. Web copy in web/ (1280 px wide, H.264 CRF 24, no sound,
# 25.8 → 3.7 MB); still = its first frame. The project page keeps its cover.
indexVideo:
  file: web/coralium-video-index.mp4
  still: web/coralium-video-index.jpg

# Videos in the gallery: their image (web/….jpg) shows while they load, and
# stays in place of the video when motion is reduced (main.js).
videoFallback: poster

# Gallery, in the numbered order of the folder, renamed by Julie (31/12, 20h40):
# photo1 to photo7, after the teaser (cover, above). Only the names and the order
# changed, so the web copies are the same: videos in web/ (H.264, no sound, .jpg
# poster = first frame), heavy images in optimized/ (2400 px max, JPEG 95; renamed
# like their originals). Originals kept untouched.
gallery:
  - layout: full
    images: [optimized/coralium-photo1.jpg]       # coralium-photo1.png (before: coralium-cover.png)
  - layout: full
    images: [web/coralium-video-poster-2.mp4]     # coralium-photo2.mov (before: "coralium-photo4-video-posters 2.mov")
  - layout: full
    images: [optimized/coralium-photo3.jpg]       # coralium-photo3.png (before: coralium-photo2.png)
  - layout: full
    images: [web/coralium-video-poster-1.mp4]     # coralium-photo4.mov (before: "coralium-photo3-video-posters 2.mov")
  - layout: full
    images: [coralium-photo5.png]
  - layout: full
    images: [coralium-photo6.png]
  - layout: full
    images: [optimized/coralium-photo7.jpg]

# Before (31/12, 20h20), with the old names: coralium-cover, photo2,
# web/coralium-video-poster-1.mp4, web/coralium-video-poster-2.mp4, photo5, photo6, photo7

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
{# Before (23/12): Coralium is an exhibition about corals, designed to raise awareness of coral ecosystems among people who live far from the ocean. Developed as a collaborative graduation project, it brings together graphic design and motion to create a cohesive digital experience. #}
{# Before (23/12, 13h45): Coralium is a fictional exhibition exploring coral ecosystems, designed to raise awareness among audiences living far from the ocean. Developed as a collaborative graduation project, it encompasses the entire exhibition concept, from venue and artist selection to the visitor journey. / The visual identity extends across digital, print and spatial design, including a website, a mobile app, an immersive educational film, an exhibition guide, maps, badges, tickets, business cards and signage. Augmented reality posters bring the corals to life when scanned with a smartphone, revealing animated visuals and exhibition information. #}
Coralium is a fictional exhibition designed to raise awareness of coral ecosystems among audiences living far from the ocean. The project encompasses the exhibition concept, venue and artist selection, visitor journey and visual identity across print and digital media.

Augmented reality posters bring corals to life when scanned with a smartphone, revealing exhibition information.
