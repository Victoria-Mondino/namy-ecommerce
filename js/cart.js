/* ============================================================
   ÑAMY — Carrito (localStorage, sin backend)
   ============================================================ */

const CART_KEY = 'namy_cart_v1';

function getCart(){
  try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch(e){ return []; }
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadges();
}
function cartLineKey(productId, size, subscribe){ return `${productId}__${size}__${subscribe ? 'sub' : 'once'}`; }

function addToCart(productId, size, qty, subscribe){
  const cart = getCart();
  const key = cartLineKey(productId, size, subscribe);
  const existing = cart.find(l => l.key === key);
  if (existing){ existing.qty += qty; }
  else { cart.push({ key, productId, size, qty, subscribe }); }
  saveCart(cart);
  renderCartDrawer();
  showToast('Se sumó al carrito');
  openCartDrawer();
}
function removeFromCart(key){
  saveCart(getCart().filter(l => l.key !== key));
  renderCartDrawer();
}
function setQty(key, qty){
  const cart = getCart();
  const line = cart.find(l => l.key === key);
  if (!line) return;
  line.qty = Math.max(1, qty);
  saveCart(cart);
  renderCartDrawer();
}
function cartCount(){ return getCart().reduce((n,l) => n + l.qty, 0); }
function cartLines(){
  return getCart().map(l => {
    const p = getProduct(l.productId);
    if (!p) return null;
    const unit = l.subscribe ? +(p.price * 0.95).toFixed(2) : p.price;
    return { ...l, product: p, unitPrice: unit, lineTotal: +(unit * l.qty).toFixed(2) };
  }).filter(Boolean);
}
function cartSubtotal(){ return cartLines().reduce((s,l) => s + l.lineTotal, 0); }

function updateCartBadges(){
  document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = cartCount(); });
}

function pouchSvg(product, size='100%'){
  const c = bagColor(product.colorIdx);
  return `<div class="pouch-mini" style="background:${c.bg}">${PET_ICONS[product.pet]}</div>`;
}

function renderCartDrawer(){
  const wrap = document.getElementById('cartItems');
  const footTotal = document.getElementById('cartSubtotal');
  if (!wrap) return;
  const lines = cartLines();
  if (footTotal) footTotal.textContent = `$${cartSubtotal().toFixed(2)}`;
  const checkoutBtn = document.getElementById('cartCheckoutBtn');
  if (checkoutBtn) checkoutBtn.classList.toggle('btn', true);
  if (!lines.length){
    wrap.innerHTML = `<div class="cart-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
      <p>Tu carrito está vacío.<br>Sumá algún producto rico para tu mascota.</p>
    </div>`;
    if (checkoutBtn) checkoutBtn.setAttribute('disabled','disabled');
    return;
  }
  if (checkoutBtn) checkoutBtn.removeAttribute('disabled');
  wrap.innerHTML = lines.map(l => `
    <div class="cart-item">
      ${pouchSvg(l.product)}
      <div>
        <div class="cart-item-name">${l.product.name}</div>
        <div class="cart-item-meta">${l.size}${l.subscribe ? ' · Suscripción' : ''}</div>
        <div class="qty-stepper">
          <button aria-label="Restar" onclick="setQty('${l.key}', ${l.qty - 1})">−</button>
          <span>${l.qty}</span>
          <button aria-label="Sumar" onclick="setQty('${l.key}', ${l.qty + 1})">+</button>
        </div>
      </div>
      <div>
        <div class="cart-item-price">$${l.lineTotal.toFixed(2)}</div>
        <a class="cart-item-remove" onclick="removeFromCart('${l.key}')">Quitar</a>
      </div>
    </div>
  `).join('');
}

function openCartDrawer(){
  document.getElementById('cartOverlay')?.classList.add('open');
  const d = document.getElementById('cartDrawer');
  if (d && window.gsap){ gsap.to(d, { x:0, duration:.5, ease:'power3.out' }); }
  else if (d){ d.style.transform = 'translateX(0)'; }
  document.body.style.overflow = 'hidden';
}
function closeCartDrawer(){
  document.getElementById('cartOverlay')?.classList.remove('open');
  const d = document.getElementById('cartDrawer');
  if (d && window.gsap){ gsap.to(d, { x:'100%', duration:.4, ease:'power3.in' }); }
  else if (d){ d.style.transform = 'translateX(100%)'; }
  document.body.style.overflow = '';
}

function showToast(msg){
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  if (window.gsap){
    gsap.killTweensOf(t);
    gsap.timeline()
      .set(t, { y: 20, opacity: 0 })
      .to(t, { y: 0, opacity: 1, duration:.4, ease:'power3.out' })
      .to(t, { y: 20, opacity: 0, duration:.4, ease:'power3.in', delay: 1.6 });
  } else {
    t.style.opacity = 1;
    setTimeout(() => { t.style.opacity = 0; }, 2000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadges();
  renderCartDrawer();
  document.getElementById('cartOverlay')?.addEventListener('click', closeCartDrawer);
  document.querySelectorAll('[data-open-cart]').forEach(el => el.addEventListener('click', openCartDrawer));
  document.querySelectorAll('[data-close-cart]').forEach(el => el.addEventListener('click', closeCartDrawer));
});
