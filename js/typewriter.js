// ══════════════════════════════════════════════
// 2. TYPEWRITER (Gõ chữ) & PHÁT NHẠC
// ══════════════════════════════════════════════

// ── Chỉnh nội dung lời nhắn tại đây ──
const sentences = [
  'Em à,',
  'cũng chuẩn bị đến mùa hè xanh rồi!',
  'Tối ngày hôm nay, em có muốn đi chơi với a không.',
  'Anh rất muốn đi cùng em.',
  'Không có gì tuyệt vời hơn khi được bên em,',
  'dạo bước cùng em là điều tuyệt nhất với a.',
  'Anh chỉ muốn thấy nụ cười và bước cùng bước với em,',
  'vì đó là khoảnh khắc anh mong đợi nhất. 😘',
];

const msgText = document.getElementById('msg-text');
const msgBox  = document.getElementById('msg-box');
const cursor  = document.getElementById('cursor');

let si = 0; let ci = 0; let done = false;
const TYPE_SPEED  = 60;    // tốc độ gõ (ms/ký tự)
const PAUSE_AFTER = 1400;  // dừng sau mỗi câu (ms)
const PAUSE_NEXT  = 400;   // chờ trước câu tiếp (ms)

function typeStep() {
  if (done) return;
  const sentence = sentences[si];
  ci++;
  msgText.textContent = sentence.slice(0, ci);

  if (ci >= sentence.length) {
    if (si === sentences.length - 1) {
      setTimeout(showReply, 1800);
      return;
    }
    setTimeout(() => {
      msgBox.style.transition = 'opacity 0.35s';
      msgBox.style.opacity = '0';
      setTimeout(() => {
        si++; ci = 0;
        msgText.textContent = '';
        msgBox.style.opacity = '1';
        setTimeout(typeStep, PAUSE_NEXT);
      }, 380);
    }, PAUSE_AFTER);
    return;
  }
  setTimeout(typeStep, TYPE_SPEED);
}

// ── Typewriter cho màn hình kết quả ──
const resultSentences = [
  'Anh biết em sẽ đồng ý mà...',
  'Nhắn qua anh nhé 💕',
];

function typeResult() {
  const resultInner = document.getElementById('result-inner');
  const resultEl    = document.getElementById('result-text');
  const resultCur   = document.getElementById('result-cursor');
  const btnFinal    = document.getElementById('btn-final');
  let rsi = 0, rci = 0;

  function step() {
    const sentence = resultSentences[rsi];
    rci++;

    // Các câu đã gõ xong + câu đang gõ, nối bằng <br>
    const doneLines = resultSentences.slice(0, rsi).join('<br>');
    const currentChar = sentence.slice(0, rci);
    resultEl.innerHTML = doneLines + (rsi > 0 ? '<br>' : '') + currentChar;

    if (rci >= sentence.length) {
      if (rsi === resultSentences.length - 1) {
        setTimeout(() => {
          const rect = resultInner.getBoundingClientRect();
          btnFinal.style.top = (rect.bottom + 18) + 'px';
          resultCur.style.display = 'none';
          btnFinal.style.display = 'inline-block';
        }, 600);
        return;
      }
      setTimeout(() => { rsi++; rci = 0; step(); }, 900);
      return;
    }
    setTimeout(step, TYPE_SPEED);
  }
  step();
}

function startTyping() {
  // 1. Phát nhạc nền 1
  const music1 = document.getElementById('bg-music-1');
  if (music1) {
    music1.volume = 0.6;
    music1.play().catch(e => console.log("Lỗi phát nhạc:", e));
  }

  // 2. Ẩn màn hình chào và bắt đầu chạy chữ
  const landing = document.getElementById('landing');
  landing.style.transition = 'opacity 0.4s';
  landing.style.opacity = '0';
  setTimeout(() => {
    landing.style.display = 'none';
    msgBox.style.display = 'block';
    setTimeout(typeStep, 400);
  }, 400);
}
