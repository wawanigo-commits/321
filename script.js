/* ============================================
   SKS SPACES — script.js
   ============================================ */

// ====== LOADER ======
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    triggerHeroAnimations();
  }, 2000);
});

function triggerHeroAnimations() {
  document.querySelectorAll('#hero .reveal-fade, #hero .reveal-up, #hero .reveal-right').forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), i * 150);
  });
  startCounters();
}

// ====== NAVBAR ======
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ====== HAMBURGER ======
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

// ====== HERO CANVAS (particle lines) ======
(function() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.r = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,87,255,${this.alpha})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 60 }, () => new Particle());
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,87,255,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => { resize(); });
  init();
  animate();
})();

// ====== SCROLL REVEAL ======
const revealEls = document.querySelectorAll('.reveal-fade, .reveal-up, .reveal-card, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('revealed'), delay);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => {
  if (!el.closest('#hero')) revealObserver.observe(el);
});

// ====== STAT COUNTERS ======
function startCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      el.textContent = Math.floor(current);
    }, 16);
  });
}

// ====== ARCHITECTURE TOOLTIP ======
const tooltip = document.getElementById('archTooltip');
document.querySelectorAll('.arch-node').forEach(node => {
  node.addEventListener('mouseenter', (e) => {
    const info = node.dataset.info;
    if (!info) return;
    tooltip.textContent = info;
    tooltip.classList.add('visible');
    positionTooltip(e);
  });
  node.addEventListener('mousemove', positionTooltip);
  node.addEventListener('mouseleave', () => tooltip.classList.remove('visible'));
});
function positionTooltip(e) {
  tooltip.style.left = (e.clientX + 14) + 'px';
  tooltip.style.top = (e.clientY - 14) + 'px';
}

// ====== SCENARIO MODALS ======
const modalData = {
  office: {
    icon: '🏢',
    title: '辦公室 / 大樓',
    desc: '為現代辦公環境量身打造的智慧保全方案，整合門禁管理、影像監控與夜間自動保全，讓管理者輕鬆掌握每個角落的安全動態。',
    features: ['分區獨立保全管理', 'APP 遠端啟 / 解保全', '影像即時查看與錄影', '人形偵測 AI 警報', '訪客門禁紀錄', '緊急求救一鍵通報']
  },
  factory: {
    icon: '🏭',
    title: '工廠',
    desc: '工廠環境需要全天候監控與周界防護。SPACES 提供 IP66 防水等級設備，可承受惡劣環境，搭配火災、濃煙感測器確保安全。',
    features: ['IP66 防水防塵攝影機', '周界入侵偵測', '火災 / 濃煙早期預警', '遠控鐵捲門開啟', '設備運轉監控', '工安事故緊急通報']
  },
  mall: {
    icon: '🛍️',
    title: '商場',
    desc: '商場人流複雜，需要高效能的監控與防盜系統。SPACES 整合多路高畫質攝影機與人形偵測，協助商場管理人員即時掌握安全狀態。',
    features: ['多路攝影機同時監控', '人形偵測防盜預警', '緊急廣播整合', '收銀區重點監控', '雲端影像 30 天保存', '夜間自動保全啟動']
  },
  home: {
    icon: '🏠',
    title: '住家',
    desc: '為家庭提供貼心的智慧安全守護，讓您無論身在何處都能放心。門窗感應器、夜視攝影機與 APP 即時通知，守護全家人的安全。',
    features: ['門窗開閉即時感應', '室內外攝影機夜視', 'APP 遠端查看影像', '獨居長輩關懷監控', '快遞 / 訪客門口錄影', '雙向語音即時對話']
  }
};

const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');

function openModal(scene) {
  const data = modalData[scene];
  if (!data) return;
  modalContent.innerHTML = `
    <div class="modal-icon">${data.icon}</div>
    <h3 class="modal-title">${data.title}</h3>
    <p class="modal-desc">${data.desc}</p>
    <ul class="modal-features">
      ${data.features.map(f => `<li>${f}</li>`).join('')}
    </ul>
    <a href="#contact" class="btn-primary" onclick="closeModal()" style="display:inline-flex;margin-top:.5rem">
      <span>預約諮詢</span>
    </a>
  `;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ====== CONSULT MODAL ======
const consultModal = document.getElementById('consultModal');
document.getElementById('consultBtn').addEventListener('click', (e) => {
  e.preventDefault();
  consultModal.classList.add('open');
  document.body.style.overflow = 'hidden';
});
function closeConsult() {
  consultModal.classList.remove('open');
  document.body.style.overflow = '';
}
function handleConsult(e) {
  e.preventDefault();
  closeConsult();
  showToast('✓ 預約成功！顧問將盡快聯繫您');
}

// ====== PRODUCT TABS ======
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.product-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
  });
});

// ====== FAQ ======
document.querySelectorAll('.faq-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const ftab = tab.dataset.ftab;
    document.querySelectorAll('.faq-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.faq-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('ftab-' + ftab).classList.add('active');
  });
});

document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ====== CONTACT FORM ======
function handleSubmit(e) {
  e.preventDefault();
  showToast('✓ 申請已送出！顧問將於一個工作天內聯繫您');
  e.target.reset();
}

// ====== TOAST ======
function showToast(msg, duration = 3500) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ====== SMOOTH SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ====== PARALLAX ======
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const orbs = document.querySelectorAll('.orb');
  orbs.forEach((orb, i) => {
    const speed = 0.1 + i * 0.05;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

// ====== HOVER GLOW on navbar when dark ======
document.querySelectorAll('.arch-node, .arch-svc-card, .feat-card').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', x + 'px');
    el.style.setProperty('--my', y + 'px');
  });
});

// ====== KEYBOARD ======
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeConsult();
  }
});

console.log('%c SKS SPACES ', 'background:#0057FF;color:white;font-size:16px;padding:4px 8px;border-radius:4px;', '\nIntelligent Technology That Simplifies Your World');
