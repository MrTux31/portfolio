/* Bandeau décoratif de logos (vrais logos officiels) avec bouton Pause / Lecture */

import { SKILLS, MARQUEE_TECHS } from './data/skills.js';

export function initMarquee() {
  const band = document.getElementById('marquee-band');
  const track = document.getElementById('marquee-track');
  const toggleBtn = document.getElementById('marquee-toggle');
  if (!band || !track || !toggleBtn) return;

  const byName = new Map(SKILLS.map((s) => [s.name, s]));
  const items = MARQUEE_TECHS.map((name) => byName.get(name)).filter(Boolean);

  const renderSet = (hidden = false) =>
    items
      .map(
        (tech) => `
      <span class="marquee-item"${hidden ? ' aria-hidden="true"' : ''}>
        <span class="marquee-item-logo"><img src="${tech.icon}" alt="" loading="lazy" /></span>
        <span>${tech.name}</span>
      </span>`
      )
      .join('');

  track.innerHTML = renderSet(false) + renderSet(true);

  let paused = false;
  toggleBtn.addEventListener('click', () => {
    paused = !paused;
    band.classList.toggle('is-paused', paused);
    toggleBtn.setAttribute('aria-pressed', String(paused));
    toggleBtn.innerHTML = paused
      ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Lecture</span>`
      : `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span>Pause</span>`;
  });
}
