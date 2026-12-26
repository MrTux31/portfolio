import { PROJECTS, PROJECT_FILTERS } from './data/projects.js';
import { openDetailModal } from './modal.js';
import { revealInView } from './reveal.js';
let activeFilter = 'Tous',
  spotlightIndex = 0,
  autoplayTimer = null,
  isAutoplay = true;
const cardMap = new Map();
const tiltResets = new WeakMap();
export function initProjects() {
  renderFilterBar();
  initSpotlight();
  renderAllCards();
  applyFilter('Tous', false);
}
export function setProjectFilter(filter) {
  if (!PROJECT_FILTERS.includes(filter)) return;
  applyFilter(filter, true);
  document.querySelectorAll('#project-filters .filter-btn').forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}
function filterBtn(f) {
  const m = f === 'Tous' ? 'all' : '';
  const a = f === activeFilter;
  return `<button type="button" class="filter-btn${m ? ` filter-btn--${m}` : ''}${a ? ' is-active' : ''}" data-filter="${f}" aria-pressed="${a}">${f}</button>`;
}
function renderFilterBar() {
  const bar = document.getElementById('project-filters');
  if (!bar) return;
  bar.innerHTML = `<div class="filter-group">${PROJECT_FILTERS.map(filterBtn).join('')}</div>`;
  bar
    .querySelectorAll('.filter-btn')
    .forEach((btn) => btn.addEventListener('click', () => setProjectFilter(btn.dataset.filter)));
}
function initSpotlight() {
  const container = document.getElementById('project-spotlight');
  if (!container) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) isAutoplay = false;
  mountSpotlightDOM(container);
  updateSpotlight(false);
  updateToggleButton();
  fitSpotlightText();
  addEventListener('resize', fitSpotlightText, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSpotlightText);
  const prevBtn = document.getElementById('carousel-prev'),
    nextBtn = document.getElementById('carousel-next'),
    toggleBtn = document.getElementById('carousel-toggle');
  const go = (d) => {
    spotlightIndex = (spotlightIndex + d + PROJECTS.length) % PROJECTS.length;
    updateSpotlight(true);
    restartAutoplay();
  };
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    go(-1);
  });
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    go(1);
  });
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isAutoplay = !isAutoplay;
    updateToggleButton();
    if (isAutoplay) startAutoplay();
    else stopAutoplay();
  });
  container.addEventListener('mouseenter', () => stopAutoplay());
  container.addEventListener('mouseleave', () => {
    if (isAutoplay) startAutoplay();
  });
  if (isAutoplay) startAutoplay();
}
function fitSpotlightText() {
  const b = document.getElementById('spotlight-text-body'),
    t = document.getElementById('spotlight-title'),
    s = document.getElementById('spotlight-subtitle');
  if (!b || !t || !s) return;
  b.style.minHeight = '';
  if (!matchMedia('(max-width:960px)').matches) return;
  let m = 0,
    ct = t.textContent,
    cs = s.textContent;
  for (const p of PROJECTS) {
    t.textContent = p.title;
    s.textContent = p.subtitle;
    m = Math.max(m, b.offsetHeight);
  }
  t.textContent = ct;
  s.textContent = cs;
  b.style.minHeight = m + 'px';
}
function mountSpotlightDOM(container) {
  const arrow = (k, label, d) =>
    `<button type="button" class="spotlight-nav-btn" id="carousel-${k}" aria-label="${label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></button>`;
  container.innerHTML = `<div class="spotlight-media" id="spotlight-media" style="cursor:pointer" role="button" tabindex="0" aria-label="Ouvrir la description du projet affiché">${PROJECTS.map((p, i) => `<img src="${p.cover}" alt="${p.title}" class="spotlight-slide-img${i === spotlightIndex ? ' is-active' : ''}" data-slide-idx="${i}" />`).join('')}</div><div class="spotlight-content"><div class="spotlight-text-body" id="spotlight-text-body"><h3 id="spotlight-title"></h3><p id="spotlight-subtitle"></p></div><div class="spotlight-actions"><button type="button" class="btn btn-primary btn-sm" id="spotlight-open-btn">
Découvrir le projet
</button><div class="spotlight-nav" role="group" aria-label="Navigation du carrousel">${arrow('prev', 'Projet précédent', 'M15 18l-6-6 6-6')}<button type="button" class="spotlight-nav-btn is-playing" id="carousel-toggle" aria-pressed="false"></button>${arrow('next', 'Projet suivant', 'M9 18l6-6-6-6')}</div></div>
<div class="spotlight-dots" role="tablist" aria-label="Sélectionner un projet">${PROJECTS.map((p, i) => `<button type="button" class="spotlight-dot${i === spotlightIndex ? ' is-active' : ''}" data-spot="${i}" aria-label="Afficher ${p.title}" aria-selected="${i === spotlightIndex}"></button>`).join('')}</div>
</div>
`;
  const openBtn = document.getElementById('spotlight-open-btn');
  if (openBtn) {
    openBtn.addEventListener('click', () => openDetailModal(PROJECTS, spotlightIndex));
  }
  const media = document.getElementById('spotlight-media'),
    openCur = () => openDetailModal(PROJECTS, spotlightIndex);
  media.addEventListener('click', openCur);
  media.addEventListener('keydown', (e) => {
    if (e.target !== media) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCur();
    }
  });
  container.querySelectorAll('.spotlight-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      const nextIdx = Number(dot.dataset.spot);
      if (nextIdx === spotlightIndex) return;
      spotlightIndex = nextIdx;
      updateSpotlight(true);
      restartAutoplay();
    });
  });
}
let spotlightTextTimer = null;
function updateSpotlight(animate = true) {
  const container = document.getElementById('project-spotlight');
  if (!container) return;
  const project = PROJECTS[spotlightIndex];

  container.querySelectorAll('.spotlight-slide-img').forEach((img) => {
    const isActive = Number(img.dataset.slideIdx) === spotlightIndex;
    img.classList.toggle('is-active', isActive);
  });

  container.querySelectorAll('.spotlight-dot').forEach((dot) => {
    const isActive = Number(dot.dataset.spot) === spotlightIndex;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-selected', String(isActive));
  });
  const textBody = document.getElementById('spotlight-text-body');
  const titleEl = document.getElementById('spotlight-title');
  const subEl = document.getElementById('spotlight-subtitle');
  const applyText = () => {
    if (titleEl) titleEl.textContent = project.title;
    if (subEl) subEl.textContent = project.subtitle;
    if (textBody) textBody.classList.remove('is-fading');
  };
  if (spotlightTextTimer) {
    window.clearTimeout(spotlightTextTimer);
    spotlightTextTimer = null;
  }
  if (animate && textBody) {
    textBody.classList.add('is-fading');
    spotlightTextTimer = window.setTimeout(applyText, 240);
  } else {
    applyText();
  }
}
function startAutoplay() {
  stopAutoplay();
  autoplayTimer = window.setInterval(() => {
    spotlightIndex = (spotlightIndex + 1) % PROJECTS.length;
    updateSpotlight(true);
  }, 3500);
}
function stopAutoplay() {
  if (autoplayTimer !== null) {
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
}
function restartAutoplay() {
  if (isAutoplay) startAutoplay();
}
function updateToggleButton() {
  const b = document.getElementById('carousel-toggle');
  if (!b) return;
  b.classList.toggle('is-playing', isAutoplay);
  b.setAttribute('aria-pressed', String(!isAutoplay));
  const label = isAutoplay
    ? 'Mettre en pause le défilement automatique'
    : 'Reprendre le défilement automatique';
  b.setAttribute('aria-label', label);
  b.title = label;
  b.innerHTML = isAutoplay
    ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
}
function renderAllCards() {
  const g = document.getElementById('projects-grid');
  if (!g) return;
  g.innerHTML = '';
  cardMap.clear();
  PROJECTS.forEach((p) => {
    const c = document.createElement('article');
    c.className = 'project-card stagger-item';
    c.setAttribute('role', 'button');
    c.setAttribute('tabindex', '0');
    c.setAttribute('data-project-id', p.id);
    c.setAttribute('aria-label', `Ouvrir le projet ${p.title}`);
    c.innerHTML = `<div class="project-card-glare" aria-hidden="true"></div><div class="project-card-media"><img src="${p.cover}" alt="${p.title}" loading="lazy" /></div><div class="project-body"><h3 class="project-title">${p.title}</h3><span class="project-year project-year--${p.yearTag === 'Projet perso' ? 'perso' : p.yearTag.toLowerCase()}">${p.yearTag}</span></div>`;
    attachTiltPhysics(c);
    const open = () => {
      const v = getVisibleProjects(),
        i = v.findIndex((x) => x.id === p.id);
      openDetailModal(v.length ? v : PROJECTS, i >= 0 ? i : 0);
    };
    c.addEventListener('click', open);
    c.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    cardMap.set(p.id, c);
    g.appendChild(c);
  });
}
function getVisibleProjects() {
  return activeFilter === 'Tous'
    ? PROJECTS
    : PROJECTS.filter(
        (p) =>
          p.categories.includes(activeFilter) ||
          p.filterTags.includes(activeFilter) ||
          p.yearTag === activeFilter,
      );
}
function applyFilter(filter, animate = true) {
  activeFilter = filter;
  const g = document.getElementById('projects-grid');
  if (!g) return;
  const vis = new Set(getVisibleProjects().map((p) => p.id)),
    red = window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    fr = new Map(),
    keep = new Set(),
    vh = innerHeight || document.documentElement.clientHeight;
  if (animate && !red)
    cardMap.forEach((c, id) => {
      if (c.style.display !== 'none') {
        const r = c.getBoundingClientRect();
        fr.set(id, r);
        if (r.bottom > 0 && r.top < vh) keep.add(c);
      }
    });
  cardMap.forEach((c, id) => {
    const show = vis.has(id);
    c.style.display = show ? '' : 'none';
    // On remet chaque carte à plat : pas de tilt resté figé ni d’animation en cours
    // qui fausserait la position mesurée.
    tiltResets.get(c)?.();
    c.getAnimations?.().forEach((a) => a.cancel());
    if (!show) {
      c.classList.remove('is-visible');
      c.style.opacity = '';
      c.style.transform = '';
    }
  });
  if (red) cardMap.forEach((c, id) => c.classList.toggle('is-visible', vis.has(id)));
  else revealInView(g, keep);
  let em = g.querySelector('.projects-empty');
  if (!vis.size) {
    if (!em) {
      em = document.createElement('p');
      em.className = 'projects-empty';
      em.textContent = 'Aucun projet ne correspond à ce filtre.';
      g.appendChild(em);
    }
  } else if (em) em.remove();
  if (animate && !red) {
    cardMap.forEach((c, id) => {
      if (!vis.has(id)) return;
      const l = c.getBoundingClientRect(),
        inView = l.bottom > 0 && l.top < vh;
      // Les cartes hors écran gardent leur état de reveal et apparaîtront au défilement.
      if (!inView && !keep.has(c)) return;
      const f = fr.get(id);
      if (f) {
        const dx = f.left - l.left,
          dy = f.top - l.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1)
          c.animate(
            [
              { transform: `translate(${dx}px,${dy}px) scale(0.98)` },
              { transform: 'translate(0,0) scale(1)' },
            ],
            { duration: 360, easing: 'cubic-bezier(0.22,1,0.36,1)' },
          );
      } else {
        c.animate(
          [
            { opacity: 0, transform: 'scale(0.93) translateY(12px)' },
            { opacity: 1, transform: 'scale(1) translateY(0)' },
          ],
          { duration: 300, easing: 'cubic-bezier(0.22,1,0.36,1)' },
        );
      }
    });
  }
}

function attachTiltPhysics(card) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const maxTilt = 5.5;
  let rect = null;
  let targetRx = 0;
  let targetRy = 0;
  let curRx = 0;
  let curRy = 0;
  let tiltRaf = null;
  window.addEventListener(
    'scroll',
    () => {
      rect = null;
    },
    { passive: true },
  );
  const tick = () => {
    curRx += (targetRx - curRx) * 0.16;
    curRy += (targetRy - curRy) * 0.16;
    card.style.setProperty('--rx', `${curRx.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${curRy.toFixed(2)}deg`);
    if (Math.abs(targetRx - curRx) > 0.04 || Math.abs(targetRy - curRy) > 0.04) {
      tiltRaf = requestAnimationFrame(tick);
    } else {
      card.style.setProperty('--rx', `${targetRx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${targetRy.toFixed(2)}deg`);
      tiltRaf = null;
    }
  };
  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;

    rect = card.getBoundingClientRect();
    card.classList.add('is-tilting');
  });
  card.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    if (!rect) rect = card.getBoundingClientRect();
    const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
    targetRy = (px - 0.5) * (maxTilt * 2);
    targetRx = (0.5 - py) * (maxTilt * 2);
    card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    if (tiltRaf === null) {
      tiltRaf = requestAnimationFrame(tick);
    }
  });
  card.addEventListener('pointerleave', () => {
    rect = null;
    targetRx = 0;
    targetRy = 0;
    card.classList.remove('is-tilting');
    card.style.setProperty('--gx', '50%');
    card.style.setProperty('--gy', '50%');
    if (tiltRaf === null) {
      tiltRaf = requestAnimationFrame(tick);
    }
  });
  // Remise à plat immédiate (utilisée quand un filtre masque la carte : sans
  // pointerleave, le tilt et le halo resteraient figés à leur dernière position).
  tiltResets.set(card, () => {
    rect = null;
    targetRx = 0;
    targetRy = 0;
    curRx = 0;
    curRy = 0;
    if (tiltRaf !== null) {
      cancelAnimationFrame(tiltRaf);
      tiltRaf = null;
    }
    card.classList.remove('is-tilting');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--gx', '50%');
    card.style.setProperty('--gy', '50%');
  });
}
