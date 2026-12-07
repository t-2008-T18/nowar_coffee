/* ===== NOWAR CAFÉ — SHARED JS ===== */

/* ---------- BRANCHES (single source of truth) ---------- */
const BRANCHES = [
  {
    name: 'الفرع الأول',
    addr: 'الرمثا - بعد سعيد مول بـ300 متر (بجانب بلانت دونت)',
    phone: '0789889375',
    intl: '962789889375',
    img: 'n_n1.webp',
    map: 'https://maps.app.goo.gl/p6zHBmGjWYR3WDqa9',
    lat: 32.5601,
    lng: 36.0064
  },
  {
    name: 'الفرع الثاني',
    addr: 'الرمثا - طريق بشرى - مقابل قصر أبو حسان',
    phone: '0788080667',
    intl: '962788080667',
    img: 'n_n2.webp',
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('الرمثا طريق بشرى مقابل قصر أبو حسان نوار كافيه'),
    lat: 32.5512,
    lng: 35.9912
  },
  {
    name: 'الفرع الثالث',
    addr: 'الرمثا - شارع البتراء - مقابل الدفاع المدني (عند محطة ثمين الربيع)',
    phone: '',   // ← ضيفي رقم الفرع الثالث هنا (مثال: 0791234567)
    intl: '',    // ← ونفس الرقم بالصيغة الدولية (مثال: 962791234567)
    img: 'n_n3.webp',
    map: 'https://share.google/5GVhwC8mDBp1u74kG'
  }
];

/* واتساب الفرع (لو الفرع ما إله رقم نستخدم رقم الفرع الأول) */
function branchWa(b){ return b.intl || BRANCHES[0].intl; }
/* أزرار الفرع: الاتصال/واتساب بتظهر بس إذا الفرع إله رقم */
function branchActionsHtml(b, cls){
  return (b.phone ? `<a ${cls||''} href="https://wa.me/${b.intl}" target="_blank" rel="noopener">💬 واتساب</a><a href="tel:${b.phone}">📞 اتصال</a>` : '')
       + `<a href="${b.map}" target="_blank" rel="noopener">🗺️ الموقع</a>`;
}
const FACEBOOK_URL = 'https://www.facebook.com/NowarCafe/?locale=ar_AR';
const INSTAGRAM_URL = 'https://www.instagram.com/nowar.coffee/';
const MANAGEMENT = [
  { name: 'نضال الزعبي', phone: '0795843039' },
  { name: 'نوار الروسان', phone: '0795199124' }
];
/* Approximate center of Al-Ramtha city, used as default for the order location-picker map */
const RAMTHA_CENTER = { lat: 32.5556, lng: 35.9981 };

/* ---------- ADD TO CART (global helper used by menu page) ---------- */
function addToCart(item) {
  Cart.add(item);
}

/* ---------- CART ---------- */
const Cart = {
  items: (() => { try { const x = JSON.parse(localStorage.getItem('nowar_cart') || '[]');
    return Array.isArray(x) ? x.filter(i => i && typeof i.id === 'string' && typeof i.name === 'string' && Number.isFinite(i.price) && i.price >= 0 && Number.isInteger(i.qty) && i.qty >= 1 && i.qty <= 50).slice(0, 60) : []; } catch (e) { return []; } })(),
  save() { try { localStorage.setItem('nowar_cart', JSON.stringify(this.items)); } catch (e) {} },
  add(item) {
    const ex = this.items.find(i => i.id === item.id);
    if (ex) ex.qty = Math.min(50, ex.qty + 1);
    else this.items.push({ ...item, qty: 1 });
    this.save();
    this.updateBadge();
    showToast(`✓  أُضيف "${item.name}" للسلة`);
    animateCartBadge();
  },
  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save(); this.updateBadge();
  },
  updateQty(id, delta) {
    const it = this.items.find(i => i.id === id);
    if (!it) return;
    it.qty = Math.min(50, it.qty + delta);
    if (it.qty < 1) this.remove(id);
    else { this.save(); this.updateBadge(); }
  },
  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },
  updateBadge() {
    const b = document.getElementById('cartCount');
    if (!b) return;
    const c = this.count();
    b.textContent = c;
    b.classList.toggle('visible', c > 0);
  }
};

/* ---------- TOAST ---------- */
function showToast(msg, dur = 3000) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast'; t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), dur);
}

/* ---------- CART BADGE BOUNCE ---------- */
function animateCartBadge() {
  const b = document.getElementById('cartCount');
  if (!b) return;
  b.style.transform = 'scale(1.6)';
  setTimeout(() => b.style.transform = '', 300);
}

/* ---------- PAGE TRANSITION ---------- */
function navigateTo(url) {
  const overlay = document.getElementById('page-transition');
  if (!overlay) { window.location.href = url; return; }
  overlay.classList.add('active');
  setTimeout(() => { window.location.href = url; }, 480);
}

/* ---------- REVEAL ON SCROLL ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ---------- NAV SCROLL EFFECT ---------- */
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 40
      ? 'rgba(14,10,6,0.97)'
      : 'rgba(14,10,6,0.88)';
  }, { passive: true });
}

/* ---------- ACTIVE NAV LINK ---------- */
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === page || (page === '' && href === 'index.html'));
  });
}

/* ---------- SMOOTH ENTRY ---------- */
function pageEnter() {
  const overlay = document.getElementById('page-transition');
  if (overlay) {
    requestAnimationFrame(() => {
      overlay.classList.remove('active');
    });
  }
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  });
}

/* ---------- FOOTER: BRANCHES + SOCIAL LINKS ---------- */
function renderFooterExtras() {
  // Branches block (any element with id="branchesFooter")
  const wrap = document.getElementById('branchesFooter');
  if (wrap) {
    wrap.innerHTML = BRANCHES.map(b => `
      <div class="branch-mini">
        <div class="branch-mini-name">📍 ${b.name}</div>
        <div class="branch-mini-addr">${b.addr}</div>
        <div class="branch-mini-actions">${branchActionsHtml(b)}</div>
      </div>`).join('');
  }

  // Management block (any element with id="managementFooter")
  const mgmt = document.getElementById('managementFooter');
  if (mgmt) {
    mgmt.innerHTML = `
      <div class="mgmt-title">الإدارة</div>
      <div class="mgmt-list">
        ${MANAGEMENT.map(m => `<a href="tel:${m.phone}" class="mgmt-item">👤 ${m.name} <span dir="ltr">${m.phone}</span></a>`).join('')}
      </div>`;
  }

  // Social icons: data-type="fb" | "wa" | "call" | "ig"
  document.querySelectorAll('.social-icon[data-type]').forEach(a => {
    const type = a.dataset.type;
    if (type === 'fb') { a.href = FACEBOOK_URL; a.target = '_blank'; a.rel = 'noopener'; }
    if (type === 'wa') { a.href = `https://wa.me/${BRANCHES[0].intl}`; a.target = '_blank'; a.rel = 'noopener'; }
    if (type === 'call') { a.href = `tel:${BRANCHES[0].phone}`; }
    if (type === 'ig') { a.href = INSTAGRAM_URL; a.target = '_blank'; a.rel = 'noopener'; }
  });
}

/* ---------- SCROLL PROGRESS BAR ---------- */
function initScrollProgress() {
  let bar = document.getElementById('scrollProgress');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'scrollProgress';
    document.body.appendChild(bar);
  }
  const update = () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop || document.body.scrollTop;
    const height = doc.scrollHeight - doc.clientHeight;
    bar.style.width = height > 0 ? (scrolled / height * 100) + '%' : '0%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- BUTTON RIPPLE EFFECT ---------- */
function initRipple() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('.btn, .tab-btn, .add-btn, .checkout-btn, .bf-btn, .toggle-pill, .nav-cart-btn');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}

/* ---------- FLYING CUP: fun add-to-cart animation ---------- */
function flyToCart(sourceEl, emoji) {
  const cartBtn = document.querySelector('.nav-cart-btn');
  if (!cartBtn || !sourceEl) return;
  const startRect = sourceEl.getBoundingClientRect();
  const endRect = cartBtn.getBoundingClientRect();
  const flyer = document.createElement('div');
  flyer.className = 'fly-cup';
  flyer.textContent = emoji || '☕';
  flyer.style.left = (startRect.left + startRect.width / 2) + 'px';
  flyer.style.top = (startRect.top + startRect.height / 2) + 'px';
  document.body.appendChild(flyer);
  requestAnimationFrame(() => {
    flyer.style.left = (endRect.left + endRect.width / 2) + 'px';
    flyer.style.top = (endRect.top + endRect.height / 2) + 'px';
    flyer.style.opacity = '0.15';
    flyer.style.fontSize = '0.6rem';
    flyer.style.transform = 'translate(-50%,-50%) rotate(340deg)';
  });
  setTimeout(() => flyer.remove(), 750);
}

/* ---------- FOOTER CREDIT LINE ---------- */
function renderFooterCredit() {
  const copy = document.querySelector('.footer-copy');
  if (copy && !document.querySelector('.footer-credit')) {
    const credit = document.createElement('div');
    credit.className = 'footer-credit';
    credit.innerHTML = 'Designed by <span>TURKYEH_KAMAL</span>';
    copy.insertAdjacentElement('afterend', credit);
  }
}

/* ---------- MOBILE NAV BURGER ---------- */
function initBurger() {
  const burger = document.querySelector('.nav-burger');
  const links = document.querySelector('.nav-links');
  if (!burger || !links) return;
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  pageEnter();
  initReveal();
  initNav();
  initBurger();
  setActiveNav();
  Cart.updateBadge();
  renderFooterExtras();
  renderFooterCredit();
  initScrollProgress();
  initRipple();
});