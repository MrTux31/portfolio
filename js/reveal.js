let tracked = [],
  rafId = null;
const clamp01 = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v),
  easeOutQuad = (t) => 1 - (1 - t) * (1 - t);
function getLayoutTop(el) {
  let y = 0,
    c = el;
  while (c) {
    y += c.offsetTop;
    c = c.offsetParent;
  }
  return y;
}
function cachePositions() {
  for (let i = 0; i < tracked.length; i++) {
    const e = tracked[i];
    if (e.el.isConnected) e.docTop = getLayoutTop(e.el) - (e.shift || 0);
  }
}
function renderScrollFrames() {
  rafId = null;
  const vh = innerHeight || document.documentElement.clientHeight,
    sy = scrollY || pageYOffset || 0,
    range = Math.max(vh * 0.42, 280);
  for (let i = 0; i < tracked.length; i++) {
    const en = tracked[i],
      el = en.el;
    if (!el.isConnected || el.style.display === 'none') continue;
    const p = clamp01((sy + vh * 0.94 - en.docTop) / range),
      e = easeOutQuad(p);
    if (p >= 0.995) {
      el.classList.add('is-visible');
      el.style.opacity = '';
      el.style.transform = '';
    } else {
      el.classList.remove('is-visible');
      el.style.opacity = Math.pow(e, 1.35).toFixed(3);
      const inv = 1 - e;
      if (en.kind === 'exp-odd')
        el.style.transform = `translate3d(${(-inv * 72).toFixed(1)}px,${(inv * 52).toFixed(1)}px,0) rotate(${(-inv * 3).toFixed(2)}deg) scale(${(0.84 + e * 0.16).toFixed(3)})`;
      else if (en.kind === 'exp-even')
        el.style.transform = `translate3d(${(inv * 72).toFixed(1)}px,${(inv * 52).toFixed(1)}px,0) rotate(${(inv * 3).toFixed(2)}deg) scale(${(0.84 + e * 0.16).toFixed(3)})`;
      else if (en.isHeader)
        el.style.transform = `translate3d(0,${(inv * 56).toFixed(1)}px,0) scale(${(0.88 + e * 0.12).toFixed(3)})`;
      else
        el.style.transform = `translate3d(0,${(inv * 68).toFixed(1)}px,0) scale(${(0.84 + e * 0.16).toFixed(3)})`;
    }
  }
}
function scheduleRender() {
  if (rafId === null) rafId = requestAnimationFrame(renderScrollFrames);
}
function classifyElement(el, idx) {
  return el.classList.contains('exp-card') ? (idx % 2 === 0 ? 'exp-odd' : 'exp-even') : 'default';
}
function initMouseReactiveBackground() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const heroBg = document.querySelector('.hero-bg'),
    root = document.documentElement;
  let tx = 0,
    ty = 0,
    cx = 0,
    cy = 0,
    mr = null;
  const tick = () => {
    cx += (tx - cx) * 0.13;
    cy += (ty - cy) * 0.13;
    if (heroBg)
      heroBg.style.transform = `translate3d(${(cx * 76).toFixed(2)}px,${(cy * 54).toFixed(2)}px,0) scale(1.14)`;
    root.style.setProperty('--mx', cx.toFixed(3));
    root.style.setProperty('--my', cy.toFixed(3));
    mr =
      Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : null;
  };
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = (e.clientX / (innerWidth || 1) - 0.5) * 2;
      ty = (e.clientY / (innerHeight || 1) - 0.5) * 2;
      if (mr === null) mr = requestAnimationFrame(tick);
    },
    { passive: true },
  );
}
function initBentoTilt() {
  document.querySelectorAll('.bento-card').forEach((c) => {
    const m = c.classList.contains('bento-main')
      ? 1.8
      : c.classList.contains('bento-focus')
        ? 2.4
        : 4.2;
    c.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = c.getBoundingClientRect(),
          px = (e.clientX - r.left) / r.width,
          py = (e.clientY - r.top) / r.height;
        c.classList.add('is-tilting');
        c.style.setProperty('--bx', `${(px * 100).toFixed(1)}%`);
        c.style.setProperty('--by', `${(py * 100).toFixed(1)}%`);
        c.style.setProperty('--rx', `${((0.5 - py) * 2 * m).toFixed(2)}deg`);
        c.style.setProperty('--ry', `${((px - 0.5) * 2 * m).toFixed(2)}deg`);
      },
      { passive: true },
    );
    c.addEventListener('pointerleave', () => {
      c.classList.remove('is-tilting');
      c.style.setProperty('--rx', '0deg');
      c.style.setProperty('--ry', '0deg');
    });
  });
}
function initHeroReplay() {
  const h = document.getElementById('accueil');
  if (!h) return;
  const replay = () => {
    h.classList.add('is-hero-reset');
    void h.offsetWidth;
    h.classList.remove('is-hero-reset');
  };
  let wasOut = false;
  if (typeof IntersectionObserver !== 'undefined')
    new IntersectionObserver(
      (es) => {
        if (!es[0]?.isIntersecting) wasOut = true;
        else if (wasOut) {
          wasOut = false;
          replay();
        }
      },
      { threshold: 0.15 },
    ).observe(h);
  document.querySelectorAll('a[href="#accueil"]').forEach((a) =>
    a.addEventListener('click', () => {
      if (scrollY < 40) replay();
      else wasOut = true;
    }),
  );
}
export function initReveal() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches,
    all = Array.from(document.querySelectorAll('.reveal,.stagger-item'));
  initMouseReactiveBackground();
  if (reduced) {
    all.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  initBentoTilt();
  initHeroReplay();
  let ec = 0;
  tracked = all.map((el) => ({
    el,
    kind: el.classList.contains('exp-card') ? classifyElement(el, ec++) : 'default',
    isHeader: el.classList.contains('section-header'),
    docTop: getLayoutTop(el),
  }));
  const bar = document.getElementById('scroll-progress'),
    up = () => {
      if (!bar) return;
      const m = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${m > 0 ? Math.min(Math.max(scrollY / m, 0), 1) : 0})`;
    };
  addEventListener(
    'scroll',
    () => {
      scheduleRender();
      up();
    },
    { passive: true },
  );
  addEventListener(
    'resize',
    () => {
      cachePositions();
      scheduleRender();
    },
    { passive: true },
  );
  addEventListener(
    'load',
    () => {
      cachePositions();
      renderScrollFrames();
    },
    { once: true },
  );
  if (typeof ResizeObserver !== 'undefined')
    new ResizeObserver(() => {
      cachePositions();
      scheduleRender();
    }).observe(document.body);
  renderScrollFrames();
  up();
}
export function refreshScrollPositions() {
  cachePositions();
  scheduleRender();
}
export function revealNewItems(container) {
  if (!container) return;
  const items = Array.from(container.querySelectorAll('.reveal,.stagger-item'));
  tracked = tracked.filter((t) => t.el.isConnected);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  items.forEach((el) => {
    if (!tracked.some((t) => t.el === el))
      tracked.push({
        el,
        kind: 'default',
        isHeader: el.classList.contains('section-header'),
        docTop: getLayoutTop(el),
      });
  });
  cachePositions();
  renderScrollFrames();
}
export function revealInView(container, keep) {
  if (!container || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const vh = innerHeight || document.documentElement.clientHeight,
    sy = scrollY || pageYOffset || 0,
    lim = sy + vh * 1.12,
    target = sy + vh * 0.94 - Math.max(vh * 0.42, 280);
  container.querySelectorAll('.reveal,.stagger-item').forEach((el) => {
    const en = tracked.find((t) => t.el === el);
    if (!en) return;
    if (el.style.display === 'none') {
      en.shift = 0;
      return;
    }
    const top = getLayoutTop(el);
    let s = 0;
    if (top < lim || (keep && keep.has(el))) {
      s = Math.max(0, top - target);
      if (s <= 1) s = 0;
    }
    // Un élément hors de la zone visible est remis à zéro : son décalage d’un
    // filtrage précédent ne doit pas fausser sa position de reveal.
    en.shift = s;
  });
  // La mise en page a changé (filtre, réordonnancement…) : on recalcule toujours les
  // positions de tous les éléments suivis puis on réapplique leur état de reveal.
  cachePositions();
  renderScrollFrames();
}
