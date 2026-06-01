// ══════════════════════════════════════════════
// 3. HIỆN NÚT PHẢN HỒI VÀ LOGIC CHẠY TRỐN
// ══════════════════════════════════════════════

function showReply() {
  done = true;
  cursor.style.display = 'none';
  msgBox.style.display = 'none';
  document.getElementById('reply-box').style.display = 'block';
}

const btnMaybe = document.getElementById('btn-run');
let maybeTimes = 0;

// ── Chỉnh các câu trêu tại đây ──
const maybeLines = [
  'Đừng hòng bấm được! 😜',
  'Thôi nào em... 🥺',
  'Hậu xinh gái ơiiiiii! 😘',
  'Em có biết anh thích em đến mức nào không? 🥰',
  'Pháo hoa đẹp lắm mà! 🎆',
  'Anh mua trà sữa cho nha 🧋',
  'Em xem lại đi 😢',
  'Bấm nút kia kìa! 👉',
  'Đi mà Hậu ơiiiiii! 🥺'
];

function makeItRun() {
  btnMaybe.textContent = maybeLines[maybeTimes % maybeLines.length];
  maybeTimes++;

  if (btnMaybe.parentNode !== document.body) {
    document.body.appendChild(btnMaybe);
  }

  const rect = btnMaybe.getBoundingClientRect();
  const padding = 20;

  const maxX = window.innerWidth - rect.width - padding;
  const maxY = window.innerHeight - rect.height - padding;

  const randomX = Math.max(padding, Math.random() * maxX);
  const randomY = Math.max(padding, Math.random() * maxY);

  btnMaybe.classList.add('running');
  btnMaybe.style.position = 'fixed';
  btnMaybe.style.left = randomX + 'px';
  btnMaybe.style.top = randomY + 'px';
  btnMaybe.style.zIndex = '9999';
  btnMaybe.style.transform = 'none';
}

btnMaybe.addEventListener('mouseover', makeItRun);
btnMaybe.addEventListener('touchstart', function(e) {
  e.preventDefault();
  makeItRun();
}, { passive: false });
btnMaybe.addEventListener('click', function(e) {
  e.preventDefault();
  makeItRun();
});

// ── Xử lý nút "Ok anh" ──
function onOK() {
  // 1. Tắt nhạc 1, bật nhạc 2
  const music1 = document.getElementById('bg-music-1');
  const music2 = document.getElementById('bg-music-2');
  if (music1) music1.pause();
  if (music2) {
    music2.volume = 0.8;
    music2.play().catch(e => console.log("Lỗi phát nhạc 2:", e));
  }

  // 2. Chuyển cảnh
  document.getElementById('reply-box').style.display = 'none';
  document.getElementById('result-box').style.display = 'block';
  btnMaybe.style.display = 'none';
  startFireworks();
  spawnFloatingHearts();
  setTimeout(typeResult, 400);
}
