/* Ramin Sadat - product store loader */
(async function () {
  const grid = document.querySelector('#productGrid, #storeGrid, [data-product-grid]');
  if (!grid) return;

  const search = document.querySelector('#productSearch, [data-product-search]');
  const filters = document.querySelectorAll('[data-product-filter]');
  let products = [];
  let activeCategory = 'همه';

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  function render() {
    const term = (search?.value || '').trim().toLocaleLowerCase();
    const shown = products.filter(p => {
      const matchesCategory = activeCategory === 'همه' || p.category === activeCategory;
      const haystack = `${p.name || ''} ${p.description || ''} ${p.category || ''}`.toLocaleLowerCase();
      return matchesCategory && haystack.includes(term);
    });

    if (!shown.length) {
      grid.innerHTML = '<p class="store-empty">فعلاً محصولی در این دسته ثبت نشده است.</p>';
      return;
    }

    grid.innerHTML = shown.map(p => `
      <article class="product-card">
        <a class="product-image-link" href="${escapeHTML(p.url || '#')}" target="_blank" rel="noopener noreferrer">
          <img class="product-image" src="${escapeHTML(p.image || '')}" alt="${escapeHTML(p.name)}" loading="lazy">
        </a>
        <div class="product-info">
          <span class="product-category">${escapeHTML(p.category || 'محصول')}</span>
          <h3>${escapeHTML(p.name || 'محصول جدید')}</h3>
          <p>${escapeHTML(p.description || '')}</p>
          ${p.price ? `<strong class="product-price">${escapeHTML(p.price)}</strong>` : ''}
          <a class="product-button" href="${escapeHTML(p.url || '#')}" target="_blank" rel="nofollow sponsored noopener">مشاهده محصول ↗</a>
        </div>
      </article>`).join('');
  }

  try {
    const response = await fetch('products.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('products.json not found');
    const data = await response.json();
    products = Array.isArray(data) ? data : (Array.isArray(data.products) ? data.products : []);
    render();
  } catch (error) {
    grid.innerHTML = '<p class="store-empty">بارگذاری محصولات انجام نشد. فایل products.json را بررسی کنید.</p>';
  }

  search?.addEventListener('input', render);
  filters.forEach(button => button.addEventListener('click', () => {
    activeCategory = button.dataset.productFilter || 'همه';
    filters.forEach(item => item.classList.toggle('active', item === button));
    render();
  }));
})();
