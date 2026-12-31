---
# ──────────────────────────────────────────────────────────────
# PROJECT FILE — one file per project. Images live in:
#   assets/projects/faith-in-faces/
# ──────────────────────────────────────────────────────────────
title: Faith in Faces
description: "Art direction and visual identity for nu metal band Faith in Faces: cover artwork, CD sleeve and T-shirt graphics, by Julie Laiymani."   # for search engines, not shown on the page (31/12)
order: 1                      # position on the Home and in the index
clientLabel: Client           # "Client" or "Project"
client: Faith in Faces
# Links row under Roles (30/12): the platform's name, opens in a new tab
links:
  - label: Spotify
    url: "https://open.spotify.com/album/4Ch1CrdJQQ7LKjhXXugO83"
# Before (30/12, 17h25), under the description:
# listen:
#   label: "Listen on Spotify"   # before: with " ↗" (30/12, 17h11)
#   url: "https://open.spotify.com/album/4Ch1CrdJQQ7LKjhXXugO83"
roles:   # 23/12 14h. Before: Visual Art Direction   # Before: Art Direction, Cover Design, Logo Design, Merchandise Design, Live Photography
  - Art Direction
  - Visual Identity
  - Cover Design
  - Merchandise Design
  - Live Photography

# Credits, one per line under the description (project.njk, .project__credits)
# credits: (23/12 15h: no credit, Julie's own contributions are in Roles; the block is hidden)
#   - "Concert photography — Julie Laiymani"   # the concert photos only

# Still image: first frame of the video (web/…jpg). It shows while the video
# loads, if it cannot play, and when motion is reduced (fallback: true below).
# Before: faith-in-faces-cover.jpg (file removed from the folder)
# 30/12, 21h15: the covers video (faith-in-faces-video-covers.mp4) is off the
# page; the logo animation (photo6) is now the cover, at its 16:9 proportions.
# Before: file web/faith-in-faces-video-covers.jpg, position 50% 50%, ratio 1 / 1
cover:
  file: web/faith-in-faces-video-photo6.jpg
  position: 50% 50%           # framing when the image is cropped (x y)

# Optional animated cover (web-ready file in the "web" folder).
# Shown on the Home card and at the top of the project page.
coverVideo:
  file: web/faith-in-faces-video-photo6.mp4   # before (30/12, 21h15): web/faith-in-faces-video-covers.mp4
  fit: cover                  # cover = fills the frame (cropped), contain = whole video on black
  fallback: true              # still image instead of the video if it fails or motion is reduced
  preview: false              # 30/12: the Index shows photo1 instead (preview below). Before: true (the video was the Index preview)


# Index cover (30/12, 21h): the video faith-in-faces-video-covers.mp4, at its
# own proportions (1080 × 1350), desktop and phones. Web copy in web/ (H.264,
# CRF 25, no sound, 11.7 → 3.2 MB); still = its first frame, shown while it
# loads, if it can't play and when motion is reduced. The project page is unchanged.
# 30/12, 21h05: square, as the old cover: the copy already cropped to the
# sleeves (web/faith-in-faces-video-covers.mp4, 912 × 912, the one of the
# project page), no margins or background around them, whole, same framing
# on desktop and phones. Before: web/faith-in-faces-video-index.mp4 (4:5, kept)
# 30/12, 21h10: the logo animation faith-in-faces-photo6.mp4 instead, in a
# square: the 16:9 video whole (the logo is too wide to crop), on its own black
# above and below (web copy, 1080 × 1080, no sound); still = its first frame.
# Before (21h05): web/faith-in-faces-video-covers.mp4 / .jpg (the sleeves, square)
indexVideo:
  file: web/faith-in-faces-video-photo6-square.mp4
  still: web/faith-in-faces-video-photo6-square.jpg

# Before (30/12): photo1 (the "Sound of the Herd" cover) as the Index preview:
# preview:
#   file: optimized/faith-in-faces-photo1.jpg   # web copy of faith-in-faces-photo1.jpg
#   position: 50% 50%

# Page transition when opening the project (see README)
# openTransition: true   (cover mask: off, every project now rises from the bottom)

# Gallery: the photos in their numbered order, after the cover video.
# Web-ready copies in optimized/ (originals kept untouched in the folder:
# 2400 px max on the long side, JPEG 95). The site then makes WebP + JPEG sizes.
# Each image keeps its own proportions in the strip (the layout is not used there).
# Before (photo1 to photo9, pair/inset rows):
# # layout: full (12 columns) | pair (2 images side by side) | inset (centered, narrower)
# gallery:
#   - layout: full
#     images: [faith-in-faces-photo1.png]
#   - layout: pair
#     images: [faith-in-faces-photo2.png, faith-in-faces-photo3.png]
#   - layout: full
#     images: [faith-in-faces-photo4.png]
#   - layout: inset
#     images: [faith-in-faces-photo5.png]
#   - layout: full
#     images: [faith-in-faces-photo6.png]
#   - layout: pair
#     images: [faith-in-faces-photo7.png, faith-in-faces-photo8.png]
#   - layout: full
#     images: [faith-in-faces-photo9.png]
# photo1 (The Sound of the Herd) moved after photo3: the cover video ends on
# that same artwork, the two were side by side. Before: photo1, photo2, photo3.
# Before (23/12 15h15):
# gallery:
#   - layout: full
#     images: [optimized/faith-in-faces-photo1.jpg]   # 23/12: numbered order 1, 2, 3. Before: 2, 3, 1
#   - layout: full
#     images: [optimized/faith-in-faces-photo2.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo3.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo4.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo5.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo6.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo7.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo8.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo9.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo10.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo11.jpg]
#   - layout: full
#     images: [optimized/faith-in-faces-photo12.jpg]
# Before (23/12 15h50): photo1-8, photo10-13
gallery:   # 30/12, 21h10: the photo6 video first (moved from 6th place). 23/12 15h50: new CD recto (photo4) and verso (photo5) with a textured background, vinyl = photo6; the old 'CD alone' and 'CD open' are out (source files handled by Julie). Then logos, sticker, T-shirts, concert.
  # 30/12, 21h15: the photo6 video is now the cover (above), so out of the gallery (no duplicate):
  # - layout: full                  # 30/12, 21h10: first (before: between photo5 and photo7). 21h05: photo6 is now a video (faith-in-faces-photo6.mp4, 1920 × 1080; web copy, no sound, poster = its first frame). Before: [optimized/faith-in-faces-photo6.jpg]
  #   images: [web/faith-in-faces-video-photo6.mp4]
  - layout: full
    images: [optimized/faith-in-faces-photo1.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo2.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo3.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo4.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo5.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo7.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo8.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo9.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo10.jpg]
  - layout: full
    images: [optimized/faith-in-faces-photo11.jpg]
---
{# Before (23/12): Art direction and visual identity for metal band Faith in Faces, spanning the cover artwork for *Drowning Into You*, *Guiding Light* and *The Sound of the Herd*, as well as the band’s logo and T-shirt designs. #}
{# Before (23/12, 14h10): Art direction and visual identity for metal band Faith in Faces, spanning cover artwork and T-shirt designs. / Released in sequence, the three covers tell a story inspired by the album’s theme of crowd dynamics. A yellow halftone partially reveals the crowd before the final cover reveals the train approaching them. #}
{# Before (23/12, 16h40): Art direction and visual identity for metal band Faith in Faces, spanning cover artwork and T-shirt designs. / Released in sequence, the covers for the singles Drowning Into You and Guiding Light, followed by the EP The Sound of the Herd, tell a story inspired by the EP’s theme of crowd dynamics. A yellow halftone partially reveals the crowd before the final cover brings the train and the crowd into focus. / The CD sleeve extends the narrative. The front shows the train and the crowd, while the back returns to the empty tracks, overlaid with the same yellow halftone and the EP’s track listing and credits. #}
Art direction and visual identity for nu metal band Faith in Faces, including cover artwork and T-shirt graphics.

Released in sequence, the covers for the singles Drowning Into You and Guiding Light, followed by the EP The Sound of the Herd, tell a story inspired by the EP’s theme of crowd dynamics. A yellow halftone partially reveals the crowd before the final cover brings the train and the crowd into focus.

The CD sleeve extends the narrative. The front shows the train and the crowd, while the back features the empty tracks as a backdrop.

The background imagery was developed from stock photography using AI-assisted editing in Adobe Photoshop, followed by extensive manual compositing and retouching.
