/* Section Compétences : tuiles carrées avec vrais logos officiels + bloc statique "Conception et méthodes" */

import { SKILLS, SKILL_CATEGORIES, METHODS } from './data/skills.js';
import { GLOSSARY } from './data/glossary.js';
import { revealNewItems, refreshScrollPositions } from './reveal.js';

let activeCategory = 'Tout';

export function initSkills() {
  renderFilterBar();
  renderSkillsGrid(false);
  renderMethodsBlock();
}

function renderFilterBar() {
  const bar = document.getElementById('skill-filters');
  if (!bar) return;

  bar.innerHTML = SKILL_CATEGORIES.map(
    (cat) => `
    <button
      type="button"
      class="filter-btn${cat === activeCategory ? ' is-active' : ''}"
      data-category="${cat}"
      aria-pressed="${cat === activeCategory}"
    >
      ${cat}
    </button>`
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
    .map(
      (skill) => `
    <div class="skill-tile${animate ? ' is-visible' : ' stagger-item'}">
      <div class="skill-logo-box">
        <img src="${skill.icon}" alt="Logo ${skill.name}" loading="lazy" />
      </div>
      <span class="skill-name">${skill.name}</span>
    </div>`
    )
    .join('');

  if (animate) {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      grid.querySelectorAll('.skill-tile').forEach((tile, idx) => {
        tile.animate(
          [
            { opacity: 0, transform: 'translateY(10px) scale(0.96)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
          ],
          {
            duration: 240,
            delay: Math.min(idx * 14, 150),
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'backwards'
          }
        );
      });
    }
    refreshScrollPositions();
  } else {
    revealNewItems(grid);
  }
}

/* Bloc non cliquable et indépendant des filtres — mise en page bento asymétrique */
function renderMethodsBlock() {
  const grid = document.getElementById('methods-grid');
  if (!grid) return;

  grid.innerHTML = METHODS.map(
    (method) => `
    <article class="method-card method-card--${method.variant} stagger-item">
      <div class="method-card-top">
        <div class="method-icon">${method.icon}</div>
        <span class="method-index" aria-hidden="true">${method.index}</span>
      </div>
      <div class="method-copy">
        <h4>${method.title}</h4>
        <p class="method-desc">${method.description}</p>
      </div>
      <div class="method-keywords">
        ${method.items
          .map((item, i) => {
            const sep = i > 0 ? '<span class="method-dot" aria-hidden="true">·</span>' : '';
            if (GLOSSARY[item]) {
              return `${sep}<button type="button" class="method-keyword glossary-term" data-tooltip-term="${item}">${item}</button>`;
            }
            return `${sep}<span class="method-keyword">${item}</span>`;
          })
          .join('')}
      </div>
    </article>`
  ).join('');
}
