import { GLOSSARY } from './data/glossary.js';
let tip = null,
  active = null,
  timer = null,
  pinned = false,
  inBtn = false,
  inTip = false;
const ID = 'glossary-tooltip',
  M = 12,
  G = 10;
function el() {
  if (tip) return tip;
  tip = document.createElement('div');
  tip.id = ID;
  tip.className = 'glossary-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.setAttribute('aria-hidden', 'true');
  tip.hidden = true;
  tip.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') {
      inTip = true;
      clearTimeout(timer);
    }
  });
  tip.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') {
      inTip = false;
      sched();
    }
  });
  return document.body.appendChild(tip);
}
function place() {
  if (!tip || !active) return;
  const r = active.getBoundingClientRect(),
    vw = innerWidth,
    vh = innerHeight;
  tip.style.left = tip.style.top = '0px';
  tip.dataset.placement = 'top';
  const t = tip.getBoundingClientRect();
  let p = 'top',
    top = r.top - t.height - G;
  if (top < M && r.bottom + G + t.height <= vh - M) {
    p = 'bottom';
    top = r.bottom + G;
  } else if (top < M) {
    top = r.bottom + G > vh - M ? M : r.bottom + G;
    p = top > r.top ? 'bottom' : 'top';
  }
  const left = Math.min(
    Math.max(r.left + r.width / 2 - t.width / 2, M),
    Math.max(M, vw - t.width - M),
  );
  const ax = Math.min(Math.max(r.left + r.width / 2 - left, 14), Math.max(14, t.width - 14));
  tip.dataset.placement = p;
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
  tip.style.setProperty('--arrow-x', `${Math.round(ax)}px`);
}
function open(btn, pin = false) {
  const def = GLOSSARY[btn.dataset.tooltipTerm];
  if (!def) return;
  const n = el();
  clearTimeout(timer);
  if (active && active !== btn) {
    active.removeAttribute('aria-describedby');
    active.setAttribute('aria-expanded', 'false');
  }
  active = btn;
  pinned = pin;
  n.textContent = def;
  n.hidden = false;
  n.setAttribute('aria-hidden', 'false');
  btn.setAttribute('aria-describedby', ID);
  btn.setAttribute('aria-expanded', 'true');
  place();
  requestAnimationFrame(() => {
    if (active === btn) n.classList.add('is-open');
  });
}
function close() {
  clearTimeout(timer);
  pinned = inBtn = inTip = false;
  if (active) {
    active.removeAttribute('aria-describedby');
    active.setAttribute('aria-expanded', 'false');
    active = null;
  }
  if (tip) {
    tip.classList.remove('is-open');
    tip.setAttribute('aria-hidden', 'true');
    const ref = tip;
    setTimeout(() => {
      if (!active) ref.hidden = true;
    }, 165);
  }
}
function sched() {
  clearTimeout(timer);
  if (pinned) return;
  timer = setTimeout(() => {
    if (!inBtn && !inTip && document.activeElement !== active) close();
  }, 100);
}
export function initTooltips(root = document) {
  root.querySelectorAll('[data-tooltip-term]').forEach((btn) => {
    if (btn.dataset.tb) return;
    btn.dataset.tb = '1';
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        inBtn = true;
        active !== btn ? open(btn) : clearTimeout(timer);
      }
    });
    btn.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        inBtn = false;
        sched();
      }
    });
    btn.addEventListener('focus', () => open(btn));
    btn.addEventListener('blur', () => {
      if (!pinned) sched();
    });
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      active === btn && pinned ? close() : open(btn, true);
    });
  });
  if (document.body.dataset.tbg) return;
  document.body.dataset.tbg = '1';
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && active) {
      e.preventDefault();
      close();
    }
  });
  document.addEventListener('click', (e) => {
    if (active && !active.contains(e.target) && !(tip && tip.contains(e.target))) close();
  });
  addEventListener(
    'scroll',
    () => {
      if (active) place();
    },
    { passive: true },
  );
  addEventListener(
    'resize',
    () => {
      if (active) place();
    },
    { passive: true },
  );
}
