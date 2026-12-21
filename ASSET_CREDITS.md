# Asset Credits & Licenses

This automatically playing cinematic love story is customized specifically for the couple's journey from **ಸರ್ಕಾರಿ ಹಿರಿಯ ಪ್ರಾಥಮಿಕ ಶಾಲೆ ಶಿವನೇನಹಳ್ಳಿ** to forever.

## Original Watercolor & Gouache Storybook Illustrations (`assets/illustrations/`)
All 14 raster illustrations are original custom artwork bundled locally inside the project (no hotlinked stock photos or unrelated couples used):

1. `01-primary-school.jpg` — Karnataka govt primary school morning scene (Shivanenahally)
2. `02-childhood-fights.jpg` — Childhood classroom bench fights in blue Karnataka govt uniforms
3. `03-childhood-care.jpg` — Boy gently sheltering and caring for her beneath a mango tree
4. `04-highschool-bicycles.jpg` — Two bicycles along lush green Karnataka village road (Javagal)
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

## Original Handcrafted Animated SVG Scenes (`js/scenes.js`)
Created locally as original layered SVG art with gentle motion (no broken links or placeholder stock photos):

- `proposalSunset` — Sunset terrace kneeling proposal with fairy lights, wildflowers, lanterns, and Western Ghats horizon
- `proposalEmbrace` — Sunset warm embrace beneath glowing fairy lights
- `songTwilight` — Quiet twilight garden terrace with crescent moon, hanging brass lanterns, fairy lights, and floating jasmine petals
- `birthdayKiss` — Candlelit garden birthday table with gentle forehead kiss beneath balloons and fairy lights

### Optional Future Artwork Upgrades
If you later generate raster watercolor replacements (once image quota resets), place them in:
- `d:\Website\birthday\assets\illustrations\13-proposal-sunset.jpg`
- `d:\Website\birthday\assets\illustrations\13b-proposal-embrace.jpg`
- `d:\Website\birthday\assets\illustrations\14b-birthday-kiss.jpg`
and switch those entries in `js/scenes.js` from `type: 'svg'` to `type: 'image'`.

## Audio
- **Her Real Singing Recording:** `WhatsApp Audio 2026-12-21 at 12.20.03 PM.ogg` (bundled in the project root — plays automatically inside the song scene; never replaced or fabricated). Includes a graceful upload fallback if the file is ever missing or opened without a local server.
- **Ambient Score & Soft Bell Cue:** Synthesized locally via the browser Web Audio API (`js/audio.js`). Starts only after pressing **“ನಮ್ಮ ಕಥೆ ನೋಡೋಣ ❤️”**.

## Icons
- **Library:** [Lucide](https://lucide.dev/) embedded cleanly in `js/icons.js` (`stroke-width="1.75"`, rounded joins/caps).
- **License:** ISC License (Copyright © Lucide Contributors).

## Typography
- **Google Fonts (SIL Open Font License 1.1):**
  - `Cormorant Garamond` — Elegant serif display titles
  - `Inter` — Clean subtle UI controls & captions
  - `Noto Sans Kannada` — Accurate, crisp Kannada rendering
- Local system fallbacks (`Georgia`, `'Nirmala UI'`, `'Tunga'`, `sans-serif`) ensure readability even offline.
