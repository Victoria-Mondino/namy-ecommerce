/* ============================================================
   ÑAMY — Página de producto (render dinámico)
   ============================================================ */

const CHECK_ICON = `<svg viewBox="0 0 20 20"><path d="M8 3C4.5 3 2 6.2 2 10.4c0 1 .8 1.9 3 3.4 2.4 1.7 4 3.1 5 4.2 1-1.1 2.6-2.5 5-4.2 2.2-1.5 3-2.4 3-3.4C18 6.2 15.5 3 12 3c-1.6 0-3.1.8-4 2.1C7.1 3.8 5.6 3 8 3z"/></svg>`;
const STAR = `<svg viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.2 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.2 6.1-.6z"/></svg>`;

(function initPDP(){
  const id = new URLSearchParams(location.search).get('id') || PRODUCTS[0].id;
  const product = getProduct(id) || PRODUCTS[0];
  const c = bagColor(product.colorIdx);

  document.title = `${product.name} — Ñamy`;
  document.getElementById('breadcrumb').innerHTML =
    `<a href="index.html">Home</a> / <a href="tienda.html">Tienda</a> / <a href="tienda.html?cat=${product.category}">${capitalize(product.category)}</a> / ${product.name}`;

  const state = { size: product.defaultSize, qty: 1, mode: 'once', freq: '3' };

  function render(){
    const root = document.getElementById('pdpRoot');
    root.innerHTML = `
      <div class="pdp-gallery reveal">
        <div class="pdp-gallery-main" style="background:${c.bg}">
          <div class="pouch-face" style="width:56%;">${PET_ICONS[product.pet]}</div>
        </div>
        <div class="pdp-thumbs">
          ${[0,1,2].map(i => `<div class="pdp-thumb ${i===0?'active':''}" style="background:${c.bg}">${PET_ICONS[product.pet]}</div>`).join('')}
        </div>
      </div>
      <div class="pdp-info reveal">
        <div class="stars-row">
          <span class="stars">${Array.from({length:5}).map(()=>STAR).join('')}</span>
          <span class="reviews-count">${product.reviews.toLocaleString('es-AR')} reseñas</span>
        </div>
        <h1>${product.name}</h1>
        <p class="desc">${product.desc}</p>

        <div class="option-block">
          <div>
            <span class="option-label">Elegí el tamaño: <span id="sizeLabel">${product.sizes[state.size]}</span></span>
            <div class="size-options" id="sizeOptions">
              ${product.sizes.map((s,i) => `<button class="size-opt ${i===state.size?'active':''}" data-i="${i}">${s}</button>`).join('')}
            </div>
          </div>
          <div>
            <span class="option-label">Cantidad</span>
            <div class="qty-box">
              <button id="qtyMinus">−</button>
              <span id="qtyVal">${state.qty}</span>
              <button id="qtyPlus">+</button>
            </div>
          </div>
        </div>

        <div class="benefits-block">
          <h3>Beneficios que importan:</h3>
          <ul>${product.benefits.map(b => `<li>${CHECK_ICON}<span>${b}</span></li>`).join('')}</ul>
        </div>

        <div class="buy-box">
          <label class="buy-option ${state.mode==='subscribe'?'selected':''}" id="optSubscribe">
            <input type="radio" name="buyMode" value="subscribe" ${state.mode==='subscribe'?'checked':''}>
            <div class="txt">
              <div class="row1"><b>Suscribite y Ahorrá</b><span><span class="price-was">$${product.oldPrice.toFixed(2)}</span><span class="price-now">$${(product.price*0.95).toFixed(2)}</span></span></div>
              <small>5% off en el precio de siempre. Cambiá, reprogramá o cancelá cuando quieras.</small>
              <select class="freq-select" id="freqSelect" ${state.mode==='subscribe'?'':'disabled'}>
                <option value="2">Cada 2 semanas (incluye 5% off)</option>
                <option value="3" selected>Cada 3 semanas (incluye 5% off)</option>
                <option value="4">Cada 4 semanas (incluye 5% off)</option>
                <option value="6">Cada 6 semanas (incluye 5% off)</option>
              </select>
            </div>
          </label>
          <label class="buy-option ${state.mode==='once'?'selected':''}" id="optOnce">
            <input type="radio" name="buyMode" value="once" ${state.mode==='once'?'checked':''}>
            <div class="txt">
              <div class="row1"><b>Compra Única</b><span class="price-now">$${product.price.toFixed(2)}</span></div>
              <small>Un solo envío, sin compromiso.</small>
            </div>
          </label>
        </div>

        <div class="pdp-actions">
          <button class="btn btn-gradient" id="addToCartBtn">Agregar al Carrito · $<span id="totalPrice">${product.price.toFixed(2)}</span></button>
          <button class="btn btn-outline" id="wishlistBtn">♡ Favoritos</button>
        </div>

        <div class="trust-row">
          <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="1" y="7" width="15" height="10" rx="2"/><path d="M16 10h4l3 3v4h-7z"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></svg>Envío gratis +$50</div>
          <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2 3 6v6c0 5 3.8 8.6 9 10 5.2-1.4 9-5 9-10V6z"/></svg>Ingredientes 100% naturales</div>
          <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12a9 9 0 1 0 9-9"/><path d="M3 5v7h7"/></svg>Devolución en 30 días</div>
        </div>
      </div>
    `;
    bindEvents();
    updateTotal();
  }

  function updateTotal(){
    const unit = state.mode === 'subscribe' ? product.price * 0.95 : product.price;
    document.getElementById('totalPrice').textContent = (unit * state.qty).toFixed(2);
  }

  function bindEvents(){
    document.querySelectorAll('#sizeOptions .size-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sizeOptions .size-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.size = +btn.dataset.i;
        document.getElementById('sizeLabel').textContent = product.sizes[state.size];
      });
    });
    document.getElementById('qtyMinus').addEventListener('click', () => { state.qty = Math.max(1, state.qty-1); document.getElementById('qtyVal').textContent = state.qty; updateTotal(); });
    document.getElementById('qtyPlus').addEventListener('click', () => { state.qty += 1; document.getElementById('qtyVal').textContent = state.qty; updateTotal(); });

    document.getElementById('optSubscribe').addEventListener('click', () => setMode('subscribe'));
    document.getElementById('optOnce').addEventListener('click', () => setMode('once'));
    document.getElementById('freqSelect').addEventListener('click', e => e.stopPropagation());
    document.getElementById('freqSelect').addEventListener('change', e => { state.freq = e.target.value; });

    document.getElementById('addToCartBtn').addEventListener('click', () => {
      addToCart(product.id, product.sizes[state.size], state.qty, state.mode === 'subscribe');
    });
    document.getElementById('wishlistBtn').addEventListener('click', (e) => {
      e.currentTarget.textContent = e.currentTarget.textContent.includes('♥') ? '♡ Favoritos' : '♥ En Favoritos';
      showToast('Guardado en favoritos 🐾');
    });
  }

  function setMode(mode){
    state.mode = mode;
    document.getElementById('optSubscribe').classList.toggle('selected', mode==='subscribe');
    document.getElementById('optOnce').classList.toggle('selected', mode==='once');
    document.querySelector('#optSubscribe input').checked = mode==='subscribe';
    document.querySelector('#optOnce input').checked = mode==='once';
    document.getElementById('freqSelect').disabled = mode !== 'subscribe';
    updateTotal();
  }

  function capitalize(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

  render();

  const similar = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  renderProductGrid(document.getElementById('similarGrid'), similar.length ? similar : PRODUCTS.filter(p=>p.id!==product.id).slice(0,4));

  document.addEventListener('DOMContentLoaded', () => { renderHeader('tienda'); });
  if (document.readyState !== 'loading') renderHeader('tienda');
})();
