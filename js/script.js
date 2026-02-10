/* ═══ OnlyBordados — Production JS ═══ */
document.addEventListener('DOMContentLoaded', () => {

  /* ─── Navbar scroll ─── */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => navbar?.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─── Hamburger ─── */
  const ham = document.querySelector('.hamburger');
  const mob = document.querySelector('.mobile-menu');
  ham?.addEventListener('click', () => {
    ham.classList.toggle('active');
    mob.classList.toggle('active');
    document.body.style.overflow = mob.classList.contains('active') ? 'hidden' : '';
  });
  mob?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    ham.classList.remove('active');
    mob.classList.remove('active');
    document.body.style.overflow = '';
  }));

  /* ─── Rotating hero text ─── */
  const texts = ['Personalizamos sus ideas', 'Bordados según las tendencias de la moda'];
  let idx = 0;
  const el = document.getElementById('rotating-text');
  if (el) {
    setInterval(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        idx = (idx + 1) % texts.length;
        el.textContent = texts[idx];
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 400);
    }, 4000);
  }

  /* ─── Counter animation ─── */
  const counters = document.querySelectorAll('[data-counter]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.counter);
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();
      const animate = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(ease * target) + suffix;
        if (p < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.3 });
  counters.forEach(c => counterObs.observe(c));

  /* ─── Gallery carousel engine ─── */
  function initCarousel(trackId, speed, direction) {
    const track = document.getElementById(trackId);
    if (!track || !track.children.length) return;
    track.innerHTML += track.innerHTML;
    let pos = 0;
    let paused = false;
    const step = () => {
      if (!paused) {
        pos += direction * speed;
        const half = track.scrollWidth / 2;
        if (direction > 0 && pos >= half) pos -= half;
        if (direction < 0 && Math.abs(pos) >= half) pos += half;
        track.style.transform = `translateX(${-pos}px)`;
      }
      requestAnimationFrame(step);
    };
    track.addEventListener('mouseenter', () => paused = true);
    track.addEventListener('mouseleave', () => paused = false);
    track.addEventListener('touchstart', () => paused = true, { passive: true });
    track.addEventListener('touchend', () => setTimeout(() => paused = false, 2000));
    requestAnimationFrame(step);
  }
  initCarousel('gallery-track-1', 0.5, 1);
  initCarousel('gallery-track-2', 0.4, -1);
  initCarousel('gallery-track-3', 0.35, 1);

  /* ─── FAQ Accordion ─── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
});

/* ─── Lightbox ─── */
function openLightbox(src, label) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-label').textContent = label || '';
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}
document.getElementById('lightbox')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget || e.target.classList.contains('lightbox-close'))
    closeLightbox();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });