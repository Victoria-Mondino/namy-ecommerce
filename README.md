# Ñamy — Ecommerce de alimento para mascotas

Sitio de ecommerce para una marca de alimento premium para perros, gatos y conejos. Home, catálogo con filtros, ficha de producto y checkout, con carrito persistente y animaciones de scroll.

## Stack

- HTML5 + CSS3 + JavaScript (sin frameworks, sin build step)
- [GSAP](https://gsap.com/) + ScrollTrigger para las animaciones
- Google Fonts (Fraunces, Outfit)
- Carrito con `localStorage`, sin backend

## Estructura

```
index.html        Home
tienda.html        Catálogo con filtros (categoría, precio, etapa, destacados)
producto.html       Ficha de producto dinámica
checkout.html       Resumen de pedido + confirmación (demo, sin pagos reales)
css/styles.css       Estilos
js/                Lógica: catálogo, carrito, layout, filtros, animaciones
```

## Correr en local

```bash
python3 -m http.server 5199
```

y abrir `http://localhost:5199`.

## Deploy

Sitio 100% estático — se despliega directo en Vercel sin configuración adicional, apuntando a la raíz del repositorio.
