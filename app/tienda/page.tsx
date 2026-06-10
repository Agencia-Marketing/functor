import StoreGrid from "@/components/StoreGrid";

export const metadata = {
  title: "Tienda — Functor Studio",
  description: "Servicios digitales de Functor Studio. Compra paquetes de web, performance y automatización.",
};

export default function TiendaPage() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <span className="eyebrow">Servicios listos para contratar</span>
        <h1 className="display mt-6 text-5xl sm:text-6xl">
          Compra el sistema que tu marca necesita<span className="dot">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Paquetes de servicio con alcance y precio claros. Añade al carrito y paga seguro con Stripe.
        </p>

        <div className="mt-12">
          <StoreGrid />
        </div>
      </div>
    </section>
  );
}
