/* cart.js
   مدیریت سبد خرید (Front-end only) — ذخیره در LocalStorage
   API ساده:
     cart.get() -> آرایه آیتم‌ها
     cart.add(productId, qty)
     cart.update(productId, qty)
     cart.remove(productId)
     cart.clear()
     cart.total() -> عدد
     cart.count() -> تعداد کل اقلام
     cart.renderMiniCount() -> به‌روز کردن شمارنده بالای صفحه
   این فایل برای استفاده در تمام صفحات لود می‌شود.
*/

const CART_KEY = 'atrineh_cart_v1';

const cart = (function(){
  // ساختار آیتم: { id, name, price, qty, image }
  let items = JSON.parse(localStorage.getItem(CART_KEY) || '[]');

  function persist(){ localStorage.setItem(CART_KEY, JSON.stringify(items)); }

  function find(id){ return items.find(i => i.id === id); }

  return {
    get: () => items,
    add: (id, qty = 1) => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;
      const ex = find(id);
      if (ex) ex.qty += qty;
      else items.push({ id: product.id, name: product.name, price: product.price, qty, image: product.images[0], sku: product.sku });
      persist();
      cartUI && cartUI.renderMiniCount();
    },
    update: (id, qty) => {
      const it = find(id);
      if (!it) return;
      it.qty = qty;
      if (it.qty <= 0) items = items.filter(i => i.id !== id);
      persist();
      cartUI && cartUI.renderMiniCount();
    },
    remove: (id) => {
      items = items.filter(i => i.id !== id);
      persist();
      cartUI && cartUI.renderMiniCount();
    },
    clear: () => {
      items = [];
      persist();
      cartUI && cartUI.renderMiniCount();
    },
    total: () => items.reduce((s, it) => s + it.price * it.qty, 0),
    count: () => items.reduce((s, it) => s + it.qty, 0)
  };
})();

/* UI helpers — رندر کردن سبد در صفحات مختلف */
const cartUI = (function(){
  function renderMiniCount(){
    const el = document.getElementById('cartCount');
    if (el) el.textContent = cart.count();
  }

  function renderCartPage(){
    const container = document.getElementById('cartItems');
    if (!container) return;
    const items = cart.get();
    container.innerHTML = '';
    if (items.length === 0){
      container.innerHTML = '<div class="glass" style="padding:18px;text-align:center;color:var(--muted)">سبد شما خالی است.</div>';
      updateSummary();
      return;
    }
    items.forEach(it => {
      const node = document.createElement('div');
      node.className = 'cart-item';
      node.innerHTML = `
        <img src="${it.image}" alt="${it.name}">
        <div class="meta">
          <div><strong>${it.name}</strong></div>
          <div class="muted">کد محصول: ${it.sku}</div>
          <div class="muted">${it.price.toLocaleString('fa-IR')} تومان</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn dec" data-id="${it.id}">−</button>
          <div class="qty-number">${it.qty}</div>
          <button class="qty-btn inc" data-id="${it.id}">+</button>
          <button class="qty-btn remove" data-id="${it.id}" title="حذف">🗑</button>
        </div>
      `;
      container.appendChild(node);
    });

    // الحاق رویدادها
    container.querySelectorAll('.inc').forEach(b => b.addEventListener('click', (e) => {
      const id = Number(e.target.dataset.id);
      const current = cart.get().find(i=>i.id===id).qty;
      cart.update(id, current + 1);
      renderCartPage();
    }));
    container.querySelectorAll('.dec').forEach(b => b.addEventListener('click', (e) => {
      const id = Number(e.target.dataset.id);
      const current = cart.get().find(i=>i.id===id).qty;
      cart.update(id, current - 1);
      renderCartPage();
    }));
    container.querySelectorAll('.remove').forEach(b => b.addEventListener('click', (e) => {
      const id = Number(e.target.dataset.id);
      cart.remove(id);
      renderCartPage();
    }));

    updateSummary();
  }

  function updateSummary(){
    const subtotalEl = document.getElementById('summarySubtotal');
    const totalEl = document.getElementById('summaryTotal');
    const shippingEl = document.getElementById('summaryShipping');
    if (subtotalEl) subtotalEl.textContent = cart.total().toLocaleString('fa-IR') + ' تومان';
    if (totalEl) totalEl.textContent = cart.total().toLocaleString('fa-IR') + ' تومان';
    if (shippingEl) shippingEl.textContent = 'رایگان';
  }

  function renderCheckoutSummary(){
    const container = document.getElementById('checkoutSummary');
    if (!container) return;
    const items = cart.get();
    if (items.length === 0){
      container.innerHTML = '<div class="muted">سبد خالی است.</div>';
      return;
    }
    container.innerHTML = items.map(it => `
      <div style="display:flex;justify-content:space-between;margin-bottom:8px">
        <div>${it.name} × ${it.qty}</div>
        <div>${(it.price * it.qty).toLocaleString('fa-IR')} تومان</div>
      </div>
    `).join('') + `<hr><div style="display:flex;justify-content:space-between;font-weight:700">
      <div>قابل پرداخت</div><div>${cart.total().toLocaleString('fa-IR')} تومان</div></div>`;
  }

  return {
    renderMiniCount,
    renderCartPage,
    renderCheckoutSummary,
    updateSummary
  };
})();

/* در بارگذاری صفحات، شمارنده سبد را به‌روز می‌کنیم */
document.addEventListener('DOMContentLoaded', () => {
  cartUI.renderMiniCount();
  cartUI.renderCartPage();
  cartUI.renderCheckoutSummary();
});