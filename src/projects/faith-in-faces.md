---
# ──────────────────────────────────────────────────────────────
# PROJECT FILE — one file per project. Images live in:
#   assets/projects/faith-in-faces/
# ──────────────────────────────────────────────────────────────
title: Faith in Faces
order: 1                      # position on the Home and in the index
clientLabel: Client           # "Client" or "Project"
client: Faith in Faces
roles:
  - Art Direction
  - Cover Design
  - Logo Design
  - Merchandise Design

cover:
  file: faith-in-faces-cover.jpg
  position: 50% 50%           # framing when the image is cropped (x y)
  ratio: 1 / 1                # optional: frame shape on the Home and project page (here square, like the video)

# Optional animated cover (web-ready file in the "web" folder).
# Shown on the Home card and at the top of the project page.
coverVideo:
  file: web/faith-in-faces-video-covers.mp4
  fit: cover                  # cover = fills the frame (cropped), contain = whole video on black


# Page transition when opening the project (see README)
# openTransition: true   (cover mask: off, every project now rises from the bottom)

# Gallery, in the order of your Figma template.
# layout: full (12 columns) | pair (2 images side by side) | inset (centered, narrower)
gallery:
  - layout: full
    images: [faith-in-faces-photo1.png]
  - layout: pair
    images: [faith-in-faces-photo2.png, faith-in-faces-photo3.png]
  - layout: full
    images: [faith-in-faces-photo4.png]
  - layout: inset
    images: [faith-in-faces-photo5.png]
  - layout: full
    images: [faith-in-faces-photo6.png]
  - layout: pair
    images: [faith-in-faces-photo7.png, faith-in-faces-photo8.png]
  - layout: full
    images: [faith-in-faces-photo9.png]
---
Art direction and visual identity for metal band Faith in Faces, spanning the cover artwork for *Drowning Into You*, *Guiding Light* and *The Sound of the Herd*, as well as the band’s logo and T-shirt designs.
