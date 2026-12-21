/**
 * Restrained cinematic atmospheric particle canvas engine.
 * Modes: motes, leaves, rain, petals, fireflies, stars, none
 * Celebrations: confetti & fireworks reserved strictly for the birthday reveal & finale.
 * Supports pause/resume, reduced-motion mode, and full listener/timer cleanup.
 */
export class ParticleEngine {
  constructor(canvas, { reducedMotion = false } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.reducedMotion = reducedMotion;
    this.paused = false;
    this.mode = 'motes';
    this.ambient = [];
    this.bursts = [];
    this.fireworks = [];
    this.timers = [];
    this.running = false;
    this.rafId = null;
    this.lastTime = 0;

    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);

    window.addEventListener('resize', this.resize, { passive: true });
    this.resize();
    this.seedAmbient();
    if (!this.reducedMotion) {
      this.start();
    }
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setMode(nextMode = 'motes') {
    if (this.mode === nextMode) return;
    this.mode = nextMode;
    this.seedAmbient();
    if (this.reducedMotion) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }

  setReducedMotion(reduced) {
    this.reducedMotion = Boolean(reduced);
    if (this.reducedMotion) {
      this.clearCelebrationTimers();
      this.bursts = [];
      this.fireworks = [];
      this.stop();
      this.ctx.clearRect(0, 0, this.width, this.height);
    } else if (!this.paused) {
      this.seedAmbient();
      this.start();
    }
  }

  setPaused(paused) {
    this.paused = Boolean(paused);
    if (this.paused) {
      this.stop();
    } else if (!this.reducedMotion) {
      this.lastTime = performance.now();
      this.start();
    }
  }

  seedAmbient() {
    this.ambient = [];
    if (this.mode === 'none') return;
    const isMobile = this.width < 640;
    const count =
      this.mode === 'rain' ? (isMobile ? 28 : 48)
        : this.mode === 'stars' ? (isMobile ? 28 : 52)
          : this.mode === 'leaves' ? (isMobile ? 10 : 16)
            : this.mode === 'petals' ? (isMobile ? 12 : 18)
              : this.mode === 'fireflies' ? (isMobile ? 14 : 24)
                : (isMobile ? 16 : 26);

    for (let i = 0; i < count; i++) {
      this.ambient.push(this.createAmbientParticle(Math.random() * this.height));
    }
  }

  createAmbientParticle(y = -14) {
    const x = Math.random() * this.width;
    switch (this.mode) {
      case 'stars':
        return {
          x,
          y: Math.random() * this.height,
          r: 0.7 + Math.random() * 1.7,
          alpha: 0.25 + Math.random() * 0.65,
          twinkle: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.04,
          vy: -0.02 - Math.random() * 0.04,
          color: Math.random() > 0.28 ? '#f5dfb8' : '#ffdbe3'
        };
      case 'rain':
        return {
          x,
          y,
          len: 14 + Math.random() * 16,
          alpha: 0.14 + Math.random() * 0.22,
          vx: -1.1 - Math.random() * 0.5,
          vy: 7.5 + Math.random() * 4.5,
          color: '#cfe0f5'
        };
      case 'leaves':
        return {
          x,
          y,
          r: 3.5 + Math.random() * 4.5,
          alpha: 0.34 + Math.random() * 0.32,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.032,
          vx: 0.45 + Math.random() * 0.65,
          vy: 0.55 + Math.random() * 0.75,
          color: Math.random() > 0.45 ? '#8fae68' : '#d2a256'
        };
      case 'petals':
        return {
          x,
          y,
          r: 3.2 + Math.random() * 4,
          alpha: 0.36 + Math.random() * 0.36,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.036,
          vx: (Math.random() - 0.45) * 0.45,
          vy: 0.42 + Math.random() * 0.65,
          color: Math.random() > 0.38 ? '#f2b8c6' : '#f7d8a8'
        };
      case 'fireflies':
        return {
          x,
          y: Math.random() * this.height,
          r: 1.8 + Math.random() * 2.2,
          alpha: 0.2 + Math.random() * 0.55,
          twinkle: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -0.14 - Math.random() * 0.24,
          color: Math.random() > 0.3 ? '#ffe09b' : '#f4b5c4'
        };
      default:
        return {
          x,
          y: Math.random() * this.height,
          r: 1.2 + Math.random() * 2.2,
          alpha: 0.16 + Math.random() * 0.3,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -0.12 - Math.random() * 0.28,
          color: Math.random() > 0.35 ? '#f3cf85' : '#fff6e0'
        };
    }
  }

  burstConfetti(originX = this.width / 2, originY = this.height * 0.42, count = 90) {
    if (this.reducedMotion) return;
    const colors = ['#f3d291', '#e39aa6', '#fff2d8', '#ffd984', '#d99b44', '#f7b2c4'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.8 + Math.random() * 6.8;
      this.bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        w: 5 + Math.random() * 5.5,
        h: 3 + Math.random() * 3.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        life: 1,
        decay: 0.0075 + Math.random() * 0.007,
        color: colors[i % colors.length]
      });
    }
    if (!this.running && !this.paused) this.start();
  }

  launchFirework(x = this.width * (0.18 + Math.random() * 0.64), y = this.height * (0.14 + Math.random() * 0.28)) {
    if (this.reducedMotion) return;
    const palette = ['#f5dfb8', '#f2a4b3', '#ffd27d', '#fff3d8', '#e8b97c'];
    const color = palette[Math.floor(Math.random() * palette.length)];
    const sparks = 40;
    for (let i = 0; i < sparks; i++) {
      const angle = (Math.PI * 2 * i) / sparks + (Math.random() - 0.5) * 0.14;
      const speed = 1.4 + Math.random() * 3.6;
      this.fireworks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.4 + Math.random() * 1.4,
        life: 1,
        decay: 0.011 + Math.random() * 0.009,
        color
      });
    }
    if (!this.running && !this.paused) this.start();
  }

  celebrateFireworksSequence() {
    if (this.reducedMotion) return;
    this.clearCelebrationTimers();
    [0, 520, 1100, 1750, 2400, 3100].forEach((delay) => {
      const t = window.setTimeout(() => {
        if (!this.paused && !this.reducedMotion) {
          this.launchFirework();
        }
      }, delay);
      this.timers.push(t);
    });
  }

  clearCelebrationTimers() {
    this.timers.forEach((t) => clearTimeout(t));
    this.timers = [];
  }

  start() {
    if (this.running || this.reducedMotion || this.paused) return;
    this.running = true;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  tick(now) {
    if (!this.running) return;
    const dt = Math.min(2.2, Math.max(0.4, (now - this.lastTime) / 16.67));
    this.lastTime = now;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.ambient.length; i++) {
      const p = this.ambient[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (this.mode === 'stars') {
        p.twinkle += 0.022 * dt;
        const a = p.alpha * (0.55 + 0.45 * Math.sin(p.twinkle));
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -10) p.y = this.height + 10;
      } else if (this.mode === 'rain') {
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 1.9, p.y + p.len);
        ctx.stroke();
        if (p.y > this.height + 24 || p.x < -24) {
          this.ambient[i] = this.createAmbientParticle(-20);
          this.ambient[i].x = Math.random() * (this.width + 80);
        }
      } else if (this.mode === 'leaves' || this.mode === 'petals') {
        p.rot += p.vrot * dt;
        p.x += Math.sin(p.rot) * 0.3 * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (p.y > this.height + 16 || p.x > this.width + 24) {
          this.ambient[i] = this.createAmbientParticle(-14);
        }
      } else if (this.mode === 'fireflies') {
        p.twinkle += 0.03 * dt;
        const a = p.alpha * (0.4 + 0.6 * Math.sin(p.twinkle));
        ctx.globalAlpha = a * 0.35;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.9, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -12 || p.x < -12 || p.x > this.width + 12) {
          this.ambient[i] = this.createAmbientParticle(this.height + 12);
          this.ambient[i].y = this.height + 12;
        }
      } else {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -10 || p.x < -10 || p.x > this.width + 10) {
          this.ambient[i] = this.createAmbientParticle(this.height + 10);
          this.ambient[i].y = this.height + 10;
        }
      }
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const c = this.bursts[i];
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.vy += 0.13 * dt;
      c.vx *= 0.99;
      c.rot += c.vrot * dt;
      c.life -= c.decay * dt;
      if (c.life <= 0) {
        this.bursts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.globalAlpha = Math.max(0, c.life);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const f = this.fireworks[i];
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.vy += 0.042 * dt;
      f.vx *= 0.985;
      f.life -= f.decay * dt;
      if (f.life <= 0) {
        this.fireworks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, f.life);
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    this.rafId = requestAnimationFrame(this.tick);
  }

  destroy() {
    this.clearCelebrationTimers();
    this.stop();
    window.removeEventListener('resize', this.resize);
  }
}
