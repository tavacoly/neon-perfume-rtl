/* main.js
   کدهای عمومی UI: رندر محصولات در صفحات، هندل کردن افزودن به سبد از لیست،
   رندر جزئیات محصول در product.html و سایر تعاملات ساده.
*/

const main = (function(){
  /* رندر کارت محصول (برای شبکه) */
  function createProductCard(p){
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <img class="product-thumb" src="${p.images[0]}" alt="${p.alt}">
      <div class="product-meta">
        <div>
          <h4 class="product-title">${p.name}</h4>
          <div class="muted">${p.short}</div>
        </div>
        <div style="text-align:left">
          <div class="product-price">${p.price.toLocaleString('fa-IR')} تومان</div>
          <div class="product-actions">
            <button class="btn primary add-to-cart" data-id="${p.id}">افزودن</button>
            <a class="btn outline" href="product.html?id=${p.id}">جزئیات</a>
          </div>
        </div>
      </div>
    `;
    return div;
  }

  /* رندر محصولات در بخش featured (index) */
  function renderFeatured(){
    const featured = document.getElementById('featuredGrid');
    if (!featured) return;
    // انتخاب 4 محصول اول یا کل
    const list = PRODUCTS.slice(0, 4);
    featured.innerHTML = '';
    list.forEach(p => {
      const node = createProductCard(p);
      featured.appendChild(node);
    });
    attachAddEvents();
  }

  /* رندر محصولات کامل (صفحه products) */
  function renderProductsGrid(filter = { q:'', category:'all', sort:'popular' }){
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    let list = PRODUCTS.slice();

    // فیلتر دسته
    if (filter.category && filter.category !== 'all'){
      list = list.filter(p => p.category === filter.category);
    }
    // جستجو
    if (filter.q && filter.q.trim()){
      const q = filter.q.trim().toLowerCase();
      list = list.filter(p => (p.name + ' ' + p.short + ' ' + p.long).toLowerCase().includes(q));
    }
    // مرتب‌سازی نمونه
    if (filter.sort === 'price-asc') list.sort((a,b)=>a.price-b.price);
    if (filter.sort === 'price-desc') list.sort((a,b)=>b.price-a.price);
    // پیش‌فرض: popular (نه مرتب‌سازی خاص)

    grid.innerHTML = '';
    list.forEach(p => grid.appendChild(createProductCard(p)));
    attachAddEvents();
  }

  function attachAddEvents(){
    document.querySelectorAll('.add-to-cart').forEach(b => {
      b.addEventListener('click', (e) => {
        const id = Number(e.currentTarget.dataset.id);
        cart.add(id, 1);
        // اعلان کوچک
        flashMessage('به سبد اضافه شد');
      });
    });
  }

  function flashMessage(text='انجام شد'){
    const f = document.createElement('div');
    f.className = 'flash';
    f.textContent = text;
    Object.assign(f.style, {
      position: 'fixed',
      left: '50%',
      transform: 'translateX(-50%)',
      bottom: '30px',
      background: 'linear-gradient(90deg,var(--neon-cyan),var(--neon-pink))',
      color: '#05050a',
      padding: '8px 16px',
      borderRadius: '999px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
      zIndex: 120
    });
    document.body.appendChild(f);
    setTimeout(()=> f.style.opacity = '0', 1500);
    setTimeout(()=> f.remove(), 2000);
  }

  /* نمایش جزئیات محصول بر اساس query string در product.html */
  function renderProductDetailFromQuery(){
    const el = document.getElementById('productDetail');
    if (!el) return;
    const params = new URLSearchParams(location.search);
    const id = Number(params.get('id'));
    if (!id){
      el.innerHTML = '<div class="glass">محصول پیدا نشد.</div>';
      return;
    }
    const p = PRODUCTS.find(x => x.id === id);
    if (!p){
      el.innerHTML = '<div class="glass">محصول پیدا نشد.</div>';
      return;
    }
    el.innerHTML = `
      <div class="product-gallery">
        <img id="galleryMain" class="gallery-main" src="${p.images[0]}" alt="${p.alt}">
        <div id="galleryThumbs" class="gallery-thumbs">
          ${p.images.map((s, i) => `<img src="${s}" class="${i===0?'active':''}" data-src="${s}" alt="${p.alt}">`).join('')}
        </div>
      </div>

      <div class="product-info glass">
        <h2>${p.name}</h2>
        <div class="muted">کد محصول: ${p.sku} • دسته: ${p.category}</div>
        <p style="margin-top:12px">${p.long}</p>
        <div style="margin-top:14px;font-weight:800;font-size:1.1rem;color:var(--neon-pink)">${p.price.toLocaleString('fa-IR')} تومان</div>

        <div style="margin-top:16px;display:flex;gap:10px;align-items:center">
          <div>
            <input id="qtyInput" type="number" min="1" value="1" style="width:80px;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.04);background:transparent;color:var(--text)">
          </div>
          <button id="addToCartBtn" class="btn primary">افزودن به سبد</button>
          <a class="btn outline" href="cart.html">رفتن به سبد</a>
        </div>
      </div>
    `;

    // Gallery interactions
    const thumbs = document.getElementById('galleryThumbs');
    const mainImg = document.getElementById('galleryMain');
    thumbs.querySelectorAll('img').forEach(img => {
      img.addEventListener('click', (e) => {
        const src = e.currentTarget.dataset.src;
        mainImg.src = src;
        thumbs.querySelectorAll('img').forEach(x => x.classList.remove('active'));
        e.currentTarget.classList.add('active');
      });
    });

    // add to cart
    document.getElementById('addToCartBtn').addEventListener('click', () => {
      const qty = Math.max(1, Number(document.getElementById('qtyInput').value) || 1);
      cart.add(p.id, qty);
      flashMessage('به سبد اضافه شد');
    });
  }

  /* صفحه محصولات: اتصال فیلترها و جستجو */
  function initProductsPage(){
    const search = document.getElementById('searchInput');
    const cat = document.getElementById('categoryFilter');
    const sort = document.getElementById('sortSelect');

    if (!document.getElementById('productsGrid')) return;
    renderProductsGrid();

    [search, cat, sort].forEach(el => {
      if (!el) return;
      el.addEventListener('input', () => {
        const f = {
          q: search ? search.value : '',
          category: cat ? cat.value : 'all',
          sort: sort ? sort.value : 'popular'
        };
        renderProductsGrid(f);
      });
      el.addEventListener('change', () => {
        const f = {
          q: search ? search.value : '',
          category: cat ? cat.value : 'all',
          sort: sort ? sort.value : 'popular'
        };
        renderProductsGrid(f);
      });
    });
  }

  /* صفحه اصلی: رندر featured و تنظیمات اولیه */
  function initIndex(){
    renderFeatured();
  }

  /* صفحه سبد: رندر لیست */
  function initCartPage(){
    // cart.js رندر را انجام می‌دهد.
  }

  /* صفحه تسویه: رندر خلاصه */
  function renderCheckoutSummary(){
    // cart.js انجام می‌دهد
    cartUI.renderCheckoutSummary();
  }

  /* init عمومی */
  document.addEventListener('DOMContentLoaded', () => {
    // اجرا در همه صفحات
    renderFeatured();
    initProductsPage();
    // شمارنده سبد
    const mini = document.getElementById('cartCount');
    if (mini) mini.textContent = cart.count();
  });

  // API عمومی
  return {
    renderProductDetailFromQuery,
    renderCheckoutSummary
  };
})();