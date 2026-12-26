// Transition « bulles » (façon dessin animé) jouée lors d’une remontée rapide dans la page.
const TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const SPRITE = 128;
const R = 54;
const PALETTES = {
  light: ['0,129,179', '0,163,162', '0,187,148'],
  dark: ['118,212,255', '86,232,190', '88,222,214'],
};
const PREF_KEY = 'qr-portfolio-bubbles';
// Temps de lissage (s) : la vague suit la remontée avec un léger retard.
const SMOOTH = 0.12;
// Vitesse (part de remontée par seconde) des dernières bulles après l’arrivée en haut de page :
// elles poursuivent leur ascension sans ralentir ni marquer de pause.
const TAIL_SPEED = 1.05;
const MAX_MS = 4500;

let canvas = null;
let ctx = null;
let sprites = { theme: '', list: [] };
let runId = 0;
let raf = 0;

function scrollPos() {
  return window.scrollY || document.documentElement.scrollTop || 0;
}

export function isMobile() {
  return (
    typeof matchMedia === 'function' && matchMedia('(pointer: coarse), (width <= 640px)').matches
  );
}

/** Les bulles sont-elles autorisées (préférence du bouton, mobile, animations réduites) ? */
function bubblesAllowed() {
  if (isMobile()) return false;
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches)
    return false;
  try {
    if (localStorage.getItem(PREF_KEY) === 'off') return false;
  } catch (e) {}
  return true;
}

function makeSprite(rgb, dark) {
  const s = document.createElement('canvas');
  s.width = s.height = SPRITE;
  const x = s.getContext('2d');
  const c = SPRITE / 2;
  const g = x.createRadialGradient(c - R * 0.3, c - R * 0.35, R * 0.05, c, c, R);
  g.addColorStop(0, `rgba(255,255,255,${dark ? 0.22 : 0.66})`);
  g.addColorStop(0.3, `rgba(${rgb},${dark ? 0.1 : 0.045})`);
  g.addColorStop(0.7, `rgba(${rgb},${dark ? 0.09 : 0.05})`);
  g.addColorStop(0.9, `rgba(${rgb},${dark ? 0.56 : 0.5})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.beginPath();
  x.arc(c, c, R, 0, TAU);
  x.fill();
  x.lineWidth = 2.3;
  x.strokeStyle = `rgba(${rgb},${dark ? 0.64 : 0.56})`;
  x.beginPath();
  x.arc(c, c, R - 2.6, 0, TAU);
  x.stroke();
  x.fillStyle = `rgba(255,255,255,${dark ? 0.72 : 0.92})`;
  x.beginPath();
  x.ellipse(c - R * 0.35, c - R * 0.4, R * 0.2, R * 0.11, -0.7, 0, TAU);
  x.fill();
  x.strokeStyle = `rgba(255,255,255,${dark ? 0.5 : 0.7})`;
  x.lineWidth = 1.6;
  x.beginPath();
  x.arc(c, c, R - 8, 0.35, 1.15);
  x.stroke();
  return s;
}

function getSprites() {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  if (sprites.theme !== theme) {
    sprites = {
      theme,
      list: PALETTES[theme].map((rgb) => makeSprite(rgb, theme === 'dark')),
    };
  }
  return sprites.list;
}

function ensureCanvas() {
  if (canvas && canvas.isConnected && ctx) return;
  canvas = document.createElement('canvas');
  canvas.className = 'bubble-fx';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  ctx = canvas.getContext('2d');
}

/**
 * Joue une pluie de bulles qui accompagne la remontée de la page : chaque bulle apparaît
 * progressivement en bas et remonte au rythme du défilement, jusqu’à la fin de la remontée.
 * @param {{ from?: number, to?: number }} [opts] Position de défilement de départ et d’arrivée.
 */
export function playBubbleWipe(opts) {
  if (!bubblesAllowed() || document.hidden || !document.body) return;
  ensureCanvas();
  if (!ctx) return;
  const W = window.innerWidth || document.documentElement.clientWidth;
  const H = window.innerHeight || document.documentElement.clientHeight;
  if (W < 40 || H < 40) return;

  cancelAnimationFrame(raf);
  const run = ++runId;

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.display = 'block';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const spr = getSprites();
  const maxR = Math.min(80, Math.max(46, W * 0.055));
  const count = Math.round(clamp((W * H) / 7000, 100, 280));
  const bubbles = [];
  for (let i = 0; i < count; i++) {
    const big = Math.random() < 0.24;
    const r = big ? rnd(maxR * 0.52, maxR) : rnd(7, maxR * 0.36);
    bubbles.push({
      r,
      x: rnd(-r * 0.4, W + r * 0.4),
      // Moment d’apparition (fraction de la remontée) et durée de traversée de l’écran.
      // Toutes les bulles sont apparues avant l’arrivée en haut ; la fin de course les fait
      // ensuite s’élever et s’effacer en douceur.
      u: rnd(0, 0.72),
      span: rnd(0.45, 0.72),
      k: (Math.random() * 3) | 0,
      a: rnd(0.72, 1),
      phase: rnd(0, TAU),
      sway: rnd(5, 18),
      swaySpeed: rnd(2.6, 5.4),
      wobble: rnd(-10, 10),
    });
  }

  const yStart = scrollPos();
  const from = opts && Number.isFinite(opts.from) ? opts.from : yStart;
  const to = opts && Number.isFinite(opts.to) ? opts.to : 0;
  const span = Math.max(1, from - to);

  const t0 = performance.now();
  let lastNow = t0;
  let lastY = yStart;
  let stillSince = t0;
  let cur = 0; // progression lissée (0 = départ, 1 = arrivée en haut)
  let tail = false;
  let fade = 1;

  const finish = () => {
    if (run !== runId) return;
    canvas.style.display = 'none';
    ctx.clearRect(0, 0, W, H);
  };

  const frame = (now) => {
    if (run !== runId) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    const y = scrollPos();
    const p = clamp((from - y) / span, 0, 1);
    if (Math.abs(y - lastY) > 0.5) {
      lastY = y;
      stillSince = now;
    }

    if (!tail) {
      cur += (p - cur) * (1 - Math.exp(-dt / SMOOTH));
      // La remontée s’est interrompue avant la fin (molette, toucher…) : on efface en douceur.
      if (p < 0.98 && now - stillSince > 380) fade = Math.max(0, fade - dt / 0.5);
      if (p >= 0.995) tail = true;
    } else {
      // Les dernières bulles poursuivent leur montée à vitesse constante et sortent par le haut.
      cur += dt * TAIL_SPEED;
      if (cur >= 1.5) {
        finish();
        return;
      }
    }
    if (fade <= 0 || now - t0 > MAX_MS) {
      finish();
      return;
    }

    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      const a = (cur - b.u) / b.span; // 0 = entre par le bas, 1 = sort par le haut
      if (a <= 0 || a >= 1) continue;
      const travel = H + 2 * b.r + 90;
      const by = H + b.r + 30 - a * travel + b.wobble * Math.sin(a * Math.PI);
      // Apparition progressive (la bulle grossit en entrant) et sortie adoucie sur le haut.
      const grow = clamp(a / 0.18, 0, 1);
      const eased = 1 - Math.pow(1 - grow, 3);
      const scale = 0.3 + 0.7 * eased + 0.08 * Math.sin(eased * Math.PI);
      const rr = b.r * scale;
      const bx = b.x + Math.sin(now * 0.001 * b.swaySpeed + b.phase) * b.sway;
      const alpha = clamp(a / 0.14, 0, 1) * clamp((1 - a) / 0.3, 0, 1) * b.a * fade;
      if (rr <= 0.5 || alpha <= 0.01) continue;
      const d = rr * (SPRITE / R);
      ctx.globalAlpha = alpha;
      ctx.drawImage(spr[b.k], bx - d / 2, by - d / 2, d, d);
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
}

/** Branche l’effet sur les liens d’ancre de la page qui font remonter rapidement. */
export function initBubbleFx() {
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target || !target.closest) return;
    const link = target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    let dest = document.getElementById(id);
    if (!dest) {
      try {
        dest = document.getElementById(decodeURIComponent(id));
      } catch (err) {
        return;
      }
    }
    if (!dest) return;
    const y = scrollPos();
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
    const to = clamp(Math.round(dest.getBoundingClientRect().top + y - pad), 0, maxY);
    const dist = y - to;
    if (dist >= vh * 0.8) playBubbleWipe({ from: y, to });
  });
}
