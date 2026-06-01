// ══════════════════════════════════════════════
// 1. TIM RƠI NỀN
// ══════════════════════════════════════════════
const hCanvas = document.getElementById('hearts-canvas');
const hCtx = hCanvas.getContext('2d');

function resizeH() {
  hCanvas.width = window.innerWidth;
  hCanvas.height = window.innerHeight;
}
resizeH();
window.addEventListener('resize', resizeH);

const heartCanvases = [];
const colorPairs = [
  ['#ffc2d1', '#ff7096'],
  ['#ff99ac', '#ff4d6d'],
  ['#ff7096', '#c9184a']
];
const blurLevels = [0, 2, 4];

colorPairs.forEach(colors => {
  blurLevels.forEach(blur => {
    const c = document.createElement('canvas');
    c.width = 80; c.height = 80;
    const ctx = c.getContext('2d');
    if (blur > 0) ctx.filter = `blur(${blur}px)`;
    ctx.translate(40, 35);
    ctx.scale(1.8, 1.8);
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.bezierCurveTo(0, -2, -8, -6, -12, -2);
    ctx.bezierCurveTo(-16, 2, -10, 10, 0, 16);
    ctx.bezierCurveTo(10, 10, 16, 2, 12, -2);
    ctx.bezierCurveTo(8, -6, 0, -2, 0, 3);
    ctx.closePath();
    const grad = ctx.createLinearGradient(-12, -6, 12, 16);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(1, colors[1]);
    ctx.fillStyle = grad;
    ctx.fill();
    heartCanvases.push(c);
  });
});

const hearts = [];
const NUM_HEARTS = 90;

for (let i = 0; i < NUM_HEARTS; i++) {
  hearts.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight * 1.5 - window.innerHeight * 0.3,
    size: Math.random() * 1.2 + 0.4,
    speed: Math.random() * 2.5 + 1.2,
    drift: (Math.random() - 0.5) * 0.8,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.03,
    img: heartCanvases[Math.floor(Math.random() * heartCanvases.length)],
    alpha: Math.random() * 0.6 + 0.2,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: Math.random() * 0.04 + 0.015,
  });
}

function animHearts() {
  hCtx.clearRect(0, 0, hCanvas.width, hCanvas.height);
  const W = hCanvas.width, H = hCanvas.height;
  for (const h of hearts) {
    h.y += h.speed;
    h.wobble += h.wobbleSpeed;
    h.x += Math.sin(h.wobble) * 1.5 + h.drift;
    h.rot += h.rotSpeed;
    if (h.y > H + 60) {
      h.y = -60;
      h.x = Math.random() * W;
    }
    hCtx.save();
    hCtx.translate(h.x, h.y);
    hCtx.rotate(h.rot);
    hCtx.globalAlpha = h.alpha;
    hCtx.scale(h.size, h.size);
    hCtx.drawImage(h.img, -40, -40);
    hCtx.restore();
  }
  requestAnimationFrame(animHearts);
}
animHearts();
