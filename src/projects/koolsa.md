---
title: Koolsa
description: "A custom wordmark for drum and bass artist Koolsa, with angular letterforms inspired by the genre’s rhythms, by Julie Laiymani."   # for search engines, not shown on the page (31/12)
order: 3
clientLabel: Client
client: Koolsa
# Links row under Roles (30/12): the platform's name, opens in a new tab
links:
  - label: SoundCloud
    url: "https://soundcloud.com/tom-deguines"
roles:
  - Logo Design
  - Typography

# Credits, one per line under the description (project.njk, .project__credits)
credits:
  # - "Logotype & Typography — Julie Laiymani"   (23/12 15h: removed, her roles are in Roles)
  - "Illustration: Haciendae"   # before: "Illustration — Haciendae"

# 30/12, 21h: the logo animation (animation-logo-koolsa.mp4, 1920 × 1080) is
# the cover: first in the project's strip (before photo1–4) and in the Index,
# desktop and phones. Web copy in web/ (H.264 CRF 23, no sound, 3.4 → 1.7 MB);
# still = its last frame (the whole logo): shown while it loads, if it can't
# play and when motion is reduced. Before (file no longer in the folder):
# cover:
#   file: koolsa-cover.png
#   position: 50% 50%
cover:
  file: web/koolsa-video-logo.jpg
  position: 50% 50%
coverVideo:
  file: web/koolsa-video-logo.mp4
  fit: cover
  fallback: true              # the still instead of the video if it fails or motion is reduced
# Index cover, square (30/12): the whole animation in a 1080 x 1080 copy, its
# paper texture extended above and below (the logo is too wide to crop).
# Before: file web/koolsa-video-logo.mp4, still web/koolsa-video-logo.jpg
indexVideo:
  file: web/koolsa-video-logo-square.mp4
  still: web/koolsa-video-logo-square.jpg

# Test: this project opens with the "page rises from the bottom" transition
pageTransition: slide

# The same cover (koolsa-cover.png, 4:5) everywhere: Index preview, project page,
# desktop and mobile. Before: a vertical copy for the Index (file removed):
# preview:
#   file: koolsa-cover-vertical.jpg


# Gallery: the 6 photos in their numbered order, after the cover.
# The PNGs are light enough (1080 px, ≤ 1.4 MB): used as they are, the site makes
# WebP + JPEG sizes. photo6 (2147 × 2683, 6 MB): web copy in optimized/ (2400 px
# max, JPEG 95), original kept. Before: photo1 to photo4.
gallery:
  - layout: full
    images: [koolsa-photo1.png]
  - layout: full
    images: [koolsa-photo2.png]
  - layout: full                  # 30/12: back (new set photo1–4). Between (22/12): removed from the page
    images: [koolsa-photo3.png]
  - layout: full
    images: [koolsa-photo4.png]
  - layout: full                  # 31/12, 19h40: new version of the sticker ("koolsa-photo4.png" in the Drive folder, numbered one lower there). 30/12, 21h15: photo5 back
    images: [koolsa-photo5.png]
  # 30/12: photo6 removed (no longer in the folder):
  # - layout: full
  #   images: [optimized/koolsa-photo6.jpg]
---
{# Before (23/12, 16h40): A custom wordmark for Koolsa, drawing on the visual language of drum and bass. #}
{# Before (23/12, 20h51): A custom wordmark for drum and bass artist Koolsa, built from angular, interlocking letterforms. #}
{# Before (23/12, 20h54): A custom wordmark for drum and bass artist Koolsa. Inspired by the genre’s rhythms, the angular letterforms align and connect with the lines at the base of Haciendae’s illustration to form a single, unified graphic composition. #}
A custom wordmark for drum and bass artist Koolsa, with angular letterforms inspired by the genre’s rhythms.

The lower lines of Haciendae’s illustration were aligned with the lettering, so that drawing and type read as a single piece.
