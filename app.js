// ============================================================
//  app.js — Interactive Web: 2022개정교육과정 총론 초등학교
//  Playful Neo-Brutalism  |  pdf.js + custom video controls
// ============================================================

/* ---------- PDF.js Setup ---------- */
const pdfjsLib = window['pdfjs-dist/build/pdf'];
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

let pdfDoc = null;
let currentPage = 1;
let totalPages = 0;
const PDF_URL = 'assets/핵심요약.pdf';

async function loadPDF() {
  try {
    const loadingTask = pdfjsLib.getDocument(PDF_URL);
    pdfDoc = await loadingTask.promise;
    totalPages = pdfDoc.numPages;
    updatePageInfo();
    buildThumbnailNav();
    await renderPage(1);
  } catch (err) {
    console.error('PDF load error:', err);
    document.getElementById('pdf-canvas-wrapper').innerHTML =
      `<div style="padding:40px;text-align:center;color:var(--ink-muted)">
        <p style="font-size:14px;">📄 PDF를 불러오는 중 오류가 발생했습니다.<br>파일 위치를 확인해 주세요.</p>
       </div>`;
  }
}

async function renderPage(num) {
  currentPage = num;
  updatePageInfo();
  updateActiveThumb(num);

  const page = await pdfDoc.getPage(num);
  const canvas = document.getElementById('pdf-canvas');
  const wrapper = document.getElementById('pdf-canvas-wrapper');
  const ctx = canvas.getContext('2d');

  const desiredWidth = wrapper.clientWidth || 720;
  const viewport = page.getViewport({ scale: 1 });
  const scale = desiredWidth / viewport.width;
  const scaledViewport = page.getViewport({ scale });

  canvas.width = scaledViewport.width;
  canvas.height = scaledViewport.height;

  await page.render({ canvasContext: ctx, viewport: scaledViewport }).promise;
}

function buildThumbnailNav() {
  const nav = document.getElementById('thumb-nav');
  nav.innerHTML = '<h4>페이지</h4>';
  const labels = [
    '표지', '비전과 역량', '핵심 개념', '교육 목표',
    '교수·학습', '평가 방향', '마무리'
  ];
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = 'thumb-btn' + (i === 1 ? ' active' : '');
    btn.dataset.page = i;
    btn.innerHTML = `<span class="thumb-num">${i}</span><span>${labels[i-1] || `페이지 ${i}`}</span>`;
    btn.addEventListener('click', () => renderPage(i));
    nav.appendChild(btn);
  }
}

function updateActiveThumb(num) {
  document.querySelectorAll('.thumb-btn').forEach(b => {
    b.classList.toggle('active', parseInt(b.dataset.page) === num);
  });
}

function updatePageInfo() {
  const el = document.getElementById('page-info');
  if (el) el.textContent = `${currentPage} / ${totalPages}`;
}

document.getElementById('prev-page')?.addEventListener('click', () => {
  if (currentPage > 1) renderPage(currentPage - 1);
});

document.getElementById('next-page')?.addEventListener('click', () => {
  if (currentPage < totalPages) renderPage(currentPage + 1);
});

/* ---------- Video Controls ---------- */
const video = document.getElementById('main-video');
const overlay = document.getElementById('video-overlay');
const playPauseBtn = document.getElementById('play-pause');
const progressFill = document.getElementById('progress-fill');
const progressTrack = document.getElementById('progress-track');
const timeLabel = document.getElementById('time-label');
const muteBtn = document.getElementById('mute-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

overlay?.addEventListener('click', () => {
  video.play();
  overlay.classList.add('hidden');
});

video?.addEventListener('play', () => {
  overlay?.classList.add('hidden');
  if (playPauseBtn) playPauseBtn.textContent = '⏸';
});

video?.addEventListener('pause', () => {
  if (playPauseBtn) playPauseBtn.textContent = '▶';
});

video?.addEventListener('timeupdate', () => {
  if (!video.duration) return;
  const pct = (video.currentTime / video.duration) * 100;
  if (progressFill) progressFill.style.width = pct + '%';
  if (timeLabel) timeLabel.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
});

video?.addEventListener('ended', () => {
  overlay?.classList.remove('hidden');
  if (playPauseBtn) playPauseBtn.textContent = '▶';
});

playPauseBtn?.addEventListener('click', () => {
  if (video.paused) { video.play(); } else { video.pause(); }
});

muteBtn?.addEventListener('click', () => {
  video.muted = !video.muted;
  muteBtn.textContent = video.muted ? '🔇' : '🔊';
});

fullscreenBtn?.addEventListener('click', () => {
  if (video.requestFullscreen) video.requestFullscreen();
  else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
});

progressTrack?.addEventListener('click', (e) => {
  const rect = progressTrack.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  video.currentTime = pct * video.duration;
});

/* ---------- Tabs ---------- */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    const group = btn.closest('.tab-group');
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    group.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    group.querySelector(`.tab-panel[data-panel="${target}"]`)?.classList.add('active');
  });
});

/* ---------- Scroll Reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // animate progress bars inside
      entry.target.querySelectorAll('.p-fill[data-width]').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.width; }, 200);
      });
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ---------- Progress Bar Trigger (top-level) ---------- */
const topBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.p-fill[data-width]').forEach((bar, i) => {
        setTimeout(() => { bar.style.width = bar.dataset.width; }, 200 + i * 150);
      });
      topBarObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.progress-section').forEach(el => topBarObserver.observe(el));

/* ---------- Back to Top ---------- */
const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  btt?.classList.toggle('visible', window.scrollY > 400);
});

/* ---------- Navbar active link ---------- */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ---------- KPI Counter Animation ---------- */
function animateCount(el, end, suffix = '', duration = 1200) {
  const start = 0;
  const startTime = performance.now();
  const update = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + (end - start) * ease) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const kpiObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-count]').forEach(el => {
        const end = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        animateCount(el, end, suffix);
      });
      kpiObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.kpi-row').forEach(el => kpiObserver.observe(el));

/* ---------- Init ---------- */
window.addEventListener('DOMContentLoaded', () => {
  loadPDF();
});
