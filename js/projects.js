import { PROJECTS, PROJECT_FILTERS } from './data/projects.js';
import { openDetailModal } from './modal.js';
let activeFilter = 'Tous', spotlightIndex = 0, autoplayTimer = null, isAutoplay = true;
const cardMap = new Map();
export function initProjects() {
  renderFilterBar(); initSpotlight(); renderAllCards(); applyFilter('Tous', false);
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
function renderFilterBar() {
  const bar = document.getElementById('project-filters');
  if (!bar) return;
  bar.innerHTML = PROJECT_FILTERS.map((f) => `<button type="button" class="filter-btn${f === activeFilter ? ' is-active' : ''}" data-filter="${f}" aria-pressed="${f === activeFilter}">${f}</button>`).join('');
  bar.querySelectorAll('.filter-btn').forEach((btn) => btn.addEventListener('click', () => setProjectFilter(btn.dataset.filter)));
}
function initSpotlight() {
  const container = document.getElementById('project-spotlight'), toggleBtn = document.getElementById('carousel-toggle'), prevBtn = document.getElementById('carousel-prev'), nextBtn = document.getElementById('carousel-next');
  if (!container) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) isAutoplay = false;
  mountSpotlightDOM(container); updateSpotlight(false); updateToggleButton();
  prevBtn?.addEventListener('click', () => { spotlightIndex = (spotlightIndex - 1 + PROJECTS.length) % PROJECTS.length; updateSpotlight(true); restartAutoplay(); });
  nextBtn?.addEventListener('click', () => { spotlightIndex = (spotlightIndex + 1) % PROJECTS.length; updateSpotlight(true); restartAutoplay(); });
  toggleBtn?.addEventListener('click', () => { isAutoplay = !isAutoplay; updateToggleButton(); if (isAutoplay) startAutoplay(); else stopAutoplay(); });
  container.addEventListener('mouseenter', () => stopAutoplay());
  container.addEventListener('mouseleave', () => { if (isAutoplay) startAutoplay(); });
  if (isAutoplay) startAutoplay();
}
function mountSpotlightDOM(container) {
  container.innerHTML = `<div class="spotlight-media">${PROJECTS.map((p, i) => `<img src="${p.cover}" alt="${p.title}" class="spotlight-slide-img${i === spotlightIndex ? ' is-active' : ''}" data-slide-idx="${i}" />`).join('')}</div><div class="spotlight-content"><div class="spotlight-text-body" id="spotlight-text-body"><span class="spotlight-meta" id="spotlight-meta"></span><h3 id="spotlight-title"></h3><p id="spotlight-subtitle"></p></div><button type="button" class="btn btn-primary btn-sm" id="spotlight-open-btn">
        Découvrir le projet
      </button>
      <div class="spotlight-dots" role="tablist" aria-label="Sélectionner un projet">
        ${PROJECTS.map(
          (p, i) => `
          <button
            type="button"
            class="spotlight-dot${i === spotlightIndex ? ' is-active' : ''}"
            data-spot="${i}"
            aria-label="Afficher ${p.title}"
            aria-selected="${i === spotlightIndex}"
          ></button>`
        ).join('')}
      </div>
    </div>
  `;

  const openBtn = document.getElementById('spotlight-open-btn');
  if (openBtn) {
    openBtn.addEventListener('click', () => openDetailModal(PROJECTS, spotlightIndex));
  }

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

  /* Smooth GPU crossfade + gentle glide on preloaded image stack */
  container.querySelectorAll('.spotlight-slide-img').forEach((img) => {
    const isActive = Number(img.dataset.slideIdx) === spotlightIndex;
    img.classList.toggle('is-active', isActive);
  });

  /* Update pagination dots immediately */
  container.querySelectorAll('.spotlight-dot').forEach((dot) => {
    const isActive = Number(dot.dataset.spot) === spotlightIndex;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-selected', String(isActive));
  });

  const textBody = document.getElementById('spotlight-text-body');
  const metaEl = document.getElementById('spotlight-meta');
  const titleEl = document.getElementById('spotlight-title');
  const subEl = document.getElementById('spotlight-subtitle');

  const applyText = () => {
    if (metaEl) metaEl.textContent = `${spotlightIndex + 1} / ${PROJECTS.length} · ${project.yearTag}`;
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

  highlightGridCard(project.id);
}

function highlightGridCard(activeId) {
  cardMap.forEach((card, id) => {
    card.classList.toggle('is-highlighted', id === activeId && isAutoplay);
  });
}

function startAutoplay(){stopAutoplay();autoplayTimer=window.setInterval(()=>{spotlightIndex=(spotlightIndex+1)%PROJECTS.length;updateSpotlight(true);},3500);}
function stopAutoplay(){if(autoplayTimer!==null){window.clearInterval(autoplayTimer);autoplayTimer=null;}}
function restartAutoplay(){if(isAutoplay)startAutoplay();}
function updateToggleButton(){
  const b=document.getElementById('carousel-toggle');if(!b)return;
  b.classList.toggle('is-playing',isAutoplay);b.setAttribute('aria-pressed',String(!isAutoplay));
  b.innerHTML=isAutoplay?'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span>Figer</span>':'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Auto</span>';
}
function renderAllCards(){
  const g=document.getElementById('projects-grid');if(!g)return;g.innerHTML='';cardMap.clear();
  PROJECTS.forEach(p=>{
    const c=document.createElement('article');c.className='project-card stagger-item';c.setAttribute('role','button');c.setAttribute('tabindex','0');c.setAttribute('data-project-id',p.id);c.setAttribute('aria-label',`Ouvrir le projet ${p.title}`);
    c.innerHTML=`<div class="project-card-glare" aria-hidden="true"></div><div class="project-card-media"><img src="${p.cover}" alt="${p.title}" loading="lazy" /></div><div class="project-body"><h3 class="project-title">${p.title}</h3><span class="project-year">${p.yearTag}</span></div>`;
    attachTiltPhysics(c);
    const open=()=>{const v=getVisibleProjects(),i=v.findIndex(x=>x.id===p.id);openDetailModal(v.length?v:PROJECTS,i>=0?i:0);};
    c.addEventListener('click',open);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
    cardMap.set(p.id,c);g.appendChild(c);
  });
}
function getVisibleProjects(){return activeFilter==='Tous'?PROJECTS:PROJECTS.filter(p=>p.categories.includes(activeFilter)||p.filterTags.includes(activeFilter));}
function applyFilter(filter,animate=true){
  activeFilter=filter;const g=document.getElementById('projects-grid');if(!g)return;
  const vis=new Set(getVisibleProjects().map(p=>p.id)),red=window.matchMedia('(prefers-reduced-motion: reduce)').matches,fr=new Map();
  if(animate&&!red)cardMap.forEach((c,id)=>{if(c.style.display!=='none')fr.set(id,c.getBoundingClientRect());});
  cardMap.forEach((c,id)=>{c.style.display=vis.has(id)?'':'none';});
  let em=g.querySelector('.projects-empty');
  if(!vis.size){if(!em){em=document.createElement('p');em.className='projects-empty';em.textContent='Aucun projet ne correspond à ce filtre.';g.appendChild(em);}}else if(em)em.remove();
  if(animate&&!red){cardMap.forEach((c,id)=>{
    if(!vis.has(id))return;c.classList.add('is-visible');const l=c.getBoundingClientRect(),f=fr.get(id);
    if(f){const dx=f.left-l.left,dy=f.top-l.top;if(Math.abs(dx)>1||Math.abs(dy)>1)c.animate([{transform:`translate(${dx}px,${dy}px) scale(0.98)`},{transform:'translate(0,0) scale(1)'}],{duration:360,easing:'cubic-bezier(0.22,1,0.36,1)'});}
    else{c.animate([{opacity:0,transform:'scale(0.93) translateY(12px)'},{opacity:1,transform:'scale(1) translateY(0)'}],{duration:300,easing:'cubic-bezier(0.22,1,0.36,1)'});}
  });}
}

/* Inspection 3D fluide et sans jitter au survol (mesure du rect figée à l'entrée) */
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
    { passive: true }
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
    /* Capture un-tilted reference rect once so rotating edges never break hit testing */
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
}
