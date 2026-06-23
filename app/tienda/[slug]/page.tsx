import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services, formatPrice } from "@/lib/catalog";
import AddToCart from "@/components/AddToCart";
import Shape3D, { type ShapeName } from "@/components/Shape3D";
import { IconArrow } from "@/components/Icons";

const shapeByCategory: Record<string, ShapeName> = {
  Web: "cubo",
  Performance: "atomo",
  Automatización: "heptagono",
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = getService(slug);
  return { title: svc ? `${svc.name} — Functor Studio` : "Servicio — Functor Studio" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) notFound();

  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <Link href="/tienda" className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent">
          ← Volver a la tienda
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* visual */}
          <div className="hero-stage h-72 rounded-2xl bg-paper lg:h-[28rem]">
            <Shape3D
              name={shapeByCategory[svc.category] ?? "heptagono"}
              float
              priority
              decorative={false}
              className="h-56 w-56 lg:h-72 lg:w-72"
              sizes="(max-width: 1024px) 224px, 288px"
            />
            <span className="absolute bottom-6 left-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Functor · {svc.category}
            </span>
          </div>

          {/* info */}
          <div>
            <span className="eyebrow">{svc.category}</span>
            <h1 className="display mt-5 text-5xl">{svc.name}<span className="dot">.</span></h1>
            <p className="mt-4 text-lg text-muted">{svc.tagline}</p>

            <div className="mt-6 flex items-baseline gap-4">
              <span className="font-display text-4xl font-bold">{formatPrice(svc.price)}</span>
              <span className="text-sm text-muted">Entrega {svc.delivery}</span>
            </div>

            <p className="mt-6 max-w-lg text-ink/80">{svc.description}</p>

            <ul className="mt-8 space-y-3">
              {svc.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 leader-dot shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <AddToCart slug={svc.slug} name={svc.name} price={svc.price} />
              <Link href="/carrito" className="btn-ghost">
                Ir al carrito <IconArrow />
              </Link>
            </div>

            <p className="mt-6 text-sm text-muted">
              ¿Dudas sobre el alcance?{" "}
              <Link href="/metodologia#contacto" className="text-accent">Hablemos de tu proyecto</Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
