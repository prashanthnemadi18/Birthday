# From School Benchmates to Forever Soulmates

A romantic, cinematic, interactive birthday love-story website gifted from a girl to the most wonderful boy in her life — telling their full journey from **ಸರ್ಕಾರಿ ಹಿರಿಯ ಪ್ರಾಥಮಿಕ ಶಾಲೆ ಶಿವನೇನಹಳ್ಳಿ** to **ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆ, ಜಾವಗಲ್**, college, PUC, degree, adulthood, her sunset proposal, her song, their birthday cake cutting, and a heartfelt midnight birthday letter.

## Quick Start

1. **Bundle the illustrations for portable hosting/sharing (recommended once):**
   Open PowerShell in `d:\Birthday-project` and run:
   ```powershell
   .\copy-illustrations.ps1
   ```
   This copies all 14 generated watercolor storybook illustrations into `assets/illustrations/`.
   *(Note: Even before running this script, opening `index.html` locally on this machine automatically loads the generated illustrations with smooth fallback support.)*

2. **Open the website:**
   Because it uses ES modules (`<script type="module">`), serve the folder with any lightweight local static server (e.g. VS Code **Live Server**, or `npx serve .`, or `python -m http.server 8000`) and open it in Chrome/Edge on desktop or Android!

3. **Adding Her Real Song Recording (Chapter 8):**
   Scroll to **ಒಂದು ಚಿಕ್ಕ ಹಾಡು... ನಿನಗಾಗಿ ಮಾತ್ರ ❤️** and tap **Choose Her Song Recording** to select her real voice/song file (`.mp3`, `.wav`, `.m4a`, `.ogg`). It plays directly inside the cinematic vinyl player with live Web Audio frequency visualization. No fake vocals are ever substituted.

## Structure

- `index.html` — All 10 cinematic chapters, exact Kannada dialogues, school names, and birthday letter
- `css/styles.css` — Color journeys across chapters, Kannada-ready typography, animations, mobile-first layout
- `js/icons.js` — Consistent Lucide vector icon set (`stroke-width="1.75"`)
- `js/scenes.js` — Resilient illustration loader + handcrafted animated SVG Sunset Kneeling Proposal scene
- `js/effects.js` — Lightweight canvas particles (dust motes, leaves, petals, stars, confetti, fireworks)
- `js/audio.js` — Personal uploaded song player + live visualizer + optional soft ambient music-box chimes
- `js/app.js` — Scroll choreography, timeline drawer, degree memory deck, phone-call simulator, proposal reveal, cake sequence, hidden heart surprise, and replay
- `ASSET_CREDITS.md` — Source and license record for illustrations, icons, and fonts
- `copy-illustrations.ps1` — One-click helper to bundle the generated artwork into `assets/illustrations/`
