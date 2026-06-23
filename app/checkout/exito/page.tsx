import Link from "next/link";
import ClearCart from "@/components/ClearCart";
import Shape3D from "@/components/Shape3D";
import { IconArrow } from "@/components/Icons";

export const metadata = { title: "Pago confirmado — Functor Studio" };

export default function ExitoPage() {
  return (
    <section>
      <ClearCart />
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <Shape3D
          name="atomo"
          float
          priority
          className="mx-auto mb-10 h-44 w-44"
          sizes="176px"
        />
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
