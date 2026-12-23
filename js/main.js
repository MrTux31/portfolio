/* Point d’entrée SPA — Navigation fluide, section active, menu mobile, initialisation */

import { initTheme } from './theme.js';
import { initReveal } from './reveal.js';
import { initMarquee } from './marquee.js';
import { initModal } from './modal.js';
import { initExperience } from './experience.js';
import { initProjects } from './projects.js';
import { initSkills } from './skills.js';
import { initTooltips } from './tooltip.js';
import { initContact } from './contact.js';

document.addEventListener('DOMContentLoaded', () => {
initTheme();
initModal();
initMarquee();
initExperience();
initProjects();
initSkills();
initTooltips();
initContact();
// Initialise l’observation progressive après l’injection des cartes dynamiques
initReveal();

initNavigation();
initCvButton();
});

function initNavigation() {
const menuBtn = document.getElementById('mobile-menu-btn');
const nav = document.getElementById('site-nav');
const links = Array.from(document.querySelectorAll('.site-nav .nav-link'));

if (menuBtn && nav) {
menuBtn.addEventListener('click', () => {
const open = nav.classList.toggle('is-open');
menuBtn.setAttribute('aria-expanded', String(open));
});

links.forEach((link) => {
link.addEventListener('click', () => {
nav.classList.remove('is-open');
menuBtn.setAttribute('aria-expanded', 'false');
});
});
}

const sections = links
.map((link) => {
const id = link.getAttribute('href')?.slice(1);
return id ? document.getElementById(id) : null;
})
.filter(Boolean);

if (!sections.length || !('IntersectionObserver' in window)) return;

const observer = new IntersectionObserver(
(entries) => {
entries.forEach((entry) => {
if (!entry.isIntersecting) return;
const id = entry.target.id;
links.forEach((link) => {
link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
});
});
},
{ rootMargin: '-30% 0px -55% 0px' }
);

sections.forEach((sec) => observer.observe(sec));
}

function initCvButton() {
const cvBtn = document.getElementById('cv-download-btn');
const cvNotice = document.getElementById('cv-notice');
if (!cvBtn || !cvNotice) return;

cvBtn.addEventListener('click', async (event) => {
if (window.location.protocol === 'file:') return;
event.preventDefault();
try {
const res = await fetch(cvBtn.getAttribute('href'), { method: 'HEAD' });
if (res.ok) {
const link = document.createElement('a');
link.href = cvBtn.getAttribute('href');
link.download = cvBtn.getAttribute('download') || 'CV-Quentin-Roma.pdf';
document.body.appendChild(link);
link.click();
link.remove();
return;
}
} catch {
// Fall through to notice if HEAD fails
}
cvNotice.hidden = false;
window.clearTimeout(cvBtn._noticeTimer);
cvBtn._noticeTimer = window.setTimeout(() => {
cvNotice.hidden = true;
}, 6000);
});
}
