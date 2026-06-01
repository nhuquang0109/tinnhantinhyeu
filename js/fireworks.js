// ══════════════════════════════════════════════
// 4. PHÁO HOA CHẬM
// ══════════════════════════════════════════════
const fwCanvas = document.getElementById('fw-canvas');
const fwCtx = fwCanvas.getContext('2d');

function resizeFW() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
resizeFW();
window.addEventListener('resize', resizeFW);

const FW_COLORS = ['#ff6b8a','#ffd93d','#a8e6cf','#6bcbff','#ffb3c1','#c3b1e1','#ffcba4','#ff9ff3','#80ffdb'];

class FWParticle {
  constructor(x, y, col) {
    this.x = x; this.y = y; this.col = col;
    const a = Math.random() * Math.PI * 2, sp = Math.random() * 4 + 1.5;
    this.vx = Math.cos(a) * sp;
    this.vy = Math.sin(a) * sp;
    this.life = 1;
    this.decay = Math.random() * 0.01 + 0.005;
    this.r = Math.random() * 3 + 1;
  }
  update() {
    this.vy += 0.04;
    this.vx *= 0.98;
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
  }
  draw() {
    fwCtx.globalAlpha = this.life;
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    fwCtx.fillStyle = this.col;
    fwCtx.fill();
    fwCtx.globalAlpha = 1;
  }
}

class FWShell {
  constructor() {
    this.x = Math.random() * fwCanvas.width * 0.6 + fwCanvas.width * 0.2;
    this.y = fwCanvas.height;
    this.vx = (Math.random() - 0.5) * 4;
    this.vy = -(Math.random() * 6 + 7);
    this.col = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
    this.trail = [];
    this.exploded = false;
  }
  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 8) this.trail.shift();
    this.x += this.vx; this.y += this.vy;
    this.vy += 0.12;
    if (this.vy >= 0) this.explode();
  }
  draw() {
    for (let i = 0; i < this.trail.length; i++) {
      fwCtx.globalAlpha = (i / this.trail.length) * 0.5;
      fwCtx.beginPath();
      fwCtx.arc(this.trail[i].x, this.trail[i].y, 2, 0, Math.PI * 2);
      fwCtx.fillStyle = this.col;
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    fwCtx.fillStyle = '#fff';
    fwCtx.fill();
  }
  explode() {
    this.exploded = true;
    const n = Math.floor(Math.random() * 70 + 90);
    for (let i = 0; i < n; i++) fwParts.push(new FWParticle(this.x, this.y, this.col));
    // 40% cơ hội nổ thành hình trái tim
    if (Math.random() < 0.4) {
      for (let t = 0; t < Math.PI * 2; t += 0.28) {
        const hx = 16 * (Math.sin(t) ** 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
        const p = new FWParticle(this.x, this.y, '#ff6b8a');
        p.vx = hx * 0.2;
        p.vy = hy * 0.2;
        fwParts.push(p);
      }
    }
  }
}

let fwParts = [], fwShells = [], fwInterval = null;

function launchFW() { fwShells.push(new FWShell()); }

function animFW() {
  requestAnimationFrame(animFW);
  fwCtx.fillStyle = 'rgba(0,0,0,0.15)';
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);
  fwShells = fwShells.filter(s => { if (!s.exploded) { s.update(); s.draw(); } return !s.exploded; });
  fwParts  = fwParts.filter(p => { p.update(); p.draw(); return p.life > 0; });
}

function startFireworks() {
  fwCanvas.style.display = 'block';
  hCanvas.style.opacity = '0.3';
  document.body.style.background = '#0a0a1a';
  for (let i = 0; i < 6; i++) setTimeout(launchFW, i * 200);
  for (let i = 0; i < 8; i++) setTimeout(launchFW, 1400 + i * 160);
  fwInterval = setInterval(() => { launchFW(); if (Math.random() < 0.4) launchFW(); }, 700);
  setTimeout(() => { clearInterval(fwInterval); fwInterval = setInterval(launchFW, 1200); }, 7000);
  animFW();
}
