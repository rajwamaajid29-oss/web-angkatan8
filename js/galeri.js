/* ==========================================================================
   GENERATION X8 - GALERI JS
   Filter: Semua / Ikhwan / Akhwat. Urutan foto selang-seling (lihat data/galeri.js).
   ========================================================================== */

let currentFilteredGallery = [...GALERI];
let activeFilter = 'Semua';

const FILTERS = [
  { key: 'Semua', label: 'Semua' },
  { key: 'Ikhwan', label: 'Ikhwan' },
  { key: 'Akhwat', label: 'Akhwat' }
];

function renderChips() {
  const count = k => k === 'Semua' ? GALERI.length : GALERI.filter(g => g.kategori === k).length;
  html($('#gChips'), FILTERS.map(f => `
    <button type="button" role="tab" class="g-chip${f.key === activeFilter ? ' on' : ''}" data-k="${f.key}" aria-selected="${f.key === activeFilter}">
      <span>${f.label}</span><em>${count(f.key)}</em>
    </button>
  `).join(''));
}

function renderGallery() {
  currentFilteredGallery = GALERI.filter(g => activeFilter === 'Semua' || g.kategori === activeFilter);
  setupLightbox(currentFilteredGallery);

  if (!currentFilteredGallery.length) {
    html($('#gGrid'), `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
        <h4>Belum ada foto dalam kategori ini</h4>
        <p>Silakan pilih kategori lain di atas.</p>
      </div>
    `);
    return;
  }

  html($('#gGrid'), currentFilteredGallery.map((g, idx) => `
    <div class="gallery-item in" data-idx="${idx}" tabindex="0" role="button" aria-label="Lihat foto: ${esc(g.caption)}">
      <div class="gallery-img-box">
        <img src="${g.src}" alt="${esc(g.caption)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=avatar(this.alt)">
      </div>
      <div class="gallery-overlay"></div>
    </div>
  `).join(''));
}

$('#gChips').onclick = e => {
  const b = e.target.closest('.g-chip');
  if (!b || b.dataset.k === activeFilter) return;
  activeFilter = b.dataset.k;
  renderChips();
  renderGallery();
};

$('#gGrid').onclick = e => {
  const item = e.target.closest('.gallery-item');
  if (item) showLightbox(+item.dataset.idx);
};

$('#gGrid').onkeydown = e => {
  if (e.key === 'Enter' || e.key === ' ') {
    const item = e.target.closest('.gallery-item');
    if (item) {
      e.preventDefault();
      showLightbox(+item.dataset.idx);
    }
  }
};

renderChips();
renderGallery();
