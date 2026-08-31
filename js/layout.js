/* ============================================================
   ÑAMY — Header, footer y tarjetas de producto (componentes)
   ============================================================ */

const NAV_LINKS = [
  { href: 'index.html', label: 'Home', key: 'home' },
  { href: 'tienda.html', label: 'Shop', key: 'tienda' },
  { href: 'tienda.html?cat=gatos', label: 'Cats', key: 'gatos' },
  { href: 'tienda.html?cat=perros', label: 'Dogs', key: 'perros' },
  { href: 'tienda.html?cat=conejos', label: 'Rabbits', key: 'conejos' },
];

const CART_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>`;
const SEARCH_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`;

const ANNOUNCE_MESSAGES = [
  '🚚 Envío gratis en pedidos +$50',
  '🎉 Código <b>NAMY26</b> — 50% OFF en tu primer pedido',
  '🐾 Suscribite y ahorrá 5% para siempre',
];

function renderAnnounceBar(){
  if (document.getElementById('announceBar')) return;
  const bar = document.createElement('div');
  bar.className = 'announce-bar';
  bar.id = 'announceBar';
  bar.innerHTML = `<div class="announce-track">${[...ANNOUNCE_MESSAGES, ...ANNOUNCE_MESSAGES].map(m => `<span>${m}</span>`).join('')}</div>`;
  document.body.insertBefore(bar, document.body.firstChild);
}

function renderHeader(activeKey){
  renderAnnounceBar();
  const el = document.getElementById('siteHeader');
  if (!el) return;
  el.innerHTML = `
    <div class="nav-bar">
      <div class="container nav-bar-inner">
        <a href="index.html" class="logo">Ñam<span>y</span></a>
        <nav class="nav-links">
          ${NAV_LINKS.map(l => `<a href="${l.href}" class="${l.key===activeKey?'active':''}">${l.label}</a>`).join('')}
        </nav>
        <div class="nav-actions">
          <button class="icon-btn" aria-label="Buscar" title="Buscar">${SEARCH_ICON}</button>
          <button class="cart-btn" data-open-cart aria-label="Ver carrito">
            ${CART_ICON} <span class="cart-label">Mi Carrito</span> <span class="cart-count" data-cart-count>0</span>
          </button>
          <button class="nav-burger" id="burgerBtn" aria-label="Abrir menú">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
    </div>
    <div class="mobile-nav" id="mobileNav">
      <button class="mobile-nav-close" id="mobileNavClose" aria-label="Cerrar menú">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      ${NAV_LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
      <button class="btn btn-yellow cart-btn" data-open-cart style="margin-top:10px;">${CART_ICON} Mi Carrito</button>
    </div>
  `;
  document.getElementById('burgerBtn')?.addEventListener('click', () => document.getElementById('mobileNav').classList.add('open'));
  document.getElementById('mobileNavClose')?.addEventListener('click', () => document.getElementById('mobileNav').classList.remove('open'));
  el.querySelectorAll('[data-open-cart]').forEach(b => b.addEventListener('click', () => {
    document.getElementById('mobileNav')?.classList.remove('open');
    openCartDrawer();
  }));
}

function renderCartDrawerShell(){
  const el = document.getElementById('cartDrawerRoot');
  if (!el) return;
  el.innerHTML = `
    <div class="overlay" id="cartOverlay"></div>
    <aside class="cart-drawer" id="cartDrawer" style="transform:translateX(100%)">
      <div class="cart-drawer-head">
        <h3>Tu Carrito</h3>
        <button class="cart-close" data-close-cart aria-label="Cerrar carrito">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="cart-items" id="cartItems"></div>
      <div class="cart-drawer-foot">
        <div class="cart-subtotal"><span>Subtotal</span><b id="cartSubtotal">$0.00</b></div>
        <a href="checkout.html" class="btn btn-gradient btn-block" id="cartCheckoutBtn">Finalizar Compra</a>
      </div>
    </aside>
    <div class="toast" id="toast"></div>
  `;
}

function renderFooter(){
  const el = document.getElementById('siteFooter');
  if (!el) return;
  el.innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="logo">Ñam<span>y</span></a>
        <p>Nuestra misión es hacer de la hora de comer el momento más sano y feliz del día de tu mascota, con ingredientes reales y mucho amor.</p>
        <div class="footer-social">
          <a class="icon-btn" href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
          <a class="icon-btn" href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
          <a class="icon-btn" href="#" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 12a4 4 0 1 0 4 4V4c.5 2 2 4 5 4"/></svg></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Alimento</h4>
        <a href="tienda.html?cat=perros">Alimento para Perros</a>
        <a href="tienda.html?cat=perros">Alimento Seco</a>
        <a href="tienda.html?cat=perros">Alimento Húmedo</a>
        <a href="tienda.html">Galletitas</a>
      </div>
      <div class="footer-col">
        <h4>Accesorios</h4>
        <a href="tienda.html?cat=gatos">Alimento para Gatos</a>
        <a href="tienda.html?cat=conejos">Alimento para Conejos</a>
        <a href="#">Correas y Arneses</a>
        <a href="#">Higiene y Cuidado</a>
      </div>
      <div class="footer-col">
        <h4>Ayuda</h4>
        <a href="#">Enlaces Útiles</a>
        <a href="#">Tips de Nutrición</a>
        <a href="#">Guía de Entrenamiento</a>
        <a href="#">Nuestra Historia</a>
      </div>
      <div class="footer-col">
        <h4>Contacto</h4>
        <a href="#">Atención al Cliente</a>
        <a href="#">Seguí tu Pedido</a>
        <a href="#">Envíos y Devoluciones</a>
        <a href="#">Preguntas Frecuentes</a>
      </div>
    </div>
    <div class="footer-watermark">Ñamy</div>
    <div class="footer-bottom">
      <span>© 2026 Ñamy. Hecho con 🐾 en Argentina.</span>
      <span>Sitio de demostración — sin procesamiento de pagos real.</span>
    </div>
  `;
}

function ratingStars(rating){
  return `<span class="rating">${Array.from({length:5}).map((_,i)=>`<svg viewBox="0 0 20 20" style="fill:${i < Math.round(rating) ? 'var(--yellow)' : 'var(--line)'}"><path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.2 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.2 6.1-.6z"/></svg>`).join('')} ${rating.toFixed(1)}</span>`;
}

function productCardHTML(p){
  const c = bagColor(p.colorIdx);
  return `
  <div class="product-card reveal" data-cat="${p.category}">
    <a href="producto.html?id=${p.id}">
      <div class="pouch" style="background:${c.bg}">
        <span class="pouch-tag">${p.tag}</span>
        ${p.oldPrice > p.price ? `<span class="pouch-sale">-${Math.round((1-p.price/p.oldPrice)*100)}%</span>` : ''}
        <div class="pouch-face">${PET_ICONS[p.pet]}</div>
        <div class="pouch-brand">ñamy</div>
      </div>
    </a>
    <a href="producto.html?id=${p.id}"><div class="product-name">${p.name}</div></a>
    <div class="product-meta">${ratingStars(p.rating)}</div>
    <div class="price-row">
      <span class="price">$${p.price.toFixed(2)}</span>
      ${p.oldPrice ? `<span class="price-old">$${p.oldPrice.toFixed(2)}</span>` : ''}
    </div>
    <button class="add-btn" onclick="quickAdd('${p.id}', this)">Sumar al Carrito</button>
  </div>`;
}

function renderProductGrid(container, products){
  if (!container) return;
  container.innerHTML = products.map(productCardHTML).join('');
}

function quickAdd(id, btn){
  const p = getProduct(id);
  addToCart(id, p.sizes[p.defaultSize], 1, false);
  if (btn){
    btn.textContent = 'Sumado ✓';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = 'Sumar al Carrito'; btn.classList.remove('added'); }, 1600);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCartDrawerShell();
  renderFooter();
  renderCartDrawer();
  updateCartBadges();
  document.getElementById('cartOverlay')?.addEventListener('click', closeCartDrawer);
  document.querySelectorAll('[data-close-cart]').forEach(b => b.addEventListener('click', closeCartDrawer));
});
