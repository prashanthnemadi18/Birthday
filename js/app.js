/**
 * Automatic Cinematic Short-Film Player Engine
 * "From School Benchmates to Forever Soulmates"
 */
import { hydrateIcons, icon } from './icons.js';
import { createSceneMediaNode, preloadSceneKeys } from './scenes.js';
import { ParticleEngine } from './effects.js';
import { AudioDirector } from './audio.js';
import { STORY_SCENES } from './story-data.js';

class CinematicFilmPlayer {
  constructor() {
    this.root = document.getElementById('cinema-app');
    this.titleCurtain = document.getElementById('title-curtain');
    this.titleBg = document.getElementById('title-bg');
    this.startBtn = document.getElementById('start-film-btn');

    this.stage = document.getElementById('scene-stage');
    this.layerA = document.getElementById('media-layer-a');
    this.layerB = document.getElementById('media-layer-b');
    this.moodOverlay = document.getElementById('mood-overlay');
    this.busSweep = document.getElementById('bus-light-sweep');
    this.overlayContainer = document.getElementById('scene-overlay');
    this.loadingPill = document.getElementById('loading-pill');
    this.canvas = document.getElementById('ambient-canvas');

    this.controlsBar = document.getElementById('cinema-controls');
    this.progressTrack = document.getElementById('film-progress-track');
    this.progressFill = document.getElementById('film-progress-fill');
    this.prevBtn = document.getElementById('ctrl-prev');
    this.playPauseBtn = document.getElementById('ctrl-play-pause');
    this.nextBtn = document.getElementById('ctrl-next');
    this.muteBtn = document.getElementById('ctrl-mute');
    this.volumeSlider = document.getElementById('ctrl-volume');
    this.motionBtn = document.getElementById('ctrl-motion');
    this.replayBtn = document.getElementById('ctrl-replay');
    this.sceneCounter = document.getElementById('ctrl-scene-counter');
    this.toastEl = document.getElementById('story-toast');

    this.started = false;
    this.paused = false;
    this.waitingForAsset = false;
    this.activeLayer = 'a';
    this.sceneIndex = -1;
    this.sceneElapsed = 0;
    this.currentMontageIdx = 0;
    this.triggeredBeats = new Set();
    this.triggeredCelebration = false;
    this.lastClockIdx = -1;
    this.lastCallIdx = -1;
    this.lastFrameTime = 0;
    this.rafId = null;
    this.idleTimer = null;
    this.toastTimer = null;
    this.transitionToken = 0;

    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;
    document.body.classList.toggle('low-motion', this.reducedMotion);

    this.particles = new ParticleEngine(this.canvas, { reducedMotion: this.reducedMotion });
    this.audio = new AudioDirector({
      onNotify: (msg) => this.showToast(msg),
      onSongStateChange: (state) => this.syncSongUI(state),
      onSongEnded: () => {
        if (this.currentScene()?.id === 'her-song' && !this.paused) {
          this.showToast('Moving to the birthday celebration...');
          this.goToScene(this.sceneIndex + 1);
        }
      }
    });

    this.songDom = null;
    this.cleanupHandlers = [];

    this.init();
  }

  init() {
    hydrateIcons();

    const openingMedia = createSceneMediaNode('primarySchool');
    openingMedia.classList.add('scene-kenburns', 'kb-zoom-in-soft');
    this.titleBg.appendChild(openingMedia);

    preloadSceneKeys(['primarySchool', 'childhoodFights', 'childhoodCare']);

    this.updateMotionButton();
    this.audio.updateMuteIcon(this.muteBtn);
    this.bindEvents();
  }

  bindEvents() {
    const on = (target, event, handler, opts) => {
      if (!target) return;
      target.addEventListener(event, handler, opts);
      this.cleanupHandlers.push(() => target.removeEventListener(event, handler, opts));
    };

    on(this.startBtn, 'click', () => this.startFilm());
    on(this.playPauseBtn, 'click', () => this.togglePause());
    on(this.prevBtn, 'click', () => this.prevScene());
    on(this.nextBtn, 'click', () => this.nextScene());
    on(this.replayBtn, 'click', () => this.replayFilm());

    on(this.muteBtn, 'click', () => {
      const next = !this.audio.masterMuted;
      this.audio.setMuted(next);
      this.audio.updateMuteIcon(this.muteBtn);
      this.volumeSlider.value = String(next ? 0 : this.audio.masterVolume);
      this.showToast(next ? 'Sound muted.' : 'Sound unmuted.');
      this.revealControlsTemporarily();
    });

    on(this.volumeSlider, 'input', () => {
      this.audio.setVolume(Number(this.volumeSlider.value));
      this.audio.updateMuteIcon(this.muteBtn);
      this.revealControlsTemporarily();
    });

    on(this.motionBtn, 'click', () => {
      this.reducedMotion = !this.reducedMotion;
      document.body.classList.toggle('low-motion', this.reducedMotion);
      this.particles.setReducedMotion(this.reducedMotion);
      this.updateMotionButton();
      this.showToast(
        this.reducedMotion
          ? 'Low-motion reading mode enabled.'
          : 'Full cinematic motion enabled.'
      );
      this.revealControlsTemporarily();
    });

    on(this.progressTrack, 'click', (e) => {
      if (!this.started) return;
      const rect = this.progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const targetIdx = Math.min(STORY_SCENES.length - 1, Math.floor(ratio * STORY_SCENES.length));
      this.goToScene(targetIdx);
      this.revealControlsTemporarily();
    });

    on(this.root, 'pointermove', () => {
      if (this.started) this.revealControlsTemporarily();
    }, { passive: true });
    on(this.root, 'pointerdown', (e) => {
      if (!this.started) return;
      if (e.target.closest('button, input, label, .letter-scroll-box, .song-ui-panel, .secret-heart-area')) {
        return;
      }
      this.revealControlsTemporarily();
    }, { passive: true });

    on(document, 'keydown', (e) => {
      if (!this.started) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.startFilm();
        }
        return;
      }
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.togglePause();
      } else if (e.key === 'ArrowRight') {
        this.nextScene();
      } else if (e.key === 'ArrowLeft') {
        this.prevScene();
      } else if (e.key.toLowerCase() === 'm') {
        this.muteBtn.click();
      } else if (e.key.toLowerCase() === 'r') {
        this.replayFilm();
      }
    });

    const onMotionPref = (e) => {
      this.reducedMotion = e.matches;
      document.body.classList.toggle('low-motion', this.reducedMotion);
      this.particles.setReducedMotion(this.reducedMotion);
      this.updateMotionButton();
    };
    this.reducedMotionQuery.addEventListener('change', onMotionPref);
    this.cleanupHandlers.push(() => this.reducedMotionQuery.removeEventListener('change', onMotionPref));

    on(window, 'beforeunload', () => this.destroy());
  }

  startFilm() {
    if (this.started) return;
    this.started = true;
    this.paused = false;
    this.audio.unlockFromUserGesture();

    this.titleCurtain.classList.add('dismissed');
    document.body.classList.add('film-active');
    this.controlsBar.classList.add('visible');
    this.revealControlsTemporarily(5000);

    this.goToScene(0);
    this.startLoop();
  }

  replayFilm() {
    this.paused = false;
    document.body.classList.remove('film-paused');
    this.particles.setPaused(false);
    this.audio.exitSongScene();
    this.audio.setFilmPaused(false);
    this.updatePlayPauseIcon();
    this.goToScene(0);
    this.revealControlsTemporarily(4000);
  }

  currentScene() {
    return STORY_SCENES[this.sceneIndex] || null;
  }

  togglePause() {
    if (!this.started) return;
    this.paused = !this.paused;
    document.body.classList.toggle('film-paused', this.paused);
    this.particles.setPaused(this.paused);
    this.audio.setFilmPaused(this.paused);
    this.updatePlayPauseIcon();
    if (this.paused) {
      this.controlsBar.classList.add('visible');
      clearTimeout(this.idleTimer);
    } else {
      this.lastFrameTime = performance.now();
      this.revealControlsTemporarily(3000);
    }
  }

  prevScene() {
    if (this.sceneIndex > 0) {
      this.goToScene(this.sceneIndex - 1);
      this.revealControlsTemporarily();
    }
  }

  nextScene() {
    if (this.sceneIndex < STORY_SCENES.length - 1) {
      this.goToScene(this.sceneIndex + 1);
      this.revealControlsTemporarily();
    }
  }

  async goToScene(index) {
    const safeIdx = Math.max(0, Math.min(STORY_SCENES.length - 1, index));
    const prevScene = this.currentScene();
    const scene = STORY_SCENES[safeIdx];
    const token = ++this.transitionToken;

    if (prevScene?.id === 'her-song' && scene.id !== 'her-song') {
      this.audio.exitSongScene();
    }

    const requiredKeys = [scene.asset];
    if (Array.isArray(scene.montage)) {
      scene.montage.forEach((m) => requiredKeys.push(m.asset));
    }

    this.waitingForAsset = true;
    const loaderTimer = window.setTimeout(() => {
      if (this.waitingForAsset && token === this.transitionToken) {
        this.loadingPill.classList.add('visible');
      }
    }, 320);

    await preloadSceneKeys(requiredKeys);
    clearTimeout(loaderTimer);
    if (token !== this.transitionToken) return;
    this.waitingForAsset = false;
    this.loadingPill.classList.remove('visible');

    this.sceneIndex = safeIdx;
    this.sceneElapsed = 0;
    this.currentMontageIdx = 0;
    this.triggeredBeats.clear();
    this.triggeredCelebration = false;
    this.lastClockIdx = -1;
    this.lastCallIdx = -1;
    this.songDom = null;
    this.lastFrameTime = performance.now();

    this.stage.className = `scene-stage ${scene.mood || ''}`;
    this.moodOverlay.className = `mood-overlay ${scene.mood || ''}`;
    this.busSweep.classList.toggle('active', Boolean(scene.busLightSweep));
    this.particles.setMode(scene.particles || 'motes');

    this.swapMediaLayer(scene.asset, scene.camera || 'kb-zoom-in-soft');
    this.renderSceneOverlay(scene);

    if (scene.bellCue && !this.paused) {
      window.setTimeout(() => {
        if (this.sceneIndex === safeIdx && !this.paused) {
          this.audio.playSchoolBellCue();
        }
      }, 450);
    }

    if (scene.id === 'her-song') {
      this.controlsBar.classList.add('visible');
      clearTimeout(this.idleTimer);
      this.audio.enterSongScene();
    } else if (scene.hold === 'letter') {
      this.controlsBar.classList.add('visible');
      clearTimeout(this.idleTimer);
    }

    this.sceneCounter.textContent = `${safeIdx + 1} / ${STORY_SCENES.length}`;
    this.prevBtn.disabled = safeIdx === 0;
    this.nextBtn.disabled = safeIdx === STORY_SCENES.length - 1;
    this.updateProgressBar();

    const upcoming = [];
    for (let i = 1; i <= 2; i++) {
      const next = STORY_SCENES[safeIdx + i];
      if (!next) continue;
      upcoming.push(next.asset);
      if (Array.isArray(next.montage)) next.montage.forEach((m) => upcoming.push(m.asset));
    }
    preloadSceneKeys(upcoming);
  }

  swapMediaLayer(assetKey, cameraClass) {
    const incoming = this.activeLayer === 'a' ? this.layerB : this.layerA;
    const outgoing = this.activeLayer === 'a' ? this.layerA : this.layerB;

    incoming.innerHTML = '';
    const node = createSceneMediaNode(assetKey);
    node.classList.add('scene-kenburns', cameraClass);
    incoming.appendChild(node);

    void incoming.offsetWidth;
    incoming.classList.add('is-active');
    outgoing.classList.remove('is-active');
    this.activeLayer = this.activeLayer === 'a' ? 'b' : 'a';
  }

  renderSceneOverlay(scene) {
    this.overlayContainer.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = `scene-overlay-inner overlay-${scene.type}`;

    if (scene.type === 'standard' || scene.type === 'evolution' || scene.type === 'proposal') {
      const scrim = document.createElement('div');
      scrim.className = scene.type === 'proposal' ? 'caption-stack proposal-stack' : 'caption-stack';

      if (scene.type === 'evolution' && Array.isArray(scene.evolutionPairs)) {
        const evoGrid = document.createElement('div');
        evoGrid.className = 'evo-strip';
        scene.evolutionPairs.forEach((pair, i) => {
          const item = document.createElement('div');
          item.className = 'evo-item beat-item';
          item.dataset.beatEvo = String(i);
          item.innerHTML = `<span class="evo-from">${pair.from}</span><span class="evo-arrow">→</span><span class="evo-to">${pair.to}</span>`;
          evoGrid.appendChild(item);
        });
        scrim.appendChild(evoGrid);
      }

      (scene.beats || []).forEach((beat, i) => {
        const el = document.createElement('p');
        el.className = `beat-item beat-${beat.kind}`;
        el.dataset.beatIdx = String(i);
        el.textContent = beat.text;
        scrim.appendChild(el);
      });

      wrap.appendChild(scrim);
    } else if (scene.type === 'clock') {
      const clockBar = document.createElement('div');
      clockBar.className = 'puc-floating-clock';
      clockBar.innerHTML = `
        <span class="live-call-pill"><span class="live-dot"></span> On Call — Smiling</span>
        <span class="live-clock-pill">${icon('clock', { size: 15 })} <span id="active-puc-clock">${scene.clockTimes[0]}</span></span>
      `;
      wrap.appendChild(clockBar);

      const scrim = document.createElement('div');
      scrim.className = 'caption-stack';
      (scene.beats || []).forEach((beat, i) => {
        const el = document.createElement('p');
        el.className = `beat-item beat-${beat.kind}`;
        el.dataset.beatIdx = String(i);
        el.textContent = beat.text;
        scrim.appendChild(el);
      });
      wrap.appendChild(scrim);
    } else if (scene.type === 'calls') {
      wrap.innerHTML = `
        <div class="cinema-call-card" id="cinema-call-card">
          <div class="cinema-phone-orb ringing" id="cinema-phone-orb">
            ${icon('phoneCall', { size: 28 })}
          </div>
          <p class="cinema-call-title" id="cinema-call-title">Incoming Call — Your Idiot</p>
          <p class="cinema-call-sub" id="cinema-call-sub">Ringing softly...</p>
          <span class="cinema-call-count" id="cinema-call-count">Calls cut: 0 · Redials: 0</span>
          <p class="cinema-call-kn kn" id="cinema-call-kn"></p>
        </div>
      `;
    } else if (scene.type === 'song') {
      wrap.innerHTML = `
        <div class="song-ui-panel">
          <h2 class="song-heading-kn kn">${scene.titleKn}</h2>
          <p class="song-sub-en">${scene.subtitleEn}</p>

          <div class="song-visual-row">
            <div class="cinema-vinyl" id="cinema-vinyl">
              <span class="cinema-vinyl-core">${icon('music2', { size: 22 })}</span>
            </div>
            <canvas class="cinema-visualizer" id="cinema-visualizer" width="420" height="64" aria-label="Music waveform visualizer"></canvas>
          </div>

          <p class="cinema-track-label" id="cinema-track-label">Loading her recording...</p>

          <div class="song-upload-fallback" id="song-upload-fallback" hidden>
            <p class="song-fallback-note">No singing file detected yet. Place her recording as <code>WhatsApp Audio 2026-12-21 at 12.20.03 PM.ogg</code> or choose it below:</p>
            <label for="cinema-song-input" class="song-upload-btn">
              ${icon('upload', { size: 15 })}
              <span>Choose Her Song Recording</span>
            </label>
          </div>
          <input type="file" id="cinema-song-input" accept="audio/*" class="sr-only-input" />

          <div class="song-transport">
            <div class="song-seek-row">
              <span id="song-time-cur">0:00</span>
              <input type="range" id="song-seek-bar" min="0" max="100" value="0" aria-label="Song progress" />
              <span id="song-time-dur">0:00</span>
            </div>
            <div class="song-action-row">
              <label for="cinema-song-input" class="mini-circle-btn" title="Replace audio file" aria-label="Upload or replace song">
                ${icon('upload', { size: 15 })}
              </label>
              <button type="button" class="song-main-play" id="song-play-toggle" aria-label="Play or pause her song">
                ${icon('play', { size: 22, filled: true })}
              </button>
              <button type="button" class="song-continue-btn" id="song-continue-btn">
                <span>Continue</span>
                ${icon('arrowRight', { size: 15 })}
              </button>
            </div>
          </div>
        </div>
      `;

      this.songDom = {
        vinyl: wrap.querySelector('#cinema-vinyl'),
        viz: wrap.querySelector('#cinema-visualizer'),
        label: wrap.querySelector('#cinema-track-label'),
        fallback: wrap.querySelector('#song-upload-fallback'),
        input: wrap.querySelector('#cinema-song-input'),
        seek: wrap.querySelector('#song-seek-bar'),
        cur: wrap.querySelector('#song-time-cur'),
        dur: wrap.querySelector('#song-time-dur'),
        playBtn: wrap.querySelector('#song-play-toggle'),
        continueBtn: wrap.querySelector('#song-continue-btn')
      };

      this.audio.attachVisualizer(this.songDom.viz);
      this.songDom.input.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) this.audio.loadSongFile(file);
      });
      this.songDom.playBtn.addEventListener('click', () => {
        this.audio.toggleSong();
      });
      this.songDom.seek.addEventListener('input', () => {
        this.audio.seekSong(Number(this.songDom.seek.value) / 100);
      });
      this.songDom.continueBtn.addEventListener('click', () => {
        this.goToScene(this.sceneIndex + 1);
      });
    } else if (scene.type === 'conversation') {
      const box = document.createElement('div');
      box.className = 'cinema-convo-stream';
      (scene.dialogueBeats || []).forEach((line, i) => {
        const div = document.createElement('div');
        div.dataset.convoIdx = String(i);
        if (line.role === 'action') {
          div.className = 'convo-action-line';
          div.textContent = line.text;
        } else {
          div.className = `convo-bubble convo-${line.role}`;
          div.innerHTML = `<span class="convo-speaker">${line.speaker}</span><span>${line.text}</span>`;
        }
        box.appendChild(div);
      });
      wrap.appendChild(box);
    } else if (scene.type === 'letter') {
      wrap.innerHTML = `
        <div class="letter-stage">
          <div class="letter-scroll-box" role="region" aria-label="Birthday letter">
            <div class="letter-text">
              <p>Happy Birthday to the most wonderful person in my life! ❤️</p>
              <p>From those little fights in <span class="kn letter-kn-accent">ಸರ್ಕಾರಿ ಹಿರಿಯ ಪ್ರಾಥಮಿಕ ಶಾಲೆ ಶಿವನೇನಹಳ್ಳಿ</span> to the beautiful journey we are living today...</p>
              <p>Look how far we have come.</p>
              <p>We grew up together. We changed together. We made countless memories. And through every stage of life, you remained one of the most beautiful parts of my world.</p>
              <p>Thank you for caring for me, protecting me, making me smile, feeding me your first bite, bringing me that little nose pin, calling me even when I cut your calls, and loving me in ways that sometimes I don't even know how to express.</p>
              <p>I may not always say it.<br />I may not always show it.<br />I may not always return your love in the same way.</p>
              <p>But please remember one thing:</p>
              <p class="letter-love-emphasis">I LOVE YOU.</p>
              <p>I want you beside me in every chapter that is yet to come.</p>
              <p>May you achieve everything you dream of. May your life be filled with happiness, good health, success, peace and endless reasons to smile.</p>
              <p>Never stop being that wonderful boy who made a little girl's school days special and eventually became her favourite person.</p>
              <p>Happy Birthday, my idiot. ❤️</p>
              <p class="letter-signoff">With all my love,<br />Your Kangi.</p>
            </div>

            <div class="secret-heart-area">
              <button type="button" class="secret-heart-trigger" id="letter-secret-btn">
                ${icon('heart', { size: 18, filled: true })}
                <span>Tap this heart for a hidden note</span>
              </button>
              <div class="secret-note-panel" id="letter-secret-panel">
                <p class="secret-note-quote">"He was once that little boy who used to fight with her in school. Today, he is the same person who loves her endlessly. And she is still that little girl who wants him beside her, not just today, but in every tomorrow."</p>
                <p class="secret-note-by">— Kept safely in my heart, always.</p>
              </div>
            </div>

            <div class="finale-closing-area">
              <p class="finale-glow-line">"Our story started in a classroom... but I hope it never ends."</p>
              <p class="finale-wishes">To many more birthdays, first bites, silly fights, endless calls, little surprises and a lifetime together. ❤️</p>
              <div class="finale-btn-row">
                <button type="button" class="finale-fireworks-btn" id="letter-fireworks-btn">
                  ${icon('partyPopper', { size: 17 })}
                  <span>Celebrate With Fireworks</span>
                </button>
                <button type="button" class="finale-replay-btn" id="letter-replay-btn">
                  ${icon('rotateCcw', { size: 16 })}
                  <span>Replay Our Story</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      const secretBtn = wrap.querySelector('#letter-secret-btn');
      const secretPanel = wrap.querySelector('#letter-secret-panel');
      secretBtn?.addEventListener('click', () => {
        const open = !secretPanel.classList.contains('open');
        secretPanel.classList.toggle('open', open);
        if (open) {
          this.particles.celebrateFireworksSequence();
          this.showToast('A little hidden promise, just for you.');
        }
      });

      wrap.querySelector('#letter-fireworks-btn')?.addEventListener('click', () => {
        this.particles.celebrateFireworksSequence();
        this.particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 70);
        this.showToast('Happy Birthday! Wishing you a sky full of bright tomorrows.');
      });

      wrap.querySelector('#letter-replay-btn')?.addEventListener('click', () => {
        this.replayFilm();
      });
    }

    this.overlayContainer.appendChild(wrap);
  }

  syncSongUI(state) {
    if (!this.songDom) return;
    this.songDom.label.textContent = state.loaded ? state.title : 'Waiting for her real singing recording...';
    this.songDom.fallback.hidden = state.loaded;
    this.songDom.cur.textContent = this.audio.formatTime(state.current);
    this.songDom.dur.textContent = this.audio.formatTime(state.duration);
    if (state.duration > 0) {
      this.songDom.seek.value = String((state.current / state.duration) * 100);
    }
    this.songDom.playBtn.disabled = !state.loaded;
    this.songDom.playBtn.innerHTML = icon(state.playing ? 'pause' : 'play', { size: 22, filled: true });
    this.songDom.vinyl.classList.toggle('spinning', state.playing && !this.reducedMotion);
  }

  startLoop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.lastFrameTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(200, Math.max(0, now - this.lastFrameTime));
      this.lastFrameTime = now;

      if (this.started && !this.paused && !this.waitingForAsset) {
        const scene = this.currentScene();
        if (scene) {
          this.sceneElapsed += dt;
          this.updateSceneBeats(scene, this.sceneElapsed);
          this.updateProgressBar();

          if (!scene.hold && scene.duration > 0 && this.sceneElapsed >= scene.duration) {
            if (this.sceneIndex < STORY_SCENES.length - 1) {
              this.goToScene(this.sceneIndex + 1);
            }
          }
        }
      }

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  updateSceneBeats(scene, elapsed) {
    if (Array.isArray(scene.montage)) {
      let targetIdx = 0;
      for (let i = 0; i < scene.montage.length; i++) {
        if (elapsed >= scene.montage[i].at) targetIdx = i;
      }
      if (targetIdx !== this.currentMontageIdx) {
        this.currentMontageIdx = targetIdx;
        const shot = scene.montage[targetIdx];
        this.swapMediaLayer(shot.asset, shot.camera || scene.camera);
      }
    }

    if (Array.isArray(scene.beats)) {
      scene.beats.forEach((beat, idx) => {
        const key = `beat-${idx}`;
        if (!this.triggeredBeats.has(key) && elapsed >= beat.at) {
          this.triggeredBeats.add(key);
          const el = this.overlayContainer.querySelector(`[data-beat-idx="${idx}"]`);
          el?.classList.add('is-shown');
        }
      });
    }

    if (Array.isArray(scene.evolutionPairs)) {
      scene.evolutionPairs.forEach((pair, idx) => {
        const key = `evo-${idx}`;
        if (!this.triggeredBeats.has(key) && elapsed >= pair.at) {
          this.triggeredBeats.add(key);
          const el = this.overlayContainer.querySelector(`[data-beat-evo="${idx}"]`);
          el?.classList.add('is-shown');
        }
      });
    }

    if (scene.type === 'clock' && Array.isArray(scene.clockTimes)) {
      const step = Math.min(
        scene.clockTimes.length - 1,
        Math.floor((elapsed / (scene.duration * 0.88)) * scene.clockTimes.length)
      );
      if (step !== this.lastClockIdx) {
        this.lastClockIdx = step;
        const clockEl = this.overlayContainer.querySelector('#active-puc-clock');
        if (clockEl) clockEl.textContent = scene.clockTimes[step];
      }
    }

    if (scene.type === 'calls' && Array.isArray(scene.callTimeline)) {
      let stepIdx = 0;
      for (let i = 0; i < scene.callTimeline.length; i++) {
        if (elapsed >= scene.callTimeline[i].at) stepIdx = i;
      }
      if (stepIdx !== this.lastCallIdx) {
        this.lastCallIdx = stepIdx;
        const step = scene.callTimeline[stepIdx];
        const orb = this.overlayContainer.querySelector('#cinema-phone-orb');
        const title = this.overlayContainer.querySelector('#cinema-call-title');
        const sub = this.overlayContainer.querySelector('#cinema-call-sub');
        const count = this.overlayContainer.querySelector('#cinema-call-count');
        const kn = this.overlayContainer.querySelector('#cinema-call-kn');
        if (orb) {
          orb.className = `cinema-phone-orb ${step.state}`;
          orb.innerHTML = icon(
            step.state === 'cut' ? 'phoneOff' : step.state === 'answered' ? 'phone' : 'phoneCall',
            { size: 28 }
          );
        }
        if (title) title.textContent = step.title;
        if (sub) sub.textContent = step.sub;
        if (count) count.textContent = step.count;
        if (kn && step.kn) {
          kn.textContent = step.kn;
          kn.classList.add('is-shown');
        }
        if (step.chime) {
          this.audio.playSoftChime(659.25, 0.22);
        }
      }
    }

    if (scene.type === 'conversation' && Array.isArray(scene.dialogueBeats)) {
      scene.dialogueBeats.forEach((line, idx) => {
        const key = `convo-${idx}`;
        if (!this.triggeredBeats.has(key) && elapsed >= line.at) {
          this.triggeredBeats.add(key);
          const el = this.overlayContainer.querySelector(`[data-convo-idx="${idx}"]`);
          el?.classList.add('is-shown');
          el?.scrollIntoView({ block: 'nearest', behavior: this.reducedMotion ? 'auto' : 'smooth' });
        }
      });
    }

    if (!this.triggeredCelebration && scene.celebrationAt != null && elapsed >= scene.celebrationAt) {
      this.triggeredCelebration = true;
      if (scene.celebrationKind === 'confetti-soft') {
        this.particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.42, 65);
      } else if (scene.celebrationKind === 'grand-finale') {
        this.particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.44, 110);
        this.particles.celebrateFireworksSequence();
      } else if (scene.celebrationKind === 'gentle-fireworks') {
        this.particles.celebrateFireworksSequence();
      }
    }
  }

  updateProgressBar() {
    const total = STORY_SCENES.length;
    const scene = this.currentScene();
    let frac = 0;
    if (scene && scene.duration > 0) {
      frac = Math.min(1, this.sceneElapsed / scene.duration);
    } else if (scene?.hold === 'letter') {
      frac = 1;
    }
    const pct = Math.min(100, ((this.sceneIndex + frac) / total) * 100);
    this.progressFill.style.width = `${pct}%`;
  }

  updatePlayPauseIcon() {
    this.playPauseBtn.innerHTML = icon(this.paused ? 'play' : 'pause', { size: 18, filled: true });
    this.playPauseBtn.setAttribute('aria-label', this.paused ? 'Resume film' : 'Pause film');
  }

  updateMotionButton() {
    this.motionBtn.classList.toggle('is-active', this.reducedMotion);
    this.motionBtn.innerHTML = icon(this.reducedMotion ? 'feather' : 'film', { size: 16 });
    this.motionBtn.setAttribute(
      'title',
      this.reducedMotion ? 'Low-motion mode ON (click for full motion)' : 'Full cinematic motion ON'
    );
    this.motionBtn.setAttribute(
      'aria-label',
      this.reducedMotion ? 'Switch to full cinematic motion' : 'Switch to low-motion mode'
    );
  }

  revealControlsTemporarily(ms = 3400) {
    this.controlsBar.classList.add('visible');
    clearTimeout(this.idleTimer);
    if (!this.paused && this.currentScene()?.hold !== 'letter' && this.currentScene()?.hold !== 'song') {
      this.idleTimer = window.setTimeout(() => {
        if (!this.paused && this.currentScene()?.hold !== 'letter' && this.currentScene()?.hold !== 'song') {
          this.controlsBar.classList.remove('visible');
        }
      }, ms);
    }
  }

  showToast(msg) {
    if (!this.toastEl) return;
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastEl.classList.remove('show'), 3000);
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    clearTimeout(this.idleTimer);
    clearTimeout(this.toastTimer);
    this.cleanupHandlers.forEach((fn) => fn());
    this.cleanupHandlers = [];
    this.particles.destroy();
    this.audio.destroy();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.__birthdayFilm = new CinematicFilmPlayer();
});
