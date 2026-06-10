import Link from "next/link";
import ClearCart from "@/components/ClearCart";
import { IconArrow } from "@/components/Icons";

export const metadata = { title: "Pago confirmado — Functor Studio" };

export default function ExitoPage() {
  return (
    <section>
      <ClearCart />
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <div className="hero-stage mx-auto mb-10 h-40">
          <div className="glow-soft chrome-ring h-32 w-32" />
        </div>
        <span className="eyebrow">Pago confirmado</span>
        <h1 className="display mt-6 text-5xl">
          ¡Gracias por confiar en Functor<span className="dot">.</span>
        </h1>
        <p className="mt-6 text-lg text-muted">
          Recibimos tu pedido. Nuestro equipo se pondrá en contacto contigo en menos de 24 horas para arrancar tu proyecto.
        </p>
        <div className="mt-10 flex justify-center gap-3">
          <Link href="/" className="btn-primary">
            Volver al inicio <IconArrow />
          </Link>
          <Link href="/tienda" className="btn-ghost">
            Seguir explorando <IconArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
