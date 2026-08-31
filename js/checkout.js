/* ============================================================
   ÑAMY — Checkout (resumen + confirmación simulada)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderHeader('tienda');

  const lines = cartLines();
  const subtotal = cartSubtotal();
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 6.99;
  let discount = 0;

  function paint(){
    const total = Math.max(0, subtotal - discount + shipping);
    document.getElementById('summaryItems').innerHTML = lines.length ? lines.map(l => `
      <div class="mini-item">
        ${pouchSvg(l.product)}
        <div style="flex:1;">
          <div class="name">${l.product.name} <span style="opacity:.6">×${l.qty}</span></div>
          <div class="meta">${l.size}${l.subscribe ? ' · Suscripción' : ''}</div>
        </div>
        <div class="name">$${l.lineTotal.toFixed(2)}</div>
      </div>
    `).join('') : `<p style="color:var(--muted-on-dark); font-size:14px;">Tu carrito está vacío. <a href="tienda.html" style="text-decoration:underline;">Ir a la tienda</a></p>`;

    document.getElementById('sumSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('sumShipping').textContent = shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`;
    document.getElementById('sumTotal').textContent = `$${total.toFixed(2)}`;

    const confirmBtn = document.getElementById('confirmOrderBtn');
    confirmBtn.disabled = lines.length === 0;
  }
  paint();

  document.getElementById('applyPromo').addEventListener('click', () => {
    const code = document.getElementById('promoCode').value.trim().toUpperCase();
    if (code === 'NAMY26'){
      discount = +(subtotal * 0.5).toFixed(2);
      showToast('¡Código aplicado! 50% off 🎉');
    } else if (code){
      showToast('Ese código no existe');
      discount = 0;
    }
    paint();
  });

  document.querySelectorAll('.pay-method').forEach(m => {
    m.addEventListener('click', () => {
      document.querySelectorAll('.pay-method').forEach(x => x.classList.remove('active'));
      m.classList.add('active');
      const isCard = m.dataset.pay === 'card';
      document.getElementById('cardFields').style.display = isCard ? 'block' : 'none';
      const altMsg = document.getElementById('altPayMsg');
      if (!isCard){
        altMsg.style.display = 'block';
        altMsg.textContent = m.dataset.pay === 'mp'
          ? 'Vas a completar el pago desde Mercado Pago en el siguiente paso (demo).'
          : 'Te enviamos los datos bancarios por email para transferir (demo).';
      } else { altMsg.style.display = 'none'; }
    });
  });

  document.getElementById('confirmOrderBtn').addEventListener('click', () => {
    if (!lines.length) return;
    const orderId = 'BK-' + Math.floor(100000 + Math.random()*900000);
    document.getElementById('orderNumber').textContent = `Pedido #${orderId}`;
    saveCart([]);
    document.getElementById('checkoutSection').style.display = 'none';
    const success = document.getElementById('successScreen');
    success.style.display = 'block';
    if (window.gsap){
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('#successScreen .success-icon', { scale:0, duration:.6, ease:'back.out(2)' })
        .from('#successScreen h1', { opacity:0, y:16, duration:.5 }, '-=.3')
        .from('#successScreen p', { opacity:0, y:16, duration:.5 }, '-=.3')
        .from('#successScreen .order-number', { opacity:0, y:16, duration:.5 }, '-=.3')
        .from('#successScreen .success-actions', { opacity:0, y:16, duration:.5 }, '-=.3');
      // Red de seguridad: garantiza que el contenido quede visible pase lo que pase.
      setTimeout(() => document.querySelectorAll('#successScreen *').forEach(el => gsap.set(el, { clearProps: 'opacity,transform' })), 2200);
    }
    window.scrollTo({ top:0, behavior:'smooth' });
  });
});
