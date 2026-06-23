import Link from "next/link";
import Shape3D from "@/components/Shape3D";
import { IconArrow, IconCube, IconSpark, IconBrand, IconAutomation, IconGlobe } from "@/components/Icons";

const projects = [
  {
    tag: "Experiencia inmersiva",
    title: "Video Mapping Experience.",
    desc: "Narrativas visuales que transforman espacios en experiencias memorables.",
    grad: "from-[#0b1b3a] via-[#10306b] to-[#06122b]",
  },
  {
    tag: "Contenido audiovisual",
    title: "Studio Podcast / Talking Head.",
    desc: "Espacios profesionales y producción audiovisual para comunicar con claridad.",
    grad: "from-[#0a1830] via-[#1a3f7a] to-[#050d1f]",
  },
  {
    tag: "Producción audiovisual",
    title: "Producción de contenido.",
    desc: "Estrategia, preproducción y ejecución de contenidos que conectan y posicionan.",
    grad: "from-[#0c1426] via-[#16356a] to-[#070f22]",
  },
];

const more = [
  { Icon: IconCube, label: "LED Stage Experience" },
  { Icon: IconSpark, label: "Sky Lighting Experience" },
  { Icon: IconBrand, label: "Architectural Lighting Experience" },
  { Icon: IconAutomation, label: "Pro Audio Experience" },
  { Icon: IconGlobe, label: "Full Event Experience" },
];

export default function ProyectosPage() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Shape3D
        name="aros"
        float
        className="pointer-events-none absolute -right-16 -top-10 hidden h-80 w-80 opacity-50 lg:block"
        sizes="320px"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        {/* header */}
        <span className="eyebrow">Proyectos que generan impacto</span>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-2">
          <h1 className="display text-5xl sm:text-6xl">
            Experiencias, contenido y espacios diseñados para impactar<span className="dot">.</span>
          </h1>
          <p className="max-w-md text-muted lg:pb-3">
            Diseñamos y producimos experiencias audiovisuales, espacios y contenidos que conectan marcas con personas.
          </p>
        </div>

        {/* project cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-2xl border border-line bg-white">
              {/* TODO: sustituir el placeholder por <Image src=... fill /> con la foto real del proyecto */}
              <div className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${p.grad}`}>
                {/* patrón geométrico fino para que no se vea vacío */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-50"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/15"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full border border-white/10"
                />
                <span className="absolute left-4 top-4 z-10 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                  {p.tag}
                </span>
                <span className="font-display text-2xl font-bold tracking-wide text-white/90">
                  FU<span className="inline-block -scale-x-100">N</span>CTOR
                </span>
                <span className="absolute bottom-4 text-[9px] uppercase tracking-[0.4em] text-white/40">
                  Studio
                </span>
              </div>
              <div className="p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Functor</p>
                <h3 className="display mt-1 text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm text-muted">{p.desc}</p>
                <Link href="/metodologia#contacto" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
                  Ver proyecto <IconArrow className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* more experiences strip */}
        <div className="mt-14 border-t border-line pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Más experiencias que elevan tu marca
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {more.map(({ Icon, label }) => (
              <Link key={label} href="/metodologia#contacto" className="group flex items-start gap-3">
                <Icon className="shrink-0 text-ink" />
                <span className="text-sm leading-tight">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">Functor</span>
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-14 text-center font-display text-xl">
          Estrategia, creatividad y tecnología. Un sistema claro para resultados extraordinarios.
        </p>
      </div>
    </section>
  );
}
