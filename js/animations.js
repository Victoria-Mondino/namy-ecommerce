/* ============================================================
   ÑAMY — Animaciones GSAP
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  if (!window.gsap){ document.documentElement.classList.remove('js-loading'); return; }
  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion){ gsap.globalTimeline.timeScale(30); } // deja que corran, pero casi instantáneo

  // Red de seguridad: si por lo que sea una animación de entrada queda a mitad
  // (pestaña en segundo plano, dispositivo lento, etc.) nunca debe dejar contenido invisible.
  window.__namyRevealSafety = setTimeout(() => {
    document.querySelectorAll('.hero, .hero-copy, .hero-copy *, .hero-media, .hero-badge, .hero-stat, .page-hero, .page-hero *, .reveal, .fade-up, .success-icon, .success-screen *')
      .forEach(el => gsap.set(el, { clearProps: 'opacity,transform' }));
  }, 2600);

  // ---------- Header: sombra + fondo al hacer scroll ----------
  const navBar = document.querySelector('.nav-bar');
  if (navBar){
    ScrollTrigger.create({
      start: 'top -60',
      end: 99999,
      toggleClass: { targets: navBar, className: 'scrolled' },
    });
  }

  // ---------- Hero: entrada escalonada ----------
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  if (document.querySelector('.hero')){
    heroTl
      .from('.hero', { opacity:0, scale:.97, duration:.8 })
      .from('.hero-copy .eyebrow', { y: 16, opacity:0, duration:.5 }, '-=.35')
      .from('.hero-copy h1', { y: 30, opacity:0, duration:.7 }, '-=.3')
      .from('.hero-copy p', { y: 20, opacity:0, duration:.5 }, '-=.4')
      .from('.hero-copy .btn', { y: 20, opacity:0, duration:.5 }, '-=.3')
      .from('.hero-stat', { y: 16, opacity:0, duration:.5, stagger:.12 }, '-=.3')
      .from('.hero-media', { x: 40, opacity:0, duration:.8 }, '-=.9')
      .from('.hero-badge', { y: 20, opacity:0, scale:.8, duration:.5 }, '-=.3');
  } else if (document.querySelector('.page-hero')){
    heroTl.from('.page-hero', { opacity:0, y: 20, duration:.7 })
      .from('.page-hero *', { opacity:0, y: 14, duration:.5, stagger:.08 }, '-=.4');
  }

  // ---------- Contadores numéricos ----------
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(obj, {
        val: target, duration: 1.4, ease: 'power2.out',
        onUpdate: () => { el.textContent = (Number.isInteger(target) ? Math.round(obj.val) : obj.val.toFixed(1)) + (el.dataset.suffix || ''); }
      })
    });
  });

  // ---------- Revelado genérico al hacer scroll ----------
  document.documentElement.classList.remove('js-loading');
  const revealGroups = new Map();
  document.querySelectorAll('.reveal').forEach(el => {
    const key = el.dataset.revealGroup || el.parentElement;
    if (!revealGroups.has(key)) revealGroups.set(key, []);
    revealGroups.get(key).push(el);
  });
  revealGroups.forEach(items => {
    gsap.set(items, { opacity:0, y: 34 });
    ScrollTrigger.create({
      trigger: items[0], start: 'top 88%', once: true,
      onEnter: () => gsap.to(items, { opacity:1, y:0, duration:.7, stagger:.08, ease:'power3.out' })
    });
  });

  // Elementos sin .reveal pero que queremos animar al entrar en viewport
  gsap.utils.toArray('.fade-up').forEach(el => {
    gsap.from(el, {
      opacity:0, y: 40, duration:.8, ease:'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  // ---------- Feature / promo cards: leve tilt en hover ----------
  document.querySelectorAll('.feature-card, .product-card, .promo-card').forEach(card => {
    card.addEventListener('mouseenter', () => gsap.to(card, { y: -6, duration:.35, ease:'power2.out' }));
    card.addEventListener('mouseleave', () => gsap.to(card, { y: 0, duration:.35, ease:'power2.out' }));
  });

  // ---------- Paw decorativa: rotación sutil ----------
  gsap.utils.toArray('.paw-deco').forEach(paw => {
    gsap.to(paw, {
      rotate: 12, duration: 3, ease:'sine.inOut', yoyo:true, repeat:-1,
      transformOrigin:'50% 50%'
    });
  });

  // ---------- Marquee del footer (watermark) ----------
  const wm = document.querySelector('.footer-watermark');
  if (wm){
    ScrollTrigger.create({
      trigger: wm, start: 'top 100%', end: 'bottom top',
      onUpdate: self => { gsap.set(wm, { x: (self.progress - .5) * -80 }); }
    });
  }
});

// Quita el bloqueo anti-flash si GSAP no cargó
window.addEventListener('load', () => document.documentElement.classList.remove('js-loading'));
