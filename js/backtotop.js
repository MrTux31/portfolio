export function initBackToTop() {
  if (document.getElementById('back-to-top')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'back-to-top';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Remonter en haut de la page');
  btn.title = 'Remonter en haut';
  btn.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5.5 11.5L12 5l6.5 6.5"/></svg>';
  document.body.appendChild(btn);

  let ticking = false;
  const footer = document.querySelector('.site-footer');
  const toggle = () => {
    // Le bouton s’efface dès que le pied de page entre dans la fenêtre pour ne jamais le masquer.
    const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
    btn.classList.toggle('is-visible', window.scrollY > 420 && footerTop >= window.innerHeight - 2);
    ticking = false;
  };
  const requestToggle = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(toggle);
    }
  };
  addEventListener('scroll', requestToggle, { passive: true });
  addEventListener('resize', requestToggle, { passive: true });
  toggle();

  let token = 0;
  const cancel = () => {
    token += 1;
  };
  addEventListener('wheel', cancel, { passive: true });
  addEventListener('touchstart', cancel, { passive: true });

  btn.addEventListener('click', () => {
    btn.classList.remove('is-surfing');
    void btn.offsetWidth;
    btn.classList.add('is-surfing');
    for (let i = 0; i < 2; i++) {
      const ring = document.createElement('span');
      ring.className = 'btt-ripple';
      btn.appendChild(ring);
      setTimeout(() => ring.remove(), 950);
    }
    setTimeout(() => btn.classList.remove('is-surfing'), 720);
    scrollHome();
  });

  function scrollHome() {
    const start = window.scrollY || document.documentElement.scrollTop || 0;
    if (start <= 0) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      window.scrollTo(0, 0);
      return;
    }
    const mine = ++token;
    const dur = Math.min(820, Math.max(460, start * 0.2));
    const t0 = performance.now();
    // Accélération franche puis décélération douce, avec une légère ondulation en fin de course (effet vague).
    const ease = (t) => {
      const base = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const wave = Math.sin(t * Math.PI * 4) * Math.sin(t * Math.PI) * (1 - t) * 0.05;
      return Math.min(1, Math.max(0, base + wave));
    };
    const step = (now) => {
      if (mine !== token) return;
      const t = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, Math.round(start * (1 - ease(t))));
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        window.scrollTo(0, 0);
        if (document.activeElement === btn) {
          const brand = document.querySelector('.brand');
          if (brand) brand.focus({ preventScroll: true });
        }
      }
    };
    requestAnimationFrame(step);
  }
}
