/**
 * Personal Song Player (for her actual uploaded audio file)
 * + Optional gentle Web Audio music-box ambient chime toggle (OFF by default until clicked).
 * Never fabricates or pretends to include her real singing recording.
 */
import { icon } from './icons.js';

export class SongPlayer {
  constructor(elements, onNotify) {
    this.el = elements;
    this.onNotify = onNotify;
    this.audio = new Audio();
    this.audio.preload = 'metadata';
    this.objectUrl = null;
    this.audioCtx = null;
    this.analyser = null;
    this.dataArray = null;
    this.vizRaf = null;
    this.isPlaying = false;
    this.sourceConnected = false;

    this.bindEvents();
    this.drawIdleWave();
    this.loadDefaultAudio();
  }

  async loadDefaultAudio() {
    const defaultAudioPath = './WhatsApp Audio 2026-12-21 at 12.20.03 PM.ogg';
    try {
      const response = await fetch(defaultAudioPath);
      if (response.ok) {
        const blob = await response.blob();
        const file = new File([blob], 'Her Special Song.ogg', { type: 'audio/ogg' });
        this.loadFile(file);
      }
    } catch (err) {
      // If default audio doesn't exist, user will need to upload manually
      console.log('No default audio found, waiting for user upload.');
    }
  }

  bindEvents() {
    this.el.fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      this.loadFile(file);
    });

    this.el.playBtn.addEventListener('click', () => {
      if (!this.objectUrl) {
        this.onNotify('Please upload her song recording first.');
        return;
      }
      this.togglePlay();
    });

    this.el.seek.addEventListener('input', () => {
      if (this.audio.duration) {
        this.audio.currentTime = (Number(this.el.seek.value) / 100) * this.audio.duration;
      }
    });

    this.el.volume.addEventListener('input', () => {
      this.audio.volume = Number(this.el.volume.value);
      this.el.muteBtn.innerHTML = icon(this.audio.volume === 0 ? 'volumeX' : 'volume2', { size: 17 });
    });

    this.el.muteBtn.addEventListener('click', () => {
      this.audio.muted = !this.audio.muted;
      this.el.muteBtn.innerHTML = icon(this.audio.muted ? 'volumeX' : 'volume2', { size: 17 });
    });

    this.audio.addEventListener('loadedmetadata', () => {
      this.el.duration.textContent = this.formatTime(this.audio.duration);
    });

    this.audio.addEventListener('timeupdate', () => {
      if (this.audio.duration) {
        this.el.seek.value = String((this.audio.currentTime / this.audio.duration) * 100);
        this.el.current.textContent = this.formatTime(this.audio.currentTime);
      }
    });

    this.audio.addEventListener('ended', () => {
      this.setPlayingUI(false);
      this.el.seek.value = '0';
      this.el.current.textContent = '0:00';
    });
  }

  loadFile(file) {
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = URL.createObjectURL(file);
    this.audio.src = this.objectUrl;
    this.audio.volume = Number(this.el.volume.value);

    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    this.el.trackName.textContent = cleanName || 'Her Special Song';
    this.el.uploadNotice.style.display = 'none';
    this.el.playBtn.disabled = false;
    this.onNotify('Her song is ready. Press Play whenever you are ready.');
  }

  async togglePlay() {
    try {
      if (this.isPlaying) {
        this.audio.pause();
        this.setPlayingUI(false);
      } else {
        this.ensureAnalyser();
        if (this.audioCtx?.state === 'suspended') {
          await this.audioCtx.resume();
        }
        await this.audio.play();
        this.setPlayingUI(true);
      }
    } catch {
      this.onNotify('Tap play again to start the song.');
    }
  }

  ensureAnalyser() {
    if (this.sourceConnected) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.audioCtx = new AudioCtx();
    const src = this.audioCtx.createMediaElementSource(this.audio);
    this.analyser = this.audioCtx.createAnalyser();
    this.analyser.fftSize = 64;
    src.connect(this.analyser);
    this.analyser.connect(this.audioCtx.destination);
    this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.sourceConnected = true;
  }

  setPlayingUI(playing) {
    this.isPlaying = playing;
    this.el.playBtn.innerHTML = icon(playing ? 'pause' : 'play', { size: 24, filled: true });
    this.el.playBtn.setAttribute('aria-label', playing ? 'Pause song' : 'Play song');
    this.el.vinyl.classList.toggle('spinning', playing);
    if (playing) {
      this.drawLiveWave();
    } else {
      cancelAnimationFrame(this.vizRaf);
      this.drawIdleWave();
    }
  }

  drawIdleWave() {
    const canvas = this.el.visualizer;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    const bars = 28;
    const gap = width / bars;
    for (let i = 0; i < bars; i++) {
      const h = 8 + Math.sin(i * 0.6) * 5 + 6;
      const x = i * gap + gap * 0.25;
      const y = (height - h) / 2;
      ctx.fillStyle = 'rgba(245, 223, 184, 0.32)';
      ctx.fillRect(x, y, gap * 0.45, h);
    }
  }

  drawLiveWave() {
    if (!this.isPlaying) return;
    const canvas = this.el.visualizer;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    if (this.analyser && this.dataArray) {
      this.analyser.getByteFrequencyData(this.dataArray);
      const bars = Math.min(28, this.dataArray.length);
      const gap = width / bars;
      for (let i = 0; i < bars; i++) {
        const val = this.dataArray[i] / 255;
        const h = Math.max(8, val * (height - 12));
        const x = i * gap + gap * 0.22;
        const y = (height - h) / 2;
        const grad = ctx.createLinearGradient(0, y, 0, y + h);
        grad.addColorStop(0, '#f3d291');
        grad.addColorStop(1, '#e39aa6');
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, gap * 0.5, h);
      }
    }
    this.vizRaf = requestAnimationFrame(() => this.drawLiveWave());
  }

  formatTime(sec) {
    if (!Number.isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }
}

/**
 * Optional soft ambient music-box melody generated cleanly with Web Audio API.
 * Strictly OFF until the visitor clicks the music icon in the header.
 */
export class AmbientMusicBox {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.timer = null;
    this.step = 0;
    // Gentle warm romantic pentatonic notes (Hz)
    this.notes = [523.25, 659.25, 783.99, 659.25, 587.33, 440.0, 523.25, 659.25, 698.46, 587.33, 523.25, 392.0];
  }

  toggle() {
    if (this.enabled) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  start() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.enabled = true;
    this.playNext();
    this.timer = setInterval(() => this.playNext(), 1600);
  }

  playNext() {
    if (!this.enabled || !this.ctx) return;
    const freq = this.notes[this.step % this.notes.length];
    this.step++;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 2.3);
  }

  stop() {
    this.enabled = false;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}
