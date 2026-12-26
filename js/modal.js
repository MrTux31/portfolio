let state = { items: [], currentIndex: 0, imageIndex: 0, lastFocused: null, onCloseCallback: null },
  els = {};
export function initModal() {
  els = {
    backdrop: document.getElementById('detail-modal'),
    dialog: document.getElementById('modal-dialog'),
    title: document.getElementById('modal-title'),
    context: document.getElementById('modal-context'),
    closeBtn: document.getElementById('modal-close'),
    scrollArea: document.getElementById('modal-scroll'),
    footer: document.getElementById('modal-footer'),
    prevItemBtn: document.getElementById('modal-prev-item'),
    nextItemBtn: document.getElementById('modal-next-item'),
  };
  if (!els.backdrop) return;
  els.closeBtn.addEventListener('click', closeModal);
  els.backdrop.addEventListener('click', (e) => {
    if (e.target === els.backdrop) closeModal();
  });
  els.prevItemBtn.addEventListener('click', () => stepItem(-1));
  els.nextItemBtn.addEventListener('click', () => stepItem(1));
  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      if (isLightboxOpen()) closeLightbox();
      else closeModal();
    } else if (e.key === 'ArrowRight') stepImage(1);
    else if (e.key === 'ArrowLeft') stepImage(-1);
  });
}
export function isOpen() {
  return Boolean(els.backdrop && els.backdrop.classList.contains('is-open'));
}
export function openDetailModal(items, startIndex = 0, options = {}) {
  if (!els.backdrop || !items.length) return;
  state.items = items;
  state.currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
  state.imageIndex = 0;
  state.lastFocused = document.activeElement;
  state.onCloseCallback = options.onClose || null;
  renderCurrentItem();
  els.backdrop.classList.add('is-open');
  els.backdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  els.closeBtn.focus();
}
export function closeModal() {
  if (!isOpen()) return;
  closeLightbox();
  els.backdrop.classList.remove('is-open');
  els.backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') state.lastFocused.focus();
  if (typeof state.onCloseCallback === 'function') state.onCloseCallback();
}
function stepItem(d) {
  if (state.items.length < 2) return;
  state.currentIndex = (state.currentIndex + d + state.items.length) % state.items.length;
  state.imageIndex = 0;
  renderCurrentItem();
  els.scrollArea.scrollTop = 0;
}
function stepImage(d) {
  const images = state.items[state.currentIndex]?.images || [];
  if (images.length < 2) return;
  state.imageIndex = (state.imageIndex + d + images.length) % images.length;
  updateGalleryImage();
}
function renderCurrentItem() {
  const item = state.items[state.currentIndex];
  if (!item) return;
  els.title.textContent = item.title;
  els.context.textContent = item.context || item.period || '';
  const images = item.images || [];
  const hasMultipleItems = state.items.length > 1;
  els.footer.style.display = hasMultipleItems ? 'flex' : 'none';
  if (hasMultipleItems) {
    const labelPrev = item.type === 'experience' ? 'Expérience précédente' : 'Projet précédent';
    const labelNext = item.type === 'experience' ? 'Expérience suivante' : 'Projet suivant';
    els.prevItemBtn.querySelector('span').textContent = labelPrev;
    els.nextItemBtn.querySelector('span').textContent = labelNext;
  }
  const parts = [];
  if (images.length > 0) {
    const first = images[state.imageIndex];
    parts.push(
      `<div class="modal-gallery"><div class="gallery-stage"><img id="modal-main-img" src="${first.src}" alt="${escapeAttr(first.caption || item.title)}" title="Cliquer pour agrandir" />${images.length > 1 ? '<button type="button" class="gallery-nav-btn gallery-prev" id="gallery-prev" aria-label="Image précédente"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button><button type="button" class="gallery-nav-btn gallery-next" id="gallery-next" aria-label="Image suivante"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>' : ''}<button type="button" class="gallery-zoom-btn" id="gallery-zoom" aria-label="Agrandir l’image" title="Agrandir l’image"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg></button></div><div class="gallery-caption-bar"><span id="modal-img-caption">${escapeHtml(first.caption || '')}</span><span class="gallery-counter" id="modal-img-counter">${state.imageIndex + 1} / ${images.length}</span></div>${images.length > 1 ? `<div class="gallery-thumbs" id="gallery-thumbs">${images.map((img, i) => `<button type="button" class="gallery-thumb${i === state.imageIndex ? ' is-active' : ''}" data-thumb="${i}" aria-label="Voir image ${i + 1} : ${escapeAttr(img.caption || '')}"><img src="${img.src}" alt="" loading="lazy" /></button>`).join('')}</div>` : ''}</div>`,
    );
  }
  parts.push(`<p class="modal-description">${escapeHtml(item.description)}</p>`);
  if (item.highlights?.length)
    parts.push(
      `<div class="modal-section"><h3>${item.filterTags ? 'Travail réalisé' : 'Mes réalisations'}</h3><ul class="modal-list">${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div>`,
    );
  const boxes = [];
  if (item.challenge) boxes.push({ title: 'Défi technique', text: item.challenge });
  if (item.result) boxes.push({ title: 'Résultat', text: item.result });
  if (item.organization) boxes.push({ title: 'Organisation', text: item.organization });
  if (boxes.length)
    parts.push(
      `<div class="modal-highlights">${boxes.map((b) => `<div class="highlight-box"><h4>${escapeHtml(b.title)}</h4><p>${escapeHtml(b.text)}</p></div>`).join('')}</div>`,
    );
  if (item.technologies?.length)
    parts.push(
      `<div class="modal-section"><h3>Technologies utilisées</h3><div class="modal-tech-list">${item.technologies.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div></div>`,
    );
  if (item.links?.length)
    parts.push(
      `<div class="modal-section"><h3>Liens du projet</h3><div class="modal-links">${item.links.map((l, i) => `<a class="btn ${i === 0 ? 'btn-primary' : 'btn-secondary'} btn-sm" href="${escapeAttr(l.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(l.label)}</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>`).join('')}</div></div>`,
    );
  els.scrollArea.innerHTML = parts.join('');
  document.getElementById('gallery-prev')?.addEventListener('click', () => stepImage(-1));
  document.getElementById('gallery-next')?.addEventListener('click', () => stepImage(1));
  document.getElementById('modal-main-img')?.addEventListener('click', openLightbox);
  document.getElementById('gallery-zoom')?.addEventListener('click', openLightbox);
  document.querySelectorAll('#gallery-thumbs .gallery-thumb').forEach((th) =>
    th.addEventListener('click', () => {
      state.imageIndex = Number(th.dataset.thumb);
      updateGalleryImage();
    }),
  );
}
let lb = null;
function ensureLightbox() {
  if (lb) return lb;
  lb = document.createElement('div');
  lb.className = 'lightbox-backdrop';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-hidden', 'true');
  lb.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Fermer l’image"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button><button type="button" class="gallery-nav-btn lightbox-prev" aria-label="Image précédente"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><img class="lightbox-img" alt="" /><p class="lightbox-caption"></p><button type="button" class="gallery-nav-btn lightbox-next" aria-label="Image suivante"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>';
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });
  lb.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lb.querySelector('.lightbox-prev').addEventListener('click', (e) => {
    e.stopPropagation();
    stepImage(-1);
  });
  lb.querySelector('.lightbox-next').addEventListener('click', (e) => {
    e.stopPropagation();
    stepImage(1);
  });
  document.body.appendChild(lb);
  return lb;
}
function isLightboxOpen() {
  return Boolean(lb && lb.classList.contains('is-open'));
}
function syncLightbox() {
  if (!lb) return;
  const item = state.items[state.currentIndex],
    images = item?.images || [],
    d = images[state.imageIndex];
  if (!d) return;
  const img = lb.querySelector('.lightbox-img');
  img.src = d.src;
  img.alt = d.caption || item.title;
  lb.querySelector('.lightbox-caption').textContent = d.caption || '';
  const show = images.length > 1 ? 'grid' : 'none';
  lb.querySelector('.lightbox-prev').style.display = show;
  lb.querySelector('.lightbox-next').style.display = show;
}
function openLightbox() {
  ensureLightbox();
  syncLightbox();
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  if (!lb) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
}
function updateGalleryImage() {
  const item = state.items[state.currentIndex],
    images = item?.images || [],
    d = images[state.imageIndex];
  if (!d) return;
  const mainImg = document.getElementById('modal-main-img'),
    caption = document.getElementById('modal-img-caption'),
    counter = document.getElementById('modal-img-counter');
  if (mainImg) {
    mainImg.src = d.src;
    mainImg.alt = d.caption || item.title;
  }
  if (caption) caption.textContent = d.caption || '';
  if (counter) counter.textContent = `${state.imageIndex + 1} / ${images.length}`;
  document
    .querySelectorAll('#gallery-thumbs .gallery-thumb')
    .forEach((th, i) => th.classList.toggle('is-active', i === state.imageIndex));
  if (isLightboxOpen()) syncLightbox();
}
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}
