import { SKILLS, SKILL_CATEGORIES, METHODS } from './data/skills.js';
import { GLOSSARY } from './data/glossary.js';
import { PROJECTS } from './data/projects.js';
import { EXPERIENCES } from './data/experience.js';
import { openDetailModal } from './modal.js';
import { revealNewItems, revealInView } from './reveal.js';
let activeCategory = 'Tout';
let spEl = null;
function getLinkedItems(skillName) {
  const key = skillName.toLowerCase();
  const match = (techs = []) =>
    techs.some((t) => {
      const v = t.toLowerCase();
      return v === key || (key === 'sql' && v === 'oracle sql');
    });
  const projs = PROJECTS.filter((p) => match(p.technologies)).map((p) => ({
    kind: 'project',
    item: p,
    list: PROJECTS,
    index: PROJECTS.indexOf(p),
  }));
  const exps = EXPERIENCES.filter((e) => match(e.technologies)).map((e) => ({
    kind: 'experience',
    item: e,
    list: EXPERIENCES,
    index: EXPERIENCES.indexOf(e),
  }));
  return [...projs, ...exps];
}
function ensureSkillPanel() {
  if (spEl) return spEl;
  spEl = document.createElement('div');
  spEl.className = 'skill-projects-backdrop';
  spEl.setAttribute('role', 'dialog');
  spEl.setAttribute('aria-modal', 'true');
  spEl.setAttribute('aria-hidden', 'true');
  spEl.innerHTML = `<div class="skill-projects-dialog"><div class="skill-projects-head"><div class="skill-projects-title-wrap"><div class="skill-projects-logo"><img alt="" /></div><div><h3 class="skill-projects-title"></h3><p class="skill-projects-sub"></p></div></div><button type="button" class="modal-close skill-projects-close" aria-label="Fermer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div><div class="skill-projects-list"></div></div>`;
  spEl.addEventListener('click', (e) => {
    if (e.target === spEl) closeSkillPanel();
  });
  spEl.querySelector('.skill-projects-close').addEventListener('click', closeSkillPanel);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && spEl?.classList.contains('is-open')) {
      e.stopPropagation();
      closeSkillPanel();
    }
  });
  document.body.appendChild(spEl);
  return spEl;
}
function closeSkillPanel() {
  if (!spEl) return;
  spEl.classList.remove('is-open');
  spEl.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}
function openSkillPanel(skill, linked) {
  const el = ensureSkillPanel();
  const img = el.querySelector('.skill-projects-logo img');
  img.src = skill.icon;
  img.onerror = () => {
    img.onerror = null;
    img.src = skill.fallback || '';
  };
  img.alt = `Logo ${skill.name}`;
  el.querySelector('.skill-projects-title').textContent = skill.name;
  el.querySelector('.skill-projects-sub').textContent =
    `${linked.length} réalisation${linked.length > 1 ? 's' : ''} liée${linked.length > 1 ? 's' : ''}`;
  const listEl = el.querySelector('.skill-projects-list');
  listEl.innerHTML = linked
    .map((entry, idx) => {
      const it = entry.item;
      const isExp = entry.kind === 'experience';
      const thumb = isExp ? it.logo : it.cover;
      return `<button type="button" class="skill-linked-item" data-idx="${idx}"><div class="skill-linked-thumb${isExp ? ' is-logo' : ''}"><img src="${thumb}" alt="" loading="lazy" /></div><div class="skill-linked-meta"><span class="skill-linked-kind${isExp ? ' is-exp' : ''}">${isExp ? 'Stage' : 'Projet'}</span><strong>${it.title}</strong><span>${it.context || it.period || ''}</span></div><span class="skill-linked-arrow" aria-hidden="true">→</span></button>`;
    })
    .join('');
  listEl.querySelectorAll('.skill-linked-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const entry = linked[Number(btn.dataset.idx)];
      closeSkillPanel();
      openDetailModal(entry.list, entry.index);
    });
  });
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  el.querySelector('.skill-projects-close').focus();
}
export function initSkills() {
  renderFilterBar();
  renderSkillsGrid(false);
  renderMethodsBlock();
}
function renderFilterBar() {
  const bar = document.getElementById('skill-filters');
  if (!bar) return;
  bar.innerHTML = SKILL_CATEGORIES.map(
    (cat) =>
      `<button type="button" class="filter-btn${cat === activeCategory ? ' is-active' : ''}" data-category="${cat}" aria-pressed="${cat === activeCategory}">${cat}</button>`,
  ).join('');
  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      bar.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b.dataset.category === activeCategory;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderSkillsGrid(true);
    });
  });
}
function renderSkillsGrid(animate = false) {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  const list =
    activeCategory === 'Tout'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);
  grid.innerHTML = list
    .map((skill, idx) => {
      const linked = getLinkedItems(skill.name);
      if (linked.length > 0) {
        return `<button type="button" class="skill-tile is-linked stagger-item" data-skill-idx="${idx}" aria-label="Voir les ${linked.length} réalisation${linked.length > 1 ? 's' : ''} utilisant ${skill.name}"><span class="skill-count-badge" aria-hidden="true">${linked.length}</span><div class="skill-logo-box"><img src="${skill.icon}" alt="Logo ${skill.name}" loading="lazy" data-fb="${skill.fallback || ''}" onerror="this.src=this.dataset.fb" /></div><span class="skill-name">${skill.name}</span></button>`;
      }
      return `<div class="skill-tile is-unlinked stagger-item" aria-label="${skill.name} (aucun projet lié)"><div class="skill-logo-box"><img src="${skill.icon}" alt="Logo ${skill.name}" loading="lazy" data-fb="${skill.fallback || ''}" onerror="this.src=this.dataset.fb" /></div><span class="skill-name">${skill.name}</span></div>`;
    })
    .join('');
  grid.querySelectorAll('.skill-tile.is-linked').forEach((btn) => {
    btn.addEventListener('click', () => {
      const skill = list[Number(btn.dataset.skillIdx)];
      const linked = getLinkedItems(skill.name);
      if (linked.length) openSkillPanel(skill, linked);
    });
  });
  revealNewItems(grid);
  revealInView(grid);
}
function renderMethodsBlock() {
  const grid = document.getElementById('methods-grid');
  if (!grid) return;
  grid.innerHTML = METHODS.map(
    (method) =>
      `<article class="method-card method-card--${method.variant} stagger-item"><div class="method-card-top"><div class="method-icon">${method.icon}</div><span class="method-index" aria-hidden="true">${method.index}</span></div><div class="method-copy"><h4>${method.title}</h4><p class="method-desc">${method.description}</p></div><div class="method-keywords">${method.items
        .map((item, i) => {
          const sep = i > 0 ? '<span class="method-dot" aria-hidden="true">·</span>' : '';
          if (GLOSSARY[item])
            return `${sep}<button type="button" class="method-keyword glossary-term" data-tooltip-term="${item}">${item}</button>`;
          return `${sep}<span class="method-keyword">${item}</span>`;
        })
        .join('')}</div></article>`,
  ).join('');
}
