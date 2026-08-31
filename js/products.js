/* ============================================================
   ÑAMY — Catálogo de productos (datos de demo)
   ============================================================ */

// Íconos de mascota en SVG (se pintan dentro del "pouch" del packaging)
const PET_ICONS = {
  perro: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="52" r="34" fill="#3A1300"/>
    <ellipse cx="30" cy="30" rx="12" ry="16" fill="#3A1300" transform="rotate(-25 30 30)"/>
    <ellipse cx="70" cy="30" rx="12" ry="16" fill="#3A1300" transform="rotate(25 70 30)"/>
    <circle cx="40" cy="48" r="5" fill="#fff"/>
    <circle cx="60" cy="48" r="5" fill="#fff"/>
    <circle cx="41" cy="49" r="2.4" fill="#3A1300"/>
    <circle cx="61" cy="49" r="2.4" fill="#3A1300"/>
    <ellipse cx="50" cy="60" rx="7" ry="5" fill="#fff"/>
    <path d="M50 63 L50 70" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M40 74 Q50 80 60 74" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
  </svg>`,
  gato: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="54" r="32" fill="#3A1300"/>
    <path d="M22 34 L34 30 L30 48 Z" fill="#3A1300"/>
    <path d="M78 34 L66 30 L70 48 Z" fill="#3A1300"/>
    <circle cx="39" cy="52" r="4.6" fill="#fff"/>
    <circle cx="61" cy="52" r="4.6" fill="#fff"/>
    <path d="M50 60 L46 65 L54 65 Z" fill="#fff"/>
    <path d="M30 66 Q50 76 70 66" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <path d="M20 58 L34 60 M20 66 L34 63 M80 58 L66 60 M80 66 L66 63" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  conejo: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="38" cy="20" rx="7" ry="22" fill="#3A1300"/>
    <ellipse cx="62" cy="20" rx="7" ry="22" fill="#3A1300"/>
    <ellipse cx="38" cy="20" rx="3" ry="15" fill="#fff" opacity=".5"/>
    <ellipse cx="62" cy="20" rx="3" ry="15" fill="#fff" opacity=".5"/>
    <circle cx="50" cy="56" r="30" fill="#3A1300"/>
    <circle cx="40" cy="52" r="4.4" fill="#fff"/>
    <circle cx="60" cy="52" r="4.4" fill="#fff"/>
    <ellipse cx="50" cy="60" rx="5" ry="4" fill="#fff"/>
    <path d="M32 66 Q50 74 68 66" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  </svg>`
};

const PAW_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="10" r="2.4"/><circle cx="12" cy="7" r="2.4"/><circle cx="18" cy="10" r="2.4"/><path d="M12 12.5c-4 0-7.5 3-7.5 6.2 0 1.8 1.5 2.8 3.3 2.2 1.4-.5 2.7-1 4.2-1s2.8.5 4.2 1c1.8.6 3.3-.4 3.3-2.2 0-3.2-3.5-6.2-7.5-6.2z"/></svg>`;

const STAR_ICON = `<svg viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.2 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.2 6.1-.6z"/></svg>`;

const BAG_COLORS = [
  { bg: 'linear-gradient(155deg,#3E63A6,#274a86)', tag:'#274a86' },
  { bg: 'linear-gradient(155deg,#E4572E,#c23f1c)', tag:'#c23f1c' },
  { bg: 'linear-gradient(155deg,#4FA695,#347c6d)', tag:'#347c6d' },
  { bg: 'linear-gradient(155deg,#F0B84C,#e2951f)', tag:'#e2951f' },
];

const PRODUCTS = [
  {
    id: 'raiz-salvaje', name: 'Raíz Salvaje', category: 'perros', tag: 'Cachorro',
    price: 33.36, oldPrice: 39.36, rating: 5.0, reviews: 16350, colorIdx: 1, pet: 'perro',
    desc: 'Favorece el desarrollo cerebral, promueve la salud del corazón, potencia el DHA y fortalece huesos y dientes.',
    benefits: ['Nutrición completa y balanceada.', 'Suave para el estómago; ideal ante alergias o intolerancias alimentarias.', 'Prebióticos para una flora intestinal sana.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 1,
  },
  {
    id: 'ladrido-vital', name: 'Ladrido Vital', category: 'perros', tag: 'Adulto',
    price: 33.36, oldPrice: 39.36, rating: 5.0, reviews: 9820, colorIdx: 0, pet: 'perro',
    desc: 'Receta rica en proteína real que mantiene la energía y la vitalidad de tu perro durante todo el día.',
    benefits: ['Proteína real como primer ingrediente.', 'Sin colorantes ni conservantes artificiales.', 'Pelaje brillante y piel saludable.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 1,
  },
  {
    id: 'nutricion-pura', name: 'Nutrición Pura', category: 'perros', tag: 'Todas las edades',
    price: 33.36, oldPrice: 39.36, rating: 4.9, reviews: 7440, colorIdx: 2, pet: 'perro',
    desc: 'Ingredientes frescos y naturales pensados para que cada bocado sume a la salud de tu mascota.',
    benefits: ['Fórmula libre de granos.', 'Rica en Omega 3 y 6.', 'Favorece la digestión.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 0,
  },
  {
    id: 'herencia-canina', name: 'Herencia Canina', category: 'perros', tag: 'Senior',
    price: 33.36, oldPrice: 39.36, rating: 5.0, reviews: 5120, colorIdx: 3, pet: 'perro',
    desc: 'Pensada para perros mayores: cuida las articulaciones y mantiene la vitalidad de siempre.',
    benefits: ['Glucosamina y condroitina para las articulaciones.', 'Bajo en grasas, alto en fibra.', 'Antioxidantes naturales.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 1,
  },
  {
    id: 'optimo-can', name: 'Óptimo Can', category: 'perros', tag: 'Cachorro',
    price: 33.36, oldPrice: 39.36, rating: 5.0, reviews: 3980, colorIdx: 1, pet: 'perro',
    desc: 'El equilibrio justo de nutrientes para cachorros llenos de energía y curiosidad.',
    benefits: ['Calcio para huesos fuertes.', 'DHA para el desarrollo cognitivo.', 'Croquetas de tamaño ideal para cachorros.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 0,
  },
  {
    id: 'pradera-fresca', name: 'Pradera Fresca', category: 'perros', tag: 'Adulto',
    price: 33.36, oldPrice: 39.36, rating: 4.8, reviews: 2210, colorIdx: 2, pet: 'perro',
    desc: 'Vegetales y carnes frescas combinadas en una receta liviana y muy sabrosa.',
    benefits: ['Sin soja, trigo ni maíz.', 'Ideal para pieles sensibles.', 'Sabor irresistible, 100% natural.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 1,
  },
  {
    id: 'tierra-fiel', name: 'Tierra Fiel', category: 'perros', tag: 'Todas las edades',
    price: 33.36, oldPrice: 39.36, rating: 5.0, reviews: 6640, colorIdx: 3, pet: 'perro',
    desc: 'Receta artesanal con carne, avena y frutas seleccionadas para un pelaje sano y brillante.',
    benefits: ['Fuente natural de fibra.', 'Fortalece el sistema inmune.', 'Sin subproductos animales.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 1,
  },
  {
    id: 'energia-zoomie', name: 'Energía Zoomie', category: 'perros', tag: 'Activos',
    price: 33.36, oldPrice: 39.36, rating: 4.9, reviews: 4310, colorIdx: 0, pet: 'perro',
    desc: 'Diseñada para perros muy activos: más proteína y grasas saludables para sostener el ritmo.',
    benefits: ['Alto aporte calórico controlado.', 'Recuperación muscular más rápida.', 'Hidratación y electrolitos naturales.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 2,
  },
  {
    id: 'bocado-valiente', name: 'Bocado Valiente', category: 'perros', tag: 'Cachorro',
    price: 33.36, oldPrice: 39.36, rating: 5.0, reviews: 8890, colorIdx: 1, pet: 'perro',
    desc: 'Una receta pensada para los más pequeños de la casa, con nutrientes clave para crecer fuertes.',
    benefits: ['Refuerza defensas naturales.', 'Fácil digestión.', 'Sabor a pollo real.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 0,
  },
  {
    id: 'fiesta-de-caza', name: 'Fiesta de Caza', category: 'perros', tag: 'Adulto',
    price: 33.36, oldPrice: 39.36, rating: 4.9, reviews: 3765, colorIdx: 2, pet: 'perro',
    desc: 'Mezcla de carnes de caza y cereales integrales para paladares exigentes.',
    benefits: ['Ingredientes de origen responsable.', 'Sin azúcares agregados.', 'Aporta energía sostenida.'],
    sizes: ['4–8 lbs', '8.1–17 lbs', '17.1–33 lbs'], defaultSize: 1,
  },
  {
    id: 'ronroneo-real', name: 'Ronroneo Real', category: 'gatos', tag: 'Adulto',
    price: 28.90, oldPrice: 34.90, rating: 4.9, reviews: 5210, colorIdx: 3, pet: 'gato',
    desc: 'Receta rica en taurina y proteína animal para gatos llenos de vitalidad.',
    benefits: ['Taurina para la salud del corazón y la vista.', 'Reduce bolas de pelo.', 'Bocado crocante que cuida los dientes.'],
    sizes: ['2–4 lbs', '4.1–9 lbs', '9.1–16 lbs'], defaultSize: 1,
  },
  {
    id: 'manada-feliz', name: 'Manada Feliz', category: 'gatos', tag: 'Todas las edades',
    price: 28.90, oldPrice: 34.90, rating: 5.0, reviews: 3120, colorIdx: 0, pet: 'gato',
    desc: 'Un mix de pescado y pollo real que convierte cada comida en un festejo.',
    benefits: ['Omega 3 para un pelaje brillante.', 'Sin cereales.', 'Digestión suave garantizada.'],
    sizes: ['2–4 lbs', '4.1–9 lbs', '9.1–16 lbs'], defaultSize: 0,
  },
  {
    id: 'salto-sano', name: 'Salto Sano', category: 'conejos', tag: 'Todas las edades',
    price: 21.50, oldPrice: 25.90, rating: 4.8, reviews: 980, colorIdx: 2, pet: 'conejo',
    desc: 'Alto contenido de fibra con heno seleccionado para una digestión sana y feliz.',
    benefits: ['Rico en fibra natural.', 'Cuida el desgaste dental.', 'Sin azúcares añadidos.'],
    sizes: ['1–2 lbs', '2.1–5 lbs'], defaultSize: 0,
  },
  {
    id: 'pradera-tierna', name: 'Pradera Tierna', category: 'conejos', tag: 'Cachorro',
    price: 21.50, oldPrice: 25.90, rating: 4.9, reviews: 640, colorIdx: 1, pet: 'conejo',
    desc: 'Hierbas y flores comestibles combinadas en una receta suave y muy nutritiva.',
    benefits: ['Favorece el tránsito intestinal.', 'Ingredientes 100% naturales.', 'Aroma y sabor irresistibles.'],
    sizes: ['1–2 lbs', '2.1–5 lbs'], defaultSize: 0,
  },
];

function getProduct(id){ return PRODUCTS.find(p => p.id === id); }
function bagColor(idx){ return BAG_COLORS[idx % BAG_COLORS.length]; }
function isFeatured(p){ return p.rating >= 4.9 && p.reviews >= 5000; }
function isOnSale(p){ return p.oldPrice > p.price; }
const ALL_TAGS = [...new Set(PRODUCTS.map(p => p.tag))];
const PRICE_BANDS = [
  { id: 'b1', label: 'Menos de $25', test: p => p.price < 25 },
  { id: 'b2', label: '$25 – $30', test: p => p.price >= 25 && p.price < 30 },
  { id: 'b3', label: '$30 – $35', test: p => p.price >= 30 && p.price < 35 },
  { id: 'b4', label: 'Más de $35', test: p => p.price >= 35 },
];
