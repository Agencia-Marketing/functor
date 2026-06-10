# Functor Studio

Sitio + tienda de servicios digitales. Next.js (App Router) + Tailwind + Stripe.

## Páginas

| Ruta | Mockup |
|------|--------|
| `/` | Inicio — hero + soluciones |
| `/servicios` | Servicios — hero + grid de servicios |
| `/proyectos` | Proyectos — experiencias |
| `/metodologia` | Metodología + formulario de contacto (`#contacto`) |
| `/tienda` | Catálogo de servicios (filtro por categoría) |
| `/tienda/[slug]` | Detalle de servicio |
| `/carrito` | Carrito + checkout Stripe |
| `/checkout/exito` | Confirmación de pago |

## Setup

```bash
npm install
cp .env.example .env.local   # añade tu STRIPE_SECRET_KEY
npm run dev
```

Abrir http://localhost:3000

## Notas

- Catálogo en `lib/catalog.ts` (servicios = paquetes con precio).
- Carrito en `localStorage` vía `components/CartContext.tsx`.
- Checkout: `app/api/checkout/route.ts` re-precia en servidor (no confía en el cliente).
- Visuales 3D del hero = aproximaciones CSS. Reemplazar por renders reales (PNG) cuando estén disponibles.
