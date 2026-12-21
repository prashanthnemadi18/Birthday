/**
 * Lightweight ambient particle & celebration canvas engine.
 * Supports: motes (golden sunlight), leaves, petals, stars, confetti, fireworks.
 * Respects prefers-reduced-motion automatically.
 */
export class ParticleEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.mode = 'motes';
    this.ambient = [];
    this.bursts = [];
    this.fireworks = [];
    this.running = false;
    this.rafId = null;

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

  setMode(nextMode) {
    if (this.mode === nextMode) return;
    this.mode = nextMode;
    this.seedAmbient();
  }

  seedAmbient() {
    this.ambient = [];
    const count = this.width < 600 ? 18 : 30;
    for (let i = 0; i < count; i++) {
      this.ambient.push(this.createAmbientParticle(Math.random() * this.height));
    }
  }

  createAmbientParticle(y = -12) {
    const x = Math.random() * this.width;
    if (this.mode === 'stars') {
      return {
        x,
        y: Math.random() * this.height,
        r: 0.8 + Math.random() * 1.9,
        alpha: 0.25 + Math.random() * 0.65,
        twinkle: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -0.04 - Math.random() * 0.08,
        color: Math.random() > 0.35 ? '#f5dfb8' : '#e39aa6'
      };
    }
    if (this.mode === 'leaves') {
      return {
        x,
        y,
        r: 4 + Math.random() * 5,
        alpha: 0.35 + Math.random() * 0.4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.04,
        vx: 0.4 + Math.random() * 0.7,
        vy: 0.7 + Math.random() * 1.0,
        color: Math.random() > 0.5 ? '#c69a53' : '#9ab37c'
      };
    }
    if (this.mode === 'petals') {
      return {
        x,
        y,
        r: 3.5 + Math.random() * 4.5,
        alpha: 0.4 + Math.random() * 0.4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.05,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 0.5 + Math.random() * 0.9,
        color: Math.random() > 0.4 ? '#f2b8c6' : '#f7d8a8'
      };
    }
    return {
      x,
      y: Math.random() * this.height,
      r: 1.5 + Math.random() * 2.5,
      alpha: 0.18 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.15 - Math.random() * 0.35,
      color: Math.random() > 0.35 ? '#f3cf85' : '#fff6e0'
    };
  }

  burstConfetti(originX = this.width / 2, originY = this.height * 0.42, count = 85) {
    if (this.reducedMotion) return;
    const colors = ['#f3d291', '#e39aa6', '#fff2d8', '#89c4ee', '#d99b44', '#f7b2c4'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 7;
      this.bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
        color: colors[i % colors.length]
      });
    }
    if (!this.running) this.start();
  }

  launchFirework(x = this.width * (0.2 + Math.random() * 0.6), y = this.height * (0.18 + Math.random() * 0.3)) {
    if (this.reducedMotion) return;
    const palette = ['#f5dfb8', '#e39aa6', '#ffd27d', '#9ec9f2', '#fff0d6'];
    const color = palette[Math.floor(Math.random() * palette.length)];
    const sparks = 42;
    for (let i = 0; i < sparks; i++) {
      const angle = (Math.PI * 2 * i) / sparks + (Math.random() - 0.5) * 0.14;
      const speed = 1.6 + Math.random() * 3.8;
      this.fireworks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.5 + Math.random() * 1.5,
        life: 1,
        decay: 0.012 + Math.random() * 0.01,
        color
      });
    }
    if (!this.running) this.start();
  }

  celebrateFireworksSequence() {
    if (this.reducedMotion) return;
    [0, 550, 1150, 1800, 2400].forEach((delay) => {
      setTimeout(() => this.launchFirework(), delay);
    });
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.rafId = requestAnimationFrame(this.tick);
  }

  tick() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Ambient particles
    for (let i = 0; i < this.ambient.length; i++) {
      const p = this.ambient[i];
      p.x += p.vx;
      p.y += p.vy;

      if (this.mode === 'stars') {
        p.twinkle += 0.025;
        const a = p.alpha * (0.55 + 0.45 * Math.sin(p.twinkle));
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -10) p.y = this.height + 10;
      } else if (this.mode === 'leaves' || this.mode === 'petals') {
        p.rot += p.vrot;
        p.x += Math.sin(p.rot) * 0.35;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (p.y > this.height + 16 || p.x > this.width + 20) {
          this.ambient[i] = this.createAmbientParticle(-12);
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

    // Confetti bursts
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const c = this.bursts[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.14;
      c.vx *= 0.99;
      c.rot += c.vrot;
      c.life -= c.decay;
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

    // Fireworks
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const f = this.fireworks[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.045;
      f.vx *= 0.985;
      f.life -= f.decay;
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
}
