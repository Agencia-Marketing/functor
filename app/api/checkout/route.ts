import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getService } from "@/lib/catalog";

export const runtime = "nodejs";

type IncomingItem = { slug: string; qty: number };

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Stripe no está configurado. Falta STRIPE_SECRET_KEY." },
      { status: 500 }
    );
  }

  const stripe = new Stripe(key);

  let body: { items?: IncomingItem[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido." }, { status: 400 });
  }

  const items = body.items ?? [];
  if (items.length === 0) {
    return NextResponse.json({ error: "El carrito está vacío." }, { status: 400 });
  }

  // Re-price on the server from the trusted catalog — never trust client prices.
  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const it of items) {
    const svc = getService(it.slug);
    if (!svc) continue;
    const qty = Math.max(1, Math.min(99, Math.floor(it.qty || 1)));
    line_items.push({
      quantity: qty,
      price_data: {
        currency: "eur",
        unit_amount: svc.price * 100,
        product_data: {
          name: `Functor · ${svc.name}`,
          description: svc.tagline,
        },
      },
    });
  }

  if (line_items.length === 0) {
    return NextResponse.json({ error: "No hay servicios válidos." }, { status: 400 });
  }

  const origin =
    req.headers.get("origin") ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items,
    success_url: `${origin}/checkout/exito?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/carrito`,
    automatic_tax: { enabled: false },
  });

  return NextResponse.json({ url: session.url });
}
