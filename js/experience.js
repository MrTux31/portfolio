/* Section Expérience professionnelle — cartes épurées avec logos officiels Airbus & Thales */

import { EXPERIENCES } from './data/experience.js';
import { openDetailModal } from './modal.js';

export function initExperience() {
  const grid = document.getElementById('experience-grid');
  if (!grid) return;

  grid.innerHTML = EXPERIENCES.map((exp, index) => {
    const isInteractive = exp.images.length > 0 || exp.highlights.length > 0;

    return `
      <article
        class="exp-card stagger-item${isInteractive ? ' is-interactive' : ''}"
        ${isInteractive ? `role="button" tabindex="0" data-exp-index="${index}" aria-label="Ouvrir le détail de ${exp.title}"` : ''}
      >
        <div class="exp-logo-stage">
          <img class="logo-${exp.company.toLowerCase()}" src="${exp.logo}" alt="${exp.logoAlt}" loading="lazy" />
        </div>
        <div class="exp-body">
          <div class="exp-top">
            <h3>${exp.company}</h3>
            <span class="exp-period">${exp.period}</span>
          </div>
          <p class="exp-role">${exp.shortRole}</p>
          ${
            isInteractive
              ? `<span class="exp-action">
                  Voir les détails &amp; captures
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
                </span>`
              : `<span class="exp-action" style="color: var(--text-muted); font-weight: 500;">À venir · 3ème année BUT</span>`
          }
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.exp-card.is-interactive').forEach((card) => {
    const idx = Number(card.dataset.expIndex);
    const open = () => openDetailModal(EXPERIENCES, idx);

    card.addEventListener('click', open);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
}
