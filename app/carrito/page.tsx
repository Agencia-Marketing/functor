"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";
import { formatPrice } from "@/lib/catalog";
import Shape3D from "@/components/Shape3D";
import { IconArrow } from "@/components/Icons";

// Pagos reales solo si se activan por env. En desarrollo: modo demo (sin Stripe).
const PAYMENTS_ENABLED = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

export default function CarritoPage() {
  const { items, total, setQty, remove } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setLoading(true);
    setError(null);

    // Modo demo: sin pasarela de pago, solo mostrar el flujo/diseño.
    if (!PAYMENTS_ENABLED) {
      router.push("/checkout/exito");
      return;
    }

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "No se pudo iniciar el pago.");
        setLoading(false);
      }
    } catch {
      setError("Error de red. Intenta de nuevo.");
      setLoading(false);
    }
  }

  return (
    <section>
      <div className="mx-auto max-w-5xl px-6 py-16 lg:py-20">
        <h1 className="display text-5xl">Tu carrito<span className="dot">.</span></h1>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-line bg-paper p-12 text-center">
            <Shape3D name="aro" float className="mx-auto mb-6 h-40 w-40" sizes="160px" />
            <p className="text-muted">Tu carrito está vacío.</p>
            <Link href="/tienda" className="btn-primary mt-6">
              Ver servicios <IconArrow />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
            {/* items */}
            <div className="divide-y divide-line border-y border-line">
              {items.map((i) => (
                <div key={i.slug} className="flex items-center gap-4 py-5">
                  <div className="flex-1">
                    <Link href={`/tienda/${i.slug}`} className="font-display text-xl hover:text-accent">
                      {i.name}
                    </Link>
                    <p className="text-sm text-muted">{formatPrice(i.price)} c/u</p>
                  </div>
                  <div className="flex items-center rounded-lg border border-line">
                    <button onClick={() => setQty(i.slug, i.qty - 1)} className="px-3 py-1.5 text-lg">−</button>
                    <span className="w-8 text-center text-sm">{i.qty}</span>
                    <button onClick={() => setQty(i.slug, i.qty + 1)} className="px-3 py-1.5 text-lg">+</button>
                  </div>
                  <div className="w-24 text-right font-medium">{formatPrice(i.price * i.qty)}</div>
                  <button onClick={() => remove(i.slug)} className="text-muted hover:text-ink" aria-label="Eliminar">✕</button>
                </div>
              ))}
            </div>

            {/* summary */}
            <aside className="h-fit rounded-2xl border border-line bg-paper p-6">
              <h2 className="font-display text-2xl">Resumen</h2>
              <div className="mt-5 flex justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-muted">IVA</span>
                <span>Calculado en pago</span>
              </div>
              <div className="mt-4 flex justify-between border-t border-line pt-4 font-display text-xl font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <button onClick={checkout} disabled={loading} className="btn-primary mt-6 w-full disabled:opacity-60">
                {loading ? "Redirigiendo…" : PAYMENTS_ENABLED ? "Pagar con Stripe" : "Finalizar pedido"} <IconArrow />
              </button>
              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
              <p className="mt-3 text-center text-xs text-muted">
                {PAYMENTS_ENABLED ? "Pago seguro · Stripe" : "Modo demo · sin pago real"}
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
