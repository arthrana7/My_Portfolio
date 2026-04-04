/* ============================================================
   HAPPY BIRTHDAY WEBSITE — script.js
   ============================================================ */

/* ===== FLOATING HEARTS ===== */
(function spawnHearts() {
  const container = document.getElementById('hearts-bg');
  const emojis = ['🩷', '💕', '💗', '💖', '🌸', '✨', '💝', '🎀'];
  for (let i = 0; i < 25; i++) {
    const el = document.createElement('div');
    el.className = 'heart-float';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left              = Math.random() * 100 + 'vw';
    el.style.animationDelay    = Math.random() * 8 + 's';
    el.style.animationDuration = (6 + Math.random() * 8) + 's';
    el.style.fontSize          = (1 + Math.random() * 1.5) + 'rem';
    container.appendChild(el);
  }
})();

/* ===== COUNTDOWN ===== */
// 🔧 CHANGE THIS DATE to the actual birthday!
const birthday = new Date();
birthday.setDate(birthday.getDate() );
birthday.setHours(0, 0, 0, 0);

function updateCountdown() {
  const diff = birthday - new Date();
  const pad  = n => String(Math.max(0, n)).padStart(2, '0');

  if (diff <= 0) {
    ['days','hours','mins','secs'].forEach(id =>
      document.getElementById('cd-' + id).textContent = '00'
    );
  } else {
    document.getElementById('cd-days').textContent  = pad(Math.floor(diff / 86400000));
    document.getElementById('cd-hours').textContent = pad(Math.floor((diff % 86400000) / 3600000));
    document.getElementById('cd-mins').textContent  = pad(Math.floor((diff % 3600000)  / 60000));
    document.getElementById('cd-secs').textContent  = pad(Math.floor((diff % 60000)    / 1000));
  }
  // Always show the enter button
  document.getElementById('enter-btn').classList.add('show');
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ===== SECTION NAVIGATION ===== */
const SECTIONS = [
  'countdown-section',
  'gift-section',
  'photos-section',
  'cake-section',
  'wishes-section',
  'final-section',
];
let currentSection = 0;

function goToSection(idx) {
  document.getElementById(SECTIONS[currentSection]).classList.remove('active');
  document.querySelectorAll('.nav-dot')[currentSection].classList.remove('active');
  currentSection = idx;
  document.getElementById(SECTIONS[currentSection]).classList.add('active');
  document.querySelectorAll('.nav-dot')[currentSection].classList.add('active');
  window.scrollTo(0, 0);
  if (idx === 5) launchFireworks();
}

/* ===== GIFT OPENING ===== */
let giftOpened = false;

function openGift() {
  if (giftOpened) return;
  giftOpened = true;

  const wrapper = document.getElementById('gift-wrapper');
  wrapper.style.animation  = 'none';
  wrapper.style.transform  = 'scale(1.2)';

  // Confetti burst
  for (let i = 0; i < 20; i++) {
    setTimeout(() => spawnConfetti(wrapper), i * 60);
  }

  setTimeout(() => {
    wrapper.style.transition = 'all 0.5s';
    wrapper.style.transform  = 'scale(0)';
    wrapper.style.opacity    = '0';
    document.getElementById('gift-message').style.display = 'block';
  }, 800);
}

function spawnConfetti(parent) {
  const emojis = ['🎊', '✨', '🌸', '💕', '🎀'];
  const el = document.createElement('div');
  el.className = 'gift-confetti';
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left      = (Math.random() * 200 - 50) + 'px';
  el.style.top       = (Math.random() * 100 - 150) + 'px';
  el.style.animation = 'fireworkBurst 1s ease-out forwards';
  el.style.setProperty('--tx', (Math.random() * 200 - 100) + 'px');
  el.style.setProperty('--ty', (Math.random() * 200 - 100) + 'px');
  parent.parentElement.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

/* ===== POLAROID PHOTOS ===== */
// 🔧 REPLACE emoji with real <img> tags pointing to your photos!
const photoData = [
  { emoji: '🌸', caption: 'First Date'         },
  { emoji: '🌅', caption: 'Sunset Together'     },
  { emoji: '🎉', caption: 'Celebrating Us'      },
  { emoji: '☕', caption: 'Morning Coffees'     },
  { emoji: '🌙', caption: 'Late Night Talks'    },
  { emoji: '💃', caption: 'Dancing Together'    },
  { emoji: '🏖️', caption: 'Our Getaway'         },
  { emoji: '🍕', caption: 'Pizza Nights'        },
];

const gradients = [
  '#FFB6C1, #FF69B4', '#FF69B4, #FF1493', '#FFD1DC, #FFB6C1',
  '#FF1493, #C71585', '#FFC0CB, #FF69B4', '#FF69B4, #FFB6C1',
  '#C71585, #FF1493', '#FFB6C1, #FFC0CB',
];

const grid = document.getElementById('polaroid-grid');
photoData.forEach((p, i) => {
  const div = document.createElement('div');
  div.className = 'polaroid';
  div.innerHTML = `
    <div class="polaroid-tape"></div>
    <div class="polaroid-img" style="background: linear-gradient(135deg, ${gradients[i % gradients.length]});">
      ${p.emoji}
    </div>
    <div class="polaroid-caption">${p.caption}</div>
  `;
  div.addEventListener('mouseenter', () => spawnSparkles(div));
  grid.appendChild(div);
});

function spawnSparkles(el) {
  const emojis = ['✨', '💕', '🌸', '⭐'];
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const s = document.createElement('div');
      s.className   = 'sparkle';
      s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      s.style.left  = Math.random() * 100 + '%';
      s.style.top   = Math.random() * 100 + '%';
      el.appendChild(s);
      setTimeout(() => s.remove(), 1500);
    }, i * 100);
  }
}

/* ===== CAKE SLASH GAME ===== */
const canvas     = document.getElementById('cake-canvas');
const ctx        = canvas.getContext('2d');
let slashes      = [];
let sliceCount   = 0;
let isSlashing   = false;
let currentPath  = [];

/* --- Draw the cake --- */
function drawCake() {
  const cx = canvas.width  / 2;
  const cy = canvas.height / 2 + 20;

  // Plate
  ctx.beginPath();
  ctx.ellipse(cx, cy + 90, 140, 25, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fill();

  // Bottom layer body
  const g1 = ctx.createLinearGradient(0, cy + 40, 0, cy + 90);
  g1.addColorStop(0, '#FF1493');
  g1.addColorStop(1, '#C71585');
  ctx.beginPath(); ctx.rect(cx - 120, cy - 20, 240, 60);
  ctx.fillStyle = g1; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy + 40, 120, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = g1; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy - 20, 120, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FF1493'; ctx.fill();

  // Middle layer body
  const g2 = ctx.createLinearGradient(0, cy - 50, 0, cy - 20);
  g2.addColorStop(0, '#FF69B4');
  g2.addColorStop(1, '#FF1493');
  ctx.beginPath(); ctx.rect(cx - 95, cy - 95, 190, 45);
  ctx.fillStyle = g2; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy - 50, 95, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = g2; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy - 95, 95, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FF69B4'; ctx.fill();

  // Top layer body
  const g3 = ctx.createLinearGradient(0, cy - 130, 0, cy - 95);
  g3.addColorStop(0, '#FFB6C1');
  g3.addColorStop(1, '#FF69B4');
  ctx.beginPath(); ctx.rect(cx - 65, cy - 160, 130, 35);
  ctx.fillStyle = g3; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy - 130, 65, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = g3; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy - 160, 65, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFB6C1'; ctx.fill();

  // Frosting drips
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.ellipse(cx - 110 + i * 28, cy - 18, 8, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Candles
  [cx - 40, cx, cx + 40].forEach(x => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 4, cy - 185, 8, 25);
    ctx.beginPath(); ctx.arc(x, cy - 187, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD700'; ctx.fill();
    // Flame
    ctx.beginPath(); ctx.ellipse(x, cy - 198, 4, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FF6B00'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, cy - 200, 2, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD700'; ctx.fill();
  });

  // Dot decorations
  const decoColors = ['#FF1493', '#FF69B4', '#FFB6C1', '#C71585', '#FF0080'];
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.arc(cx - 100 + i * 15, cy + 10, 5, 0, Math.PI * 2);
    ctx.fillStyle = decoColors[i % decoColors.length];
    ctx.fill();
  }

  // Label
  ctx.fillStyle  = 'white';
  ctx.font       = 'bold 16px "Great Vibes", cursive';
  ctx.textAlign  = 'center';
  ctx.fillText('Happy Birthday!', cx, cy + 10);
}

/* --- Redraw everything --- */
function redraw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawCake();

  // Draw saved slashes (faded)
  slashes.forEach(path => {
    if (path.length < 2) return;
    ctx.beginPath(); ctx.moveTo(path[0].x, path[0].y);
    path.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle  = 'rgba(255,255,255,0.6)';
    ctx.lineWidth    = 3;
    ctx.lineCap      = 'round';
    ctx.lineJoin     = 'round';
    ctx.shadowColor  = 'rgba(255,255,255,0.5)';
    ctx.shadowBlur   = 6;
    ctx.stroke();
    ctx.shadowBlur   = 0;
  });

  // Draw active slash
  if (currentPath.length > 1) {
    ctx.beginPath(); ctx.moveTo(currentPath[0].x, currentPath[0].y);
    currentPath.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = 'white';
    ctx.lineWidth   = 5;
    ctx.lineCap     = 'round';
    ctx.lineJoin    = 'round';
    ctx.shadowColor = 'white';
    ctx.shadowBlur  = 15;
    ctx.stroke();
    ctx.shadowBlur  = 0;
  }
}

drawCake();

/* --- Input helpers --- */
function getPos(e) {
  const rect   = canvas.getBoundingClientRect();
  const scaleX = canvas.width  / rect.width;
  const scaleY = canvas.height / rect.height;
  const src    = e.touches ? e.touches[0] : e;
  return {
    x: (src.clientX - rect.left) * scaleX,
    y: (src.clientY - rect.top)  * scaleY,
  };
}

/* --- Mouse events --- */
canvas.addEventListener('mousedown',  e => { isSlashing = true; currentPath = [getPos(e)]; });
canvas.addEventListener('mousemove',  e => { if (!isSlashing) return; currentPath.push(getPos(e)); redraw(); });
canvas.addEventListener('mouseup',    finishSlash);
canvas.addEventListener('mouseleave', finishSlash);

/* --- Touch events --- */
canvas.addEventListener('touchstart', e => { e.preventDefault(); isSlashing = true; currentPath = [getPos(e)]; }, { passive: false });
canvas.addEventListener('touchmove',  e => { e.preventDefault(); if (!isSlashing) return; currentPath.push(getPos(e)); redraw(); }, { passive: false });
canvas.addEventListener('touchend',   finishSlash);

function finishSlash() {
  if (!isSlashing || currentPath.length < 5) {
    isSlashing = false; currentPath = []; return;
  }
  isSlashing = false;
  slashes.push([...currentPath]);
  currentPath = [];
  sliceCount++;
  document.getElementById('slice-num').textContent = sliceCount;
  redraw();
  spawnSlashParticles();

  if (sliceCount >= 3) {
    const btn = document.getElementById('cake-next-btn');
    btn.style.display   = 'inline-block';
    btn.style.animation = 'btnPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  }

  // Fade out old slashes after 2 s
  setTimeout(() => { if (slashes.length > 0) { slashes.shift(); redraw(); } }, 2000);
}

function spawnSlashParticles() {
  const rect    = canvas.getBoundingClientRect();
  const cx      = rect.left + rect.width  / 2;
  const cy      = rect.top  + rect.height / 2;
  const emojis  = ['✨', '💫', '⭐', '🌸', '💕'];

  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.className   = 'firework';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left  = (cx + Math.random() * 100 - 50) + 'px';
    el.style.top   = (cy + Math.random() * 100 - 50) + 'px';
    el.style.setProperty('--tx', (Math.random() * 160 - 80) + 'px');
    el.style.setProperty('--ty', (Math.random() * 160 - 80) + 'px');
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

/* ===== FIREWORKS (final section) ===== */
function launchFireworks() {
  const emojis = ['🎉', '🎊', '✨', '🌟', '💕', '🎀', '🌸', '💫'];
  for (let wave = 0; wave < 5; wave++) {
    setTimeout(() => {
      for (let i = 0; i < 12; i++) {
        const el = document.createElement('div');
        el.className   = 'firework';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left  = Math.random() * window.innerWidth  + 'px';
        el.style.top   = Math.random() * window.innerHeight + 'px';
        el.style.setProperty('--tx', (Math.random() * 300 - 150) + 'px');
        el.style.setProperty('--ty', (Math.random() * 300 - 150) + 'px');
        el.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1200);
      }
    }, wave * 400);
  }
}

/* ===== SPARKLE ON CLICK ===== */
document.addEventListener('click', e => {
  const emojis = ['✨', '💕', '🌸'];
  const s = document.createElement('div');
  s.className        = 'sparkle';
  s.textContent      = emojis[Math.floor(Math.random() * emojis.length)];
  s.style.position   = 'fixed';
  s.style.left       = e.clientX + 'px';
  s.style.top        = e.clientY + 'px';
  s.style.pointerEvents = 'none';
  s.style.zIndex     = '9999';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1500);
});
