/**
 * Cinematic Audio Director
 * 1. Gentle Web Audio romantic music-box ambient score (starts strictly after user clicks play).
 * 2. Subtle warm brass school-bell chime cue for the opening Shivanenahally scene.
 * 3. Personal Singing Recording Player wired to her real uploaded audio file
 *    (`./WhatsApp Audio 2026-12-21 at 12.20.03 PM.ogg`), with graceful fallback
 *    upload option if ever missing. Never fabricates or substitutes her voice.
 */
import { icon } from './icons.js';

export const DEFAULT_SONG_PATH = './WhatsApp Audio 2026-12-21 at 12.20.03 PM.ogg';

export class AudioDirector {
  constructor({ onNotify, onSongStateChange, onSongEnded } = {}) {
    this.onNotify = onNotify || (() => {});
    this.onSongStateChange = onSongStateChange || (() => {});
    this.onSongEnded = onSongEnded || (() => {});

    this.masterMuted = false;
    this.masterVolume = 0.85;
    this.filmStarted = false;
    this.filmPaused = false;
    this.inSongScene = false;

    this.ambientCtx = null;
    this.ambientGain = null;
    this.ambientTimer = null;
    this.ambientActive = false;
    this.ambientStep = 0;
    this.notes = [523.25, 659.25, 783.99, 659.25, 587.33, 440.0, 523.25, 659.25, 698.46, 587.33, 523.25, 392.0];

    this.song = new Audio();
    this.song.preload = 'auto';
    this.song.crossOrigin = 'anonymous';
    this.songLoaded = false;
    this.songObjectUrl = null;
    this.songPlaying = false;
    this.songTrackTitle = 'Her Special Song';
    this.songAnalyser = null;
    this.songData = null;
    this.songSourceConnected = false;
    this.songCtx = null;
    this.vizCanvas = null;
    this.vizRaf = null;

    this.bindSongEvents();
    this.probeDefaultSong();
  }

  bindSongEvents() {
    this.song.addEventListener('loadedmetadata', () => {
      this.songLoaded = true;
      this.emitSongState();
    });

    this.song.addEventListener('timeupdate', () => {
      this.emitSongState();
    });

    this.song.addEventListener('play', () => {
      this.songPlaying = true;
      this.emitSongState();
      this.startVisualizer();
    });

    this.song.addEventListener('pause', () => {
      this.songPlaying = false;
      this.emitSongState();
      this.stopVisualizer();
    });

    this.song.addEventListener('ended', () => {
      this.songPlaying = false;
      this.stopVisualizer();
      this.emitSongState();
      if (this.inSongScene && !this.filmPaused) {
        this.onSongEnded();
      }
    });

    this.song.addEventListener('error', () => {
      this.songLoaded = false;
      this.emitSongState();
    });
  }

  async probeDefaultSong() {
    try {
      const response = await fetch(DEFAULT_SONG_PATH);
      if (!response.ok) return;
      const blob = await response.blob();
      if (blob.size < 100) return;
      if (this.songObjectUrl) URL.revokeObjectURL(this.songObjectUrl);
      this.songObjectUrl = URL.createObjectURL(blob);
      this.song.src = this.songObjectUrl;
      this.song.volume = this.masterMuted ? 0 : this.masterVolume;
      this.song.load();
      this.songLoaded = true;
      this.songTrackTitle = 'Her Special Song';
      this.emitSongState();
      if (this.inSongScene && !this.filmPaused && !this.songPlaying) {
        this.playSong();
      }
    } catch {
      this.songLoaded = false;
      this.emitSongState();
    }
  }

  loadSongFile(file) {
    if (!file) return;
    if (this.songObjectUrl) URL.revokeObjectURL(this.songObjectUrl);
    this.songObjectUrl = URL.createObjectURL(file);
    this.song.src = this.songObjectUrl;
    this.song.volume = this.masterMuted ? 0 : this.masterVolume;
    this.song.load();
    this.songLoaded = true;
    this.songTrackTitle = file.name.replace(/\.[^/.]+$/, '') || 'Her Special Song';
    this.emitSongState();
    this.onNotify('Her song is ready.');
    if (this.inSongScene && !this.filmPaused) {
      this.playSong();
    }
  }

  attachVisualizer(canvas) {
    this.vizCanvas = canvas;
    if (this.songPlaying) {
      this.startVisualizer();
    } else {
      this.drawIdleWave();
    }
  }

  unlockFromUserGesture() {
    this.filmStarted = true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      if (!this.ambientCtx) {
        this.ambientCtx = new AudioCtx();
        this.ambientGain = this.ambientCtx.createGain();
        this.ambientGain.gain.value = this.masterMuted ? 0 : this.masterVolume * 0.45;
        this.ambientGain.connect(this.ambientCtx.destination);
      }
      if (this.ambientCtx.state === 'suspended') {
        this.ambientCtx.resume().catch(() => {});
      }
    }
    this.startAmbient();
  }

  playSchoolBellCue() {
    if (this.masterMuted || !this.ambientCtx || !this.ambientGain) return;
    try {
      const now = this.ambientCtx.currentTime;
      const partials = [
        { freq: 587.33, amp: 0.08, dur: 2.6 },
        { freq: 1174.66, amp: 0.04, dur: 1.9 },
        { freq: 1760.0, amp: 0.02, dur: 1.3 }
      ];
      partials.forEach(({ freq, amp, dur }) => {
        const osc = this.ambientCtx.createOscillator();
        const gain = this.ambientCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(amp, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(this.ambientGain);
        osc.start(now);
        osc.stop(now + dur + 0.1);
      });
    } catch {
      // Ignore Web Audio restrictions gracefully
    }
  }

  playSoftChime(freq = 659.25, duration = 0.25) {
    if (this.masterMuted || !this.ambientCtx || !this.ambientGain) return;
    try {
      const now = this.ambientCtx.currentTime;
      const osc = this.ambientCtx.createOscillator();
      const gain = this.ambientCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    } catch {
      // Ignore safely
    }
  }

  startAmbient() {
    if (!this.filmStarted || this.ambientActive || this.inSongScene || this.filmPaused) return;
    if (!this.ambientCtx || !this.ambientGain) return;
    this.ambientActive = true;
    this.playNextAmbientNote();
    this.ambientTimer = window.setInterval(() => this.playNextAmbientNote(), 1850);
  }

  stopAmbient() {
    this.ambientActive = false;
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }

  playNextAmbientNote() {
    if (!this.ambientActive || !this.ambientCtx || !this.ambientGain || this.masterMuted) return;
    if (this.ambientCtx.state === 'suspended') return;
    const freq = this.notes[this.ambientStep % this.notes.length];
    this.ambientStep++;
    const now = this.ambientCtx.currentTime;
    const osc = this.ambientCtx.createOscillator();
    const gain = this.ambientCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.042, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
    osc.connect(gain);
    gain.connect(this.ambientGain);
    osc.start(now);
    osc.stop(now + 2.6);
  }

  enterSongScene() {
    this.inSongScene = true;
    this.stopAmbient();
    if (this.songLoaded && !this.filmPaused) {
      this.song.currentTime = 0;
      this.playSong();
    }
    this.emitSongState();
  }

  exitSongScene() {
    this.inSongScene = false;
    if (this.songPlaying) {
      this.song.pause();
    }
    this.stopVisualizer();
    if (this.filmStarted && !this.filmPaused) {
      this.startAmbient();
    }
  }

  async playSong() {
    if (!this.songLoaded) return false;
    try {
      this.ensureSongAnalyser();
      if (this.songCtx?.state === 'suspended') {
        await this.songCtx.resume().catch(() => {});
      }
      this.song.muted = this.masterMuted;
      this.song.volume = this.masterVolume;
      await this.song.play();
      return true;
    } catch {
      this.onNotify('Tap play on her song to listen.');
      return false;
    }
  }

  pauseSong() {
    if (!this.song.paused) this.song.pause();
  }

  toggleSong() {
    if (!this.songLoaded) {
      this.onNotify('Choose her singing recording first.');
      return;
    }
    if (this.songPlaying) {
      this.pauseSong();
    } else {
      this.playSong();
    }
  }

  seekSong(ratio) {
    if (!Number.isFinite(this.song.duration) || this.song.duration <= 0) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    this.song.currentTime = clamped * this.song.duration;
    this.emitSongState();
  }

  ensureSongAnalyser() {
    if (this.songSourceConnected) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      this.songCtx = new AudioCtx();
      const src = this.songCtx.createMediaElementSource(this.song);
      this.songAnalyser = this.songCtx.createAnalyser();
      this.songAnalyser.fftSize = 64;
      src.connect(this.songAnalyser);
      this.songAnalyser.connect(this.songCtx.destination);
      this.songData = new Uint8Array(this.songAnalyser.frequencyBinCount);
      this.songSourceConnected = true;
    } catch {
      // Fallback: play audio normally without live FFT bars
    }
  }

  setFilmPaused(paused) {
    this.filmPaused = Boolean(paused);
    if (this.filmPaused) {
      this.stopAmbient();
      if (this.inSongScene && this.songPlaying) {
        this.song.pause();
      }
    } else if (this.filmStarted) {
      if (this.inSongScene) {
        if (this.songLoaded && this.song.currentTime < (this.song.duration || Infinity)) {
          this.playSong();
        }
      } else {
        this.startAmbient();
      }
    }
  }

  setMuted(muted) {
    this.masterMuted = Boolean(muted);
    this.song.muted = this.masterMuted;
    if (this.ambientGain && this.ambientCtx) {
      this.ambientGain.gain.setTargetAtTime(
        this.masterMuted ? 0 : this.masterVolume * 0.45,
        this.ambientCtx.currentTime,
        0.08
      );
    }
    this.emitSongState();
  }

  setVolume(vol) {
    const v = Math.max(0, Math.min(1, Number(vol)));
    this.masterVolume = v;
    this.song.volume = v;
    if (v === 0 && !this.masterMuted) {
      this.masterMuted = true;
    } else if (v > 0 && this.masterMuted) {
      this.masterMuted = false;
    }
    this.song.muted = this.masterMuted;
    if (this.ambientGain && this.ambientCtx) {
      this.ambientGain.gain.setTargetAtTime(
        this.masterMuted ? 0 : this.masterVolume * 0.45,
        this.ambientCtx.currentTime,
        0.08
      );
    }
    this.emitSongState();
  }

  emitSongState() {
    this.onSongStateChange({
      loaded: this.songLoaded,
      playing: this.songPlaying,
      current: this.song.currentTime || 0,
      duration: Number.isFinite(this.song.duration) ? this.song.duration : 0,
      title: this.songTrackTitle,
      muted: this.masterMuted,
      volume: this.masterVolume
    });
  }

  drawIdleWave() {
    const canvas = this.vizCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    const bars = 30;
    const gap = width / bars;
    for (let i = 0; i < bars; i++) {
      const h = 6 + Math.abs(Math.sin(i * 0.55)) * 12;
      const x = i * gap + gap * 0.25;
      const y = (height - h) / 2;
      ctx.fillStyle = 'rgba(245, 223, 184, 0.32)';
      ctx.fillRect(x, y, gap * 0.46, h);
    }
  }

  startVisualizer() {
    if (!this.vizCanvas || this.vizRaf) return;
    const render = () => {
      if (!this.songPlaying || !this.vizCanvas) {
        this.vizRaf = null;
        return;
      }
      const ctx = this.vizCanvas.getContext('2d');
      const { width, height } = this.vizCanvas;
      ctx.clearRect(0, 0, width, height);
      const bars = 30;
      const gap = width / bars;

      if (this.songAnalyser && this.songData) {
        this.songAnalyser.getByteFrequencyData(this.songData);
        for (let i = 0; i < bars; i++) {
          const idx = Math.floor((i / bars) * this.songData.length);
          const val = this.songData[idx] / 255;
          const h = Math.max(6, val * (height - 10));
          const x = i * gap + gap * 0.22;
          const y = (height - h) / 2;
          const grad = ctx.createLinearGradient(0, y, 0, y + h);
          grad.addColorStop(0, '#f3d291');
          grad.addColorStop(1, '#e39aa6');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, gap * 0.5, h);
        }
      } else {
        const t = performance.now() * 0.004;
        for (let i = 0; i < bars; i++) {
          const h = 8 + Math.abs(Math.sin(t + i * 0.45)) * (height * 0.55);
          const x = i * gap + gap * 0.22;
          const y = (height - h) / 2;
          ctx.fillStyle = 'rgba(243, 210, 145, 0.65)';
          ctx.fillRect(x, y, gap * 0.5, h);
        }
      }
      this.vizRaf = requestAnimationFrame(render);
    };
    this.vizRaf = requestAnimationFrame(render);
  }

  stopVisualizer() {
    if (this.vizRaf) {
      cancelAnimationFrame(this.vizRaf);
      this.vizRaf = null;
    }
    this.drawIdleWave();
  }

  formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  updateMuteIcon(btn) {
    if (!btn) return;
    const name = this.masterMuted || this.masterVolume === 0
      ? 'volumeX'
      : this.masterVolume < 0.5 ? 'volume1' : 'volume2';
    btn.innerHTML = icon(name, { size: 17 });
  }

  destroy() {
    this.stopAmbient();
    this.stopVisualizer();
    this.song.pause();
    if (this.songObjectUrl) {
      URL.revokeObjectURL(this.songObjectUrl);
      this.songObjectUrl = null;
    }
    if (this.ambientCtx) {
      this.ambientCtx.close().catch(() => {});
      this.ambientCtx = null;
    }
    if (this.songCtx) {
      this.songCtx.close().catch(() => {});
      this.songCtx = null;
    }
  }
}
