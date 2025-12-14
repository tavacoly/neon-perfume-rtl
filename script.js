// داده نمونه محصولات (هر محصول چند تصویر برای گالری) - تصاویر از پوشه محلی images/
const products = [
  {
    id:1,
    name:"عطر گل رز",
    price:220000,
    category:"floral",
    desc:"نت‌های گلی و ملایم؛ مناسب روزمره",
    images:[
      "images/perfume-1.svg",
      "images/perfume-2.svg",
      "images/perfume-3.svg"
    ]
  },
  {
    id:2,
    name:"عطر شرقی لوکس",
    price:450000,
    category:"oriental",
    desc:"شیرین و شرقی با رایحه وانیل و چوب",
    images:[
      "images/perfume-2.svg",
      "images/perfume-3.svg",
      "images/perfume-1.svg"
    ]
  },
  {
    id:3,
    name:"عطر چوبی مردانه",
    price:300000,
    category:"woody",
    desc:"چوب سدر و خس خس؛ مناسب شب",
    images:[
      "images/perfume-3.svg",
      "images/perfume-4.svg",
      "images/perfume-5.svg"
    ]
  },
  {
    id:4,
    name:"عطر مرکباتی",
    price:180000,
    category:"fresh",
    desc:"خنک و شاداب؛ نت‌های مرکبات",
    images:[
      "images/perfume-4.svg",
      "images/perfume-5.svg",
      "images/perfume-6.svg"
    ]
  },
  {
    id:5,
    name:"ادکلن گل یاس",
    price:240000,
    category:"floral",
    desc:"رایحه‌ای لطیف از یاس و گل‌های سفید",
    images:[
      "images/perfume-5.svg",
      "images/perfume-6.svg",
      "images/perfume-1.svg"
    ]
  },
  {
    id:6,
    name:"عطر شرقی-چوبی",
    price:350000,
    category:"oriental",
    desc:"ترکیب چوب و ادویه؛ گرم و پیچیده",
    images:[
      "images/perfume-6.svg",
      "images/perfume-1.svg",
      "images/perfume-2.svg"
    ]
  }
];

// وضعیت سبد خرید در localStorage
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// المنت‌ها
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartClose = document.getElementById('cartClose');
const cartItemsEl = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const searchInput = document.getElementById('searchInput');
const catBtns = document.querySelectorAll('.cat-btn');
const shopNow = document.getElementById('shopNow');

// مودال
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalAdd = document.getElementById('modalAdd');
const modalThumbs = document.getElementById('modalThumbs');
const modalCategory = document.getElementById('modalCategory');
const modalWishlist = document.getElementById('modalWishlist');

let currentFilter = 'all';
let currentSearch = '';
let modalProductId = null;

// تابع کمکی برای نمایش عدد به فرمت فارسی
function formatPrice(n){
  return n.toLocaleString('fa-IR');
}

// رندر محصولات
function renderProducts(list){
  productsGrid.innerHTML = '';
  list.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'product-card';
    const imgSrc = p.images && p.images[0] ? p.images[0] : 'images/perfume-1.svg';
    card.innerHTML = `
      <img src="${imgSrc}" alt="${p.name}" loading="lazy" />
      <div class="product-info">
        <h4>${p.name}</h4>
        <p class="muted">${p.desc}</p>
      </div>
      <div class="product-bottom">
        <div>
          <div class="badge">${p.category}</div>
        </div>
        <div>
          <div class="price">${formatPrice(p.price)} تومان</div>
          <div style="margin-top:6px">
            <button class="btn add-btn" data-id="${p.id}">افزودن</button>
            <button class="btn details-btn" data-id="${p.id}">جزئیات</button>
          </div>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  // الحاق رویدادها
  document.querySelectorAll('.add-btn').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = Number(e.target.dataset.id);
      addToCart(id);
    });
  });
  document.querySelectorAll('.details-btn').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = Number(e.target.dataset.id);
      openModal(id);
    });
  });
}

// فیلتر و جستجو
function getFilteredProducts(){
  return products.filter(p=>{
    const matchesCat = currentFilter === 'all' ? true : p.category === currentFilter;
    const q = currentSearch.trim().toLowerCase();
    const matchesSearch = q === '' ? true : (p.name + ' ' + p.desc).toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });
}

// سبد خرید
function addToCart(id, qty=1){
  const prod = products.find(p=>p.id===id);
  if(!prod) return;
  const existing = cart.find(i=>i.id===id);
  if(existing){
    existing.qty += qty;
  } else {
    cart.push({ id:prod.id, name:prod.name, price:prod.price, image:prod.images[0], qty });
  }
  saveCart();
  renderCart();
  showCart();
}

function saveCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart(){
  cartItemsEl.innerHTML = '';
  if(cart.length===0){
    cartItemsEl.innerHTML = '<p class="muted">سبد شما خالی است.</p>';
  } else {
    cart.forEach(item=>{
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="meta">
          <div><strong>${item.name}</strong></div>
          <div class="muted">${formatPrice(item.price)} تومان</div>
        </div>
        <div class="qty-controls">
          <button class="qty-dec" data-id="${item.id}">−</button>
          <div class="qty-number">${item.qty}</div>
          <button class="qty-inc" data-id="${item.id}">+</button>
          <button class="remove" data-id="${item.id}" title="حذف">🗑</button>
        </div>
      `;
      cartItemsEl.appendChild(el);
    });

    // الحاق رویدادها
    document.querySelectorAll('.qty-inc').forEach(b=> b.addEventListener('click', e=>{
      const id = Number(e.target.dataset.id);
      updateQty(id, +1);
    }));
    document.querySelectorAll('.qty-dec').forEach(b=> b.addEventListener('click', e=>{
      const id = Number(e.target.dataset.id);
      updateQty(id, -1);
    }));
    document.querySelectorAll('.remove').forEach(b=> b.addEventListener('click', e=>{
      const id = Number(e.target.dataset.id);
      removeFromCart(id);
    }));
  }

  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0);
  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = cart.reduce((s,i)=> s + i.qty, 0);
}

// به‌روزرسانی تعداد
function updateQty(id, delta){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) removeFromCart(id);
  saveCart();
  renderCart();
}

// حذف
function removeFromCart(id){
  cart = cart.filter(i=>i.id!==id);
  saveCart();
  renderCart();
}

// باز/بستن سبد
function showCart(){
  cartDrawer.classList.add('show');
  cartDrawer.classList.remove('hidden');
  cartDrawer.setAttribute('aria-hidden','false');
}
function hideCart(){
  cartDrawer.classList.remove('show');
  cartDrawer.classList.add('hidden');
  cartDrawer.setAttribute('aria-hidden','true');
}

// مودال (با گالری)
function openModal(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  modalProductId = id;
  // تصویر اصلی
  modalImage.src = p.images[0];
  modalTitle.textContent = p.name;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = formatPrice(p.price) + ' تومان';
  modalCategory.textContent = p.category;
  // ساختن تامبنیل‌ها
  modalThumbs.innerHTML = '';
  p.images.forEach((src, idx)=>{
    const t = document.createElement('img');
    t.src = src;
    t.alt = p.name + ' ' + (idx+1);
    if(idx === 0) t.classList.add('active');
    t.addEventListener('click', ()=> {
      modalImage.src = src;
      modalThumbs.querySelectorAll('img').forEach(x=> x.classList.remove('active'));
      t.classList.add('active');
    });
    modalThumbs.appendChild(t);
  });

  // باز کردن مودال
  productModal.classList.remove('hidden');
  productModal.setAttribute('aria-hidden','false');

  // preload بقیه تصاویر (اختیاری برای تجربه بهتر)
  p.images.slice(1).forEach(s=>{
    const im = new Image();
    im.src = s;
  });
}
function closeModal(){
  productModal.classList.add('hidden');
  productModal.setAttribute('aria-hidden','true');
  modalProductId = null;
}

// wishlist ساده (محلی)
function addToWishlist(id){
  const key = 'wishlist';
  const arr = JSON.parse(localStorage.getItem(key) || '[]');
  if(!arr.includes(id)) arr.push(id);
  localStorage.setItem(key, JSON.stringify(arr));
  alert('به علاقه‌مندی‌ها اضافه شد');
}

// رویدادها
cartBtn.addEventListener('click', ()=> showCart());
cartClose.addEventListener('click', ()=> hideCart());
checkoutBtn.addEventListener('click', ()=> {
  if(cart.length===0){ alert('سبد خرید خالی است'); return; }
  // در اپ واقعی اینجا به صفحه پرداخت می‌رویم
  alert('به صفحه پرداخت هدایت می‌شوید (شبیه‌سازی)');
  cart = [];
  saveCart();
  renderCart();
  hideCart();
});

searchInput.addEventListener('input', (e)=>{
  currentSearch = e.target.value;
  renderProducts(getFilteredProducts());
});

catBtns.forEach(b=>{
  b.addEventListener('click', (e)=>{
    catBtns.forEach(x=>x.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.dataset.cat;
    renderProducts(getFilteredProducts());
  });
});

shopNow.addEventListener('click', ()=> {
  window.scrollTo({ top: document.querySelector('.products-section').offsetTop - 40, behavior:'smooth' });
});

// modal events
modalClose.addEventListener('click', closeModal);
modalAdd.addEventListener('click', ()=>{
  if(modalProductId) addToCart(modalProductId, 1);
  closeModal();
});
modalWishlist.addEventListener('click', ()=>{
  if(modalProductId) addToWishlist(modalProductId);
});
productModal.addEventListener('click', (e)=>{
  if(e.target === productModal) closeModal();
});

// init
renderProducts(getFilteredProducts());
renderCart();