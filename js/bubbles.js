export function initBubbles() {
  if (document.getElementById('ambient-bubbles')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'ambient-bubbles';
  canvas.className = 'ambient-bubbles';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const toggleBtn = document.getElementById('bubbles-toggle');
  const PREF_KEY = 'qr-portfolio-bubbles';
  let enabled = true;
  try { enabled = localStorage.getItem(PREF_KEY) !== 'off'; } catch (e) {}
  function syncToggle() {
    if (!toggleBtn) return;
    toggleBtn.hidden = RMAX < 22;
    toggleBtn.setAttribute('aria-pressed', String(enabled));
    const label = enabled ? 'Masquer les bulles' : 'Afficher les bulles';
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.title = label;
  }

  const TAU = Math.PI * 2, R = 54, SPRITE = 128;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const PALETTES = {
    light: ['0,129,179', '0,163,162', '0,187,148'],
    dark: ['118,212,255', '86,232,190', '88,222,214'],
  };

  function makeSprite(rgb, dark) {
    const s = document.createElement('canvas');
    s.width = s.height = SPRITE;
    const x = s.getContext('2d'), c = SPRITE / 2;
    const g = x.createRadialGradient(c - R * .3, c - R * .35, R * .06, c, c, R);
    g.addColorStop(0, `rgba(255,255,255,${dark ? .15 : .46})`);
    g.addColorStop(.34, `rgba(${rgb},${dark ? .09 : .045})`);
    g.addColorStop(.76, `rgba(${rgb},${dark ? .08 : .045})`);
    g.addColorStop(.9, `rgba(${rgb},${dark ? .44 : .34})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g;
    x.beginPath(); x.arc(c, c, R, 0, TAU); x.fill();
    x.lineWidth = 2.1;
    x.strokeStyle = `rgba(${rgb},${dark ? .5 : .42})`;
    x.beginPath(); x.arc(c, c, R - 2.4, 0, TAU); x.stroke();
    x.fillStyle = `rgba(255,255,255,${dark ? .6 : .85})`;
    x.beginPath(); x.ellipse(c - R * .36, c - R * .42, R * .2, R * .11, -.7, 0, TAU); x.fill();
    return s;
  }
  const sprites = { light: [], dark: [] };
  let spritesTheme = '';
  function getSprites() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    if (theme !== spritesTheme) {
      if (!sprites[theme].length) sprites[theme] = PALETTES[theme].map((rgb) => makeSprite(rgb, theme === 'dark'));
      spritesTheme = theme;
    }
    return sprites[theme];
  }

  let W = 0, H = 0, G = 0, RMAX = 0, DOC = 0, geoKey = '';
  let bubbles = [], drops = [], raf = 0, last = 0, running = false;

  function measureGutter() {
    const ref = document.querySelector('.site-header .container');
    if (!ref) return 0;
    const r = ref.getBoundingClientRect();
    return Math.max(0, Math.floor(Math.min(r.left, W - r.right)));
  }
  function measureDoc() {
    return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
  }

  function lane(b) {
    return b.side === 0 ? [b.r, Math.max(b.r, G - b.r)] : [Math.min(W - G + b.r, W - b.r), W - b.r];
  }

  function makeBubble(side, fromBottom) {
    const r = rnd(RMAX * .55, RMAX);
    const rise = -rnd(21, 41) * (r > RMAX * .78 ? .84 : 1);
    const b = {
      side, r,
      x: 0,
      y: fromBottom ? DOC + r + rnd(4, 120) : rnd(r * 2, Math.max(r * 2 + 1, DOC - r * 2)),
      vx: rnd(-5, 5),
      vy: rise,
      rise,
      sway: rnd(4, 9),
      phase: rnd(0, TAU),
      swaySpeed: rnd(.34, .66),
      k: (Math.random() * 3) | 0,
      a: rnd(.58, .95),
      sq: 0, nx: 1, ny: 0, ring: 0,
    };
    const [lo, hi] = lane(b);
    b.x = rnd(lo, hi);
    return b;
  }

  function syncCount() {
    const perSide = Math.round(clamp(DOC / 300, 5, 34));
    for (let side = 0; side < 2; side++) {
      const mine = bubbles.filter((b) => b.side === side);
      if (mine.length > perSide) {
        let remove = mine.length - perSide;
        for (let i = bubbles.length - 1; i >= 0 && remove > 0; i--) {
          if (bubbles[i].side === side) { bubbles.splice(i, 1); remove--; }
        }
      } else {
        for (let i = mine.length; i < perSide; i++) bubbles.push(makeBubble(side, false));
      }
    }
  }

  function fit() {
    const de = document.documentElement;
    W = de.clientWidth || innerWidth;
    H = de.clientHeight || innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    G = measureGutter();
    RMAX = Math.min(56, (G - 12) / 2);
    syncToggle();
    DOC = measureDoc();
    const key = `${G}|${Math.round(RMAX)}`;
    if (key !== geoKey) {
      geoKey = key;
      if (RMAX < 22) {
        bubbles = [];
        ctx.clearRect(0, 0, W, H);
        return;
      }
      bubbles = [];
      syncCount();
      return;
    }
    if (!bubbles.length && RMAX >= 22) { syncCount(); return; }
    bubbles.forEach((b) => {
      if (b.r > RMAX) b.r = RMAX;
      if (b.y - b.r > DOC + 130) b.y = rnd(b.r * 2, Math.max(b.r * 2 + 1, DOC - b.r * 2));
    });
    syncCount();
  }

  function step(dt) {
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      b.phase += dt * b.swaySpeed;
      b.vy += (b.rise - b.vy) * Math.min(1, dt * 1.15);
      b.vx *= Math.exp(-dt * .4);
      b.x += (b.vx + Math.cos(b.phase) * b.sway) * dt;
      b.y += b.vy * dt;
      const [lo, hi] = lane(b);
      if (b.x < lo) { b.x = lo; if (b.vx < -3) impact(b, -1, 0, clamp(-b.vx / 9, .3, 1)); b.vx = Math.abs(b.vx) * .82 + rnd(3, 8); }
      else if (b.x > hi) { b.x = hi; if (b.vx > 3) impact(b, 1, 0, clamp(b.vx / 9, .3, 1)); b.vx = -Math.abs(b.vx) * .82 - rnd(3, 8); }
      b.sq *= Math.exp(-dt * 7.5);
      if (b.ring > 0) b.ring = Math.max(0, b.ring - dt * 2.6);
      if (b.y + b.r < -6) {
        const side = b.side;
        bubbles[i] = makeBubble(side, true);
      } else if (b.y - b.r > DOC + 170) {
        b.y = DOC + b.r + 170; b.vy = Math.min(b.vy, b.rise);
      }
    }
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < bubbles.length; i++) {
        const a = bubbles[i];
        for (let j = i + 1; j < bubbles.length; j++) {
          const b = bubbles[j];
          if (a.side !== b.side) continue;
          let dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r + .6;
          let d2 = dx * dx + dy * dy;
          if (d2 >= min * min) continue;
          let d = Math.sqrt(d2), nx = 0, ny = 1;
          if (d > .001) { nx = dx / d; ny = dy / d; } else d = 0;
          const overlap = min - d, ma = a.r * a.r, mb = b.r * b.r, tm = ma + mb, wa = mb / tm, wb = ma / tm;
          a.x -= nx * overlap * wa; a.y -= ny * overlap * wa;
          b.x += nx * overlap * wb; b.y += ny * overlap * wb;
          const la = lane(a), lb = lane(b);
          a.x = clamp(a.x, la[0], la[1]); b.x = clamp(b.x, lb[0], lb[1]);
          dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < min) {
            const rem = min - d + .2;
            if (a.y <= b.y) { a.y -= rem * wa; b.y += rem * wb; }
            else { a.y += rem * wa; b.y -= rem * wb; }
          }
          if (pass === 0) {
            const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (vn < 0) {
              const imp = -(1 + .82) * vn / (1 / ma + 1 / mb);
              a.vx -= imp * nx / ma; a.vy -= imp * ny / ma;
              b.vx += imp * nx / mb; b.vy += imp * ny / mb;
              const p = clamp(-vn / 16, 0, 1);
              if (p > .12) { impact(a, -nx, -ny, p); impact(b, nx, ny, p); }
            }
          }
        }
      }
    }
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      if (d.ring) {
        d.life -= dt * 2.3;
      } else {
        const damp = Math.exp(-dt * 2.4);
        d.vx *= damp; d.vy *= damp;
        d.x += d.vx * dt; d.y += (d.vy - 18) * dt;
        d.life -= dt * d.decay;
      }
      if (d.life <= 0) drops.splice(i, 1);
    }
  }

  function impact(b, nx, ny, p) {
    if (p >= b.sq) { b.sq = p; b.nx = nx; b.ny = ny; b.ring = Math.max(b.ring, p); }
  }

  function pop(i) {
    const b = bubbles[i];
    drops.push({ x: b.x, y: b.y, vx: 0, vy: 0, r: b.r, k: b.k, life: 1, ring: true });
    const n = 6 + Math.round((b.r / RMAX) * 4);
    for (let j = 0; j < n; j++) {
      const a = rnd(0, TAU), sp = rnd(45, 165);
      drops.push({
        x: b.x + Math.cos(a) * b.r * .55, y: b.y + Math.sin(a) * b.r * .55,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rnd(8, 46),
        r: rnd(2, 5.5), k: (Math.random() * 3) | 0, life: 1, decay: rnd(1.4, 2.3), ring: false,
      });
    }
    if (drops.length > 90) drops.splice(0, drops.length - 90);
    bubbles[i] = makeBubble(b.side, true);
  }

  function draw() {
    if (!W || !H) return;
    const spr = getSprites();
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      const y = b.y - sy;
      if (y + b.r < -12 || y - b.r > H + 12) continue;
      const fadeIn = clamp((DOC - b.y + b.r) / 220, 0, 1);
      const fadeOut = clamp((b.y + b.r) / 300, 0, 1);
      const alpha = b.a * fadeIn * fadeOut;
      if (alpha <= .01) continue;
      const s = b.r / R * SPRITE;
      ctx.save();
      ctx.translate(b.x, y);
      if (b.sq > .02) {
        const k = 1 - .16 * b.sq, t = 1 + .1 * b.sq, nx = b.nx, ny = b.ny;
        ctx.transform(k * nx * nx + t * ny * ny, (k - t) * nx * ny, (k - t) * nx * ny, k * ny * ny + t * nx * nx, 0, 0);
      }
      if (b.ring > .02) {
        const rs = s * (1 + .22 * (1 - b.ring));
        ctx.globalAlpha = alpha * b.ring * .5;
        ctx.drawImage(spr[b.k], -rs / 2, -rs / 2, rs, rs);
      }
      ctx.globalAlpha = alpha;
      ctx.drawImage(spr[b.k], -s / 2, -s / 2, s, s);
      ctx.restore();
    }
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i], yy = d.y - sy;
      if (yy + d.r * 2.6 < 0 || yy - d.r * 2.6 > H) continue;
      const rr = d.ring ? d.r * (1 + 1.15 * (1 - d.life)) : d.r;
      const ds = rr / R * SPRITE;
      ctx.globalAlpha = d.ring ? d.life * d.life * .6 : Math.min(1, d.life * 1.5) * .9;
      ctx.drawImage(spr[d.k], d.x - ds / 2, yy - ds / 2, ds, ds);
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(.04, Math.max(0, (now - last) / 1000));
    last = now;
    step(dt);
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (!enabled || running || reduced.matches || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }
  function setEnabled(v) {
    enabled = !!v;
    try { localStorage.setItem(PREF_KEY, enabled ? 'on' : 'off'); } catch (e) {}
    syncToggle();
    if (enabled) {
      if (reduced.matches) return;
      canvas.style.display = '';
      fit();
      draw();
      start();
    } else {
      stop();
      ctx.clearRect(0, 0, W, H);
      canvas.style.display = 'none';
    }
  }
  if (toggleBtn) toggleBtn.addEventListener('click', () => setEnabled(!enabled));

  fit();
  if (enabled) { draw(); start(); } else canvas.style.display = 'none';
  addEventListener('pointerdown', (e) => {
    if (!enabled || (e.button !== undefined && e.button !== 0) || !bubbles.length) return;
    const t = e.target;
    if (t && t.closest && t.closest('a,button,input,textarea,select,label,summary,[role="button"]')) return;
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i], dx = e.clientX - b.x, dy = e.clientY - (b.y - sy);
      if (dx * dx + dy * dy <= b.r * b.r) { pop(i); return; }
    }
  }, { passive: true });
  let pending = 0;
  const scheduleFit = () => {
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      fit();
      if (!running && enabled) draw();
    });
  };
  addEventListener('resize', scheduleFit, { passive: true });
  if (typeof ResizeObserver !== 'undefined') { const ro = new ResizeObserver(scheduleFit); ro.observe(document.body); ro.observe(document.documentElement); }
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  const onPref = () => {
    if (reduced.matches) {
      stop();
      ctx.clearRect(0, 0, W, H);
      canvas.style.display = 'none';
    } else if (enabled) {
      canvas.style.display = '';
      start();
    }
  };
  if (reduced.addEventListener) reduced.addEventListener('change', onPref);
}
