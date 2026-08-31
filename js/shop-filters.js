/* ============================================================
   ÑAMY — Tienda: filtros por categoría, precio, etapa y destacados
   ============================================================ */

const CAT_LABELS = { perros: 'Perros', gatos: 'Gatos', conejos: 'Conejos' };

document.addEventListener('DOMContentLoaded', () => {
  renderHeader('tienda');

  const params = new URLSearchParams(location.search);
  const state = {
    categoria: new Set(params.get('cat') ? [params.get('cat')] : []),
    precio: new Set(),
    etapa: new Set(),
    destacado: new Set(),
    sort: 'relevancia',
  };

  const DESTACADO_OPTS = [
    { id: 'featured', label: 'Más elegidos', test: isFeatured },
    { id: 'oferta', label: 'En oferta', test: isOnSale },
  ];

  function count(test){ return PRODUCTS.filter(test).length; }

  function buildGroup(container, options, stateKey, getTest){
    container.innerHTML = options.map(opt => {
      const n = count(p => getTest(opt)(p));
      return `
      <label class="filter-check">
        <span class="fc-label"><input type="checkbox" data-group="${stateKey}" value="${opt.id}" ${state[stateKey].has(opt.id) ? 'checked' : ''}> ${opt.label}</span>
        <span class="fc-count">${n}</span>
      </label>`;
    }).join('');
    container.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('change', () => {
        if (inp.checked) state[stateKey].add(inp.value); else state[stateKey].delete(inp.value);
        applyFilters();
      });
    });
  }

  function buildFilters(){
    buildGroup(
      document.getElementById('fCategoria'),
      Object.entries(CAT_LABELS).map(([id, label]) => ({ id, label })),
      'categoria',
      opt => p => p.category === opt.id
    );
    buildGroup(
      document.getElementById('fPrecio'),
      PRICE_BANDS.map(b => ({ id: b.id, label: b.label })),
      'precio',
      opt => PRICE_BANDS.find(b => b.id === opt.id).test
    );
    buildGroup(
      document.getElementById('fEtapa'),
      ALL_TAGS.map(t => ({ id: t, label: t })),
      'etapa',
      opt => p => p.tag === opt.id
    );
    buildGroup(
      document.getElementById('fDestacado'),
      DESTACADO_OPTS.map(d => ({ id: d.id, label: d.label })),
      'destacado',
      opt => DESTACADO_OPTS.find(d => d.id === opt.id).test
    );
  }

  function matches(p){
    const cat = state.categoria.size === 0 || state.categoria.has(p.category);
    const price = state.precio.size === 0 || [...state.precio].some(id => PRICE_BANDS.find(b => b.id === id).test(p));
    const etapa = state.etapa.size === 0 || state.etapa.has(p.tag);
    const dest = state.destacado.size === 0 || [...state.destacado].some(id => DESTACADO_OPTS.find(d => d.id === id).test(p));
    return cat && price && etapa && dest;
  }

  function activeLabels(){
    const pills = [];
    state.categoria.forEach(id => pills.push({ group:'categoria', id, label: CAT_LABELS[id] }));
    state.precio.forEach(id => pills.push({ group:'precio', id, label: PRICE_BANDS.find(b=>b.id===id).label }));
    state.etapa.forEach(id => pills.push({ group:'etapa', id, label: id }));
    state.destacado.forEach(id => pills.push({ group:'destacado', id, label: DESTACADO_OPTS.find(d=>d.id===id).label }));
    return pills;
  }

  function renderPills(){
    const wrap = document.getElementById('activePills');
    const pills = activeLabels();
    wrap.innerHTML = pills.map(p => `
      <span class="filter-pill">${p.label}<button data-group="${p.group}" data-id="${p.id}" aria-label="Quitar filtro">✕</button></span>
    `).join('');
    wrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state[btn.dataset.group].delete(btn.dataset.id);
        buildFilters();
        applyFilters();
      });
    });
  }

  function applyFilters(){
    let list = PRODUCTS.filter(matches);
    if (state.sort === 'precio-asc') list = [...list].sort((a,b) => a.price - b.price);
    if (state.sort === 'precio-desc') list = [...list].sort((a,b) => b.price - a.price);
    if (state.sort === 'rating') list = [...list].sort((a,b) => b.rating - a.rating);

    renderPills();
    document.getElementById('resultsCount').textContent = `${list.length} producto${list.length===1?'':'s'} encontrado${list.length===1?'':'s'}`;
    document.getElementById('shopGrid').style.display = list.length ? 'grid' : 'none';
    document.getElementById('emptyState').style.display = list.length ? 'none' : 'block';
    renderProductGrid(document.getElementById('shopGrid'), list);
    if (window.gsap){
      gsap.from('#shopGrid .product-card', { opacity:0, y:20, duration:.5, stagger:.05, ease:'power3.out' });
    }
  }

  document.getElementById('sortSelect').addEventListener('change', e => { state.sort = e.target.value; applyFilters(); });
  document.getElementById('clearFiltersBtn').addEventListener('click', () => {
    state.categoria.clear(); state.precio.clear(); state.etapa.clear(); state.destacado.clear();
    buildFilters();
    applyFilters();
  });

  // Panel de filtros en mobile
  const filtersPanel = document.getElementById('shopFilters');
  const filtersOverlay = document.getElementById('filtersOverlay');
  const openFilters = () => { filtersPanel.classList.add('open'); filtersOverlay.classList.add('open'); };
  const closeFilters = () => { filtersPanel.classList.remove('open'); filtersOverlay.classList.remove('open'); };
  document.getElementById('openFiltersBtn').addEventListener('click', openFilters);
  document.getElementById('closeFiltersBtn').addEventListener('click', closeFilters);
  filtersOverlay.addEventListener('click', closeFilters);

  buildFilters();
  applyFilters();
});
