# From School Benchmates to Forever Soulmates — Cinematic Film

An automatically playing, full-screen romantic short film celebrating a journey from **ಸರ್ಕಾರಿ ಹಿರಿಯ ಪ್ರಾಥಮಿಕ ಶಾಲೆ ಶಿವನೇನಹಳ್ಳಿ** and **ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆ, ಜಾವಗಲ್** through college, PUC, degree, adulthood, her sunset proposal, her real singing recording, the birthday cake celebration, and a midnight birthday letter.

## How to Run Locally

Because the film uses ES modules and loads her local `.ogg` song recording via `fetch()`, open it through a lightweight local static server:

```powershell
cd d:\Website\birthday
python -m http.server 8000
# or: npx serve .
# or: VS Code "Live Server" extension
```

Then open `http://localhost:8000` in Chrome or Edge (desktop or Android).

## How the Experience Works

1. Opens with a full-screen title frame and a single button: **“ನಮ್ಮ ಕಥೆ ನೋಡೋಣ ❤️”**.
2. Pressing the button starts the **20-scene automatic film** with slow camera motion, atmospheric particles, smooth dissolves, synchronized Kannada & English subtitles, and soft Web Audio music-box chimes (plus a gentle opening school bell cue).
3. Subtle playback controls auto-fade when idle and reappear on tap, hover, or pause:
   - **Pause / Play** (`Space`) — freezes the scene clock, camera motion, particles, dialogue beats, clock ticks, and audio together.
   - **Previous / Next** (`←` / `→`) — discreetly step back or forward if desired.
   - **Progress Bar** — click anywhere to jump to a scene.
   - **Mute / Volume** (`M`) and **Replay** (`R`).
   - **Low-Motion Mode** — respects `prefers-reduced-motion` automatically and includes a manual toggle.
4. **Her Song Scene:** Automatically plays `WhatsApp Audio 2026-12-21 at 12.20.03 PM.ogg` with a live frequency visualizer and waits until the song finishes (with an option to continue early). If the file isn't accessible (e.g., opened via `file://`), a graceful file-picker fallback appears.
5. **Final Birthday Letter:** Never auto-advances. Includes the complete original letter, the hidden heart surprise, fireworks, and replay.
