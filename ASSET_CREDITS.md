# Asset Credits & Licenses

This project is a custom, original romantic storytelling birthday website built specifically for the couple's journey from **ಸರ್ಕಾರಿ ಹಿರಿಯ ಪ್ರಾಥಮಿಕ ಶಾಲೆ ಶಿವನೇನಹಳ್ಳಿ** to adulthood.

## Original Cinematic Illustrations
- **14 watercolor & gouache storybook illustrations** generated specifically for this story (no unrelated stock photos used):
  1. `01-primary-school.jpg` — Karnataka govt primary school morning scene
  2. `02-childhood-fights.jpg` — Childhood classroom bench fights in blue Karnataka govt uniforms
  3. `03-childhood-care.jpg` — Boy gently sheltering and caring for her beneath a mango tree
  4. `04-highschool-bicycles.jpg` — Two bicycles along lush green Karnataka village road
  5. `05-highschool-absence.jpg` — Quiet monsoon classroom looking at his empty desk
  6. `06-highschool-return.jpg` — Joyful reunion dance at the school gate
  7. `07-college-beside-school.jpg` — Neighboring high school and college campus
  8. `08-puc-late-night-calls.jpg` — Split-screen late-night PUC phone conversations
  9. `09-degree-bus-shoulder.jpg` — Classic blue-teal Karnataka bus window, head resting on her shoulder
  10. `10-degree-first-bite.jpg` — First-bite feeding moment with folded tissue nearby
  11. `11-degree-nose-pin.jpg` — Small jewellery shop nose pin (muguthi) gift
  12. `12-adulthood-together.jpg` — Grown-up couple walking together under dusk lights
  13. `14-birthday-cake.jpg` — Candlelit birthday cake celebration & first bite
  14. `15-midnight-finale.jpg` — Midnight starry sky, lanterns & distant fireworks
- **1 handcrafted layered SVG storybook scene** (`js/scenes.js`):
  - Sunset kneeling proposal scene with draped fairy lights, coral-gold sunset sky, lanterns, and her kneeling on one knee proposing to him. (Created as original SVG art when image-generation quota temporarily hit HTTP 429.)
- Run `.\copy-illustrations.ps1` once in PowerShell to copy the 14 generated `.jpg` files into `assets/illustrations/` for portable hosting and sharing.

## Icons
- **Library:** [Lucide](https://lucide.dev/) (embedded cleanly in `js/icons.js` with consistent `stroke-width="1.75"`, rounded caps and joins).
- **License:** ISC License (Copyright © Lucide Contributors).

## Typography
- **Google Fonts:**
  - `Cormorant Garamond` — Elegant serif display headings (SIL Open Font License 1.1)
  - `Inter` — Clean readable body typography (SIL Open Font License 1.1)
  - `Noto Sans Kannada` — Accurate, crisp Kannada rendering (SIL Open Font License 1.1)
- Graceful system fallbacks (`Georgia`, `'Nirmala UI'`, `'Tunga'`, `sans-serif`) are included so Kannada text renders cleanly even offline.

## Audio
- **Personal Song Section (`#chapter-8`):** No fabricated or substitute singing recording is included. The dedicated vinyl player includes a real local file upload control so her actual voice/song recording (MP3, WAV, M4A, OGG) plays directly inside the story with live Web Audio frequency visualization.
- **Ambient Soft Chimes (Optional):** A gentle, optional Web Audio music-box ambience toggle is available in the top bar (muted by default so nothing autoplays before interaction).

## Personal Photos (Optional)
- `assets/photos/` is reserved for any real couple photos the creator may optionally place later.
- No unrelated stock photos of different couples are displayed anywhere.
