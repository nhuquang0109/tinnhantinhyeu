// ══════════════════════════════════════════════
// 5. TRÁI TIM BAY LÊN KHI ẤN OK
// ══════════════════════════════════════════════

// Thêm animation vào <head> một lần duy nhất
const riseStyle = document.createElement('style');
riseStyle.textContent = `@keyframes riseHeart{
  0%  { opacity:1; transform:translateY(0) scale(1); }
  100%{ opacity:0; transform:translateY(-250px) scale(0.3) rotate(25deg); }
}`;
document.head.appendChild(riseStyle);

function spawnFloatingHearts() {
  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      const size = Math.random() * 20 + 20;
      h.style.cssText = `
        position:fixed;
        z-index:999;
        pointer-events:none;
        width:${size}px;
        height:${size}px;
        left:${Math.random() * 80 + 10}%;
        bottom:80px;
        animation:riseHeart 3s ease-out forwards;
      `;
      h.innerHTML = `<svg viewBox="0 0 32 32" width="100%" height="100%">
        <path d="M16 28 C16 28 4 18 4 10 C4 5 9 3 12 6 C14 8 16 11 16 11
                 C16 11 18 8 20 6 C23 3 28 5 28 10 C28 18 16 28 16 28 Z"
              fill="#ff4d6d"/>
      </svg>`;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 3200);
    }, i * 140);
  }
}
