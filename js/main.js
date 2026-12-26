import { initTheme } from './theme.js';
import { initReveal } from './reveal.js';
import { initMarquee } from './marquee.js';
import { initModal } from './modal.js';
import { initExperience } from './experience.js';
import { initProjects } from './projects.js';
import { initSkills } from './skills.js';
import { initTooltips } from './tooltip.js';
import { initContact } from './contact.js';
import { initBackToTop } from './backtotop.js';
import { initBubbles } from './bubbles.js';
import { initBubbleFx } from './bubblefx.js';
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initModal();
  initMarquee();
  initExperience();
  initProjects();
  initSkills();
  initTooltips();
  initContact();
  initReveal();
  initNavigation();
  initCvButton();
  initBackToTop();
  initBubbles();
  initBubbleFx();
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
  if (!sections.length) return;
  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };
  const spy = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    let current = sections[0];
    if (y >= 40) {
      if (y + vh >= docH - 4) {
        current = sections[sections.length - 1];
      } else {
        const probe = vh * 0.38;
        sections.forEach((sec) => {
          if (sec.getBoundingClientRect().top <= probe) current = sec;
        });
      }
    }
    setActive(current.id);
  };
  let spyQueued = false;
  const queueSpy = () => {
    if (spyQueued) return;
    spyQueued = true;
    requestAnimationFrame(() => {
      spyQueued = false;
      spy();
    });
  };
  addEventListener('scroll', queueSpy, { passive: true });
  addEventListener('resize', queueSpy, { passive: true });
  addEventListener('hashchange', queueSpy);
  links.forEach((link) => {
    link.addEventListener('click', () => setActive((link.getAttribute('href') || '').slice(1)));
  });
  spy();
}
function initCvButton() {}
