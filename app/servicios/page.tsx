import Link from "next/link";
import Scene3DClient from "@/components/Scene3DClient";
import { services, formatPrice } from "@/lib/catalog";
import {
  IconArrow, IconWindow, IconLayers, IconChat, IconCart, IconTarget,
  IconSearch, IconDisplay, IconVideo, IconSpark, IconFunnel,
} from "@/components/Icons";

const iconBySlug: Record<string, React.ComponentType<{ className?: string }>> = {
  "landing-page": IconWindow,
  website: IconLayers,
  "commerce-whatsapp": IconChat,
  "e-commerce": IconCart,
  "social-ads-setup": IconTarget,
  "google-search-setup": IconSearch,
  "google-display-setup": IconDisplay,
  "youtube-ads-setup": IconVideo,
  "ai-sales-agent": IconSpark,
  "lead-funnel": IconFunnel,
};

const stats = [
  { n: "+150", l: "Proyectos lanzados" },
  { n: "98%", l: "Satisfacción de clientes" },
  { n: "-40%", l: "Reducción de costo por adquisición" },
  { n: "3.2x", l: "ROAS promedio alcanzado" },
];

function Annotation({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`absolute hidden items-center gap-2 xl:flex ${className}`}>
      <span className="leader-dot" />
      <span className="leader whitespace-pre-line leading-tight">{text}</span>
    </div>
  );
}

export default function ServiciosPage() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="eyebrow">Web, performance y automatización</span>
            <h1 className="display mt-6 text-5xl sm:text-6xl">
              Infraestructura digital para captar, convertir y escalar<span className="dot">.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">
              Diseñamos ecosistemas digitales medibles, rápidos y automatizados que impulsan crecimiento real.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/metodologia#contacto" className="btn-primary">
                Hablemos de tu proyecto <IconArrow />
              </Link>
              <Link href="/proyectos" className="btn-ghost">
                Ver casos de éxito <IconArrow />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl font-bold">{s.n}</div>
                  <div className="mt-1 text-xs leading-tight text-muted">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D glass lens (real-time WebGL) */}
          <div className="hero-stage h-[320px] lg:h-[440px]">
            <Scene3DClient variant="lens" />
            <Annotation text={"Glow\ninteractivo"} className="left-0 top-16" />
            <Annotation text={"Microdestellos\ndinámicos"} className="right-0 top-10" />
            <Annotation text={"Rotación\nsuave"} className="bottom-16 left-2" />
            <Annotation text={"Parallax\nsutil"} className="bottom-12 right-2" />
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Nuestros servicios
          </p>
          <h2 className="display mt-3 max-w-xl text-3xl sm:text-4xl">
            Soluciones digitales que trabajan juntas para hacer crecer tu negocio.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((svc) => {
              const Icon = iconBySlug[svc.slug] ?? IconWindow;
              return (
                <Link key={svc.slug} href={`/tienda/${svc.slug}`} className="card group flex flex-col">
                  <Icon className="text-ink" />
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    Functor
                  </p>
                  <h3 className="mt-1 text-sm font-bold uppercase tracking-wide">{svc.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{svc.tagline}</p>
                  <p className="mt-4 flex items-center justify-between text-sm font-medium text-accent">
                    {formatPrice(svc.price)}
                    <IconArrow className="transition-transform group-hover:translate-x-0.5" />
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="border-t border-line py-8 text-center font-display text-lg">
          Estrategia. Tecnología. Automatización. Resultados.
        </div>
      </section>
    </>
  );
}
