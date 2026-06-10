import Link from "next/link";
import Scene3DClient from "@/components/Scene3DClient";
import { IconArrow, IconStar, IconGrowth, IconBrand, IconPlay, IconUGC, IconGlobe, IconTarget, IconAutomation, IconVideo, IconSpark } from "@/components/Icons";

const pillars = ["Estrategia", "Marca", "Contenido", "Producción", "Experiencia"];

const solutions = [
  { Icon: IconStar, label: "Premium Presence" },
  { Icon: IconGrowth, label: "Growth Partner" },
  { Icon: IconBrand, label: "Brand Base" },
  { Icon: IconPlay, label: "Content Boost" },
  { Icon: IconUGC, label: "UGC Ads" },
  { Icon: IconGlobe, label: "Web Presence" },
  { Icon: IconTarget, label: "Performance Setup" },
  { Icon: IconAutomation, label: "Automation" },
  { Icon: IconVideo, label: "Video Assets" },
  { Icon: IconSpark, label: "Event Experience" },
];

function Annotation({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`absolute hidden items-center gap-2 xl:flex ${className}`}>
      <span className="leader-dot" />
      <span className="leader whitespace-pre-line leading-tight">{text}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="eyebrow">Estrategia que se convierte en sistemas</span>
            <h1 className="display mt-6 text-6xl sm:text-7xl">
              Arquitectura de crecimiento para marcas<span className="dot">.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">
              Estrategia, identidad, contenido, producción y experiencia en un sistema claro.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/metodologia#contacto" className="btn-primary">
                Hablemos de tu proyecto <IconArrow />
              </Link>
              <Link href="/proyectos" className="btn-ghost">
                Conoce nuestro trabajo <IconArrow />
              </Link>
            </div>
          </div>

          {/* 3D hero — interlocking chrome rings (real-time WebGL) */}
          <div className="hero-stage h-[360px] lg:h-[460px]">
            <Scene3DClient variant="rings" />
            <Annotation text={"Rotación\nsuave"} className="left-2 top-10" />
            <Annotation text={"Destellos\nreactivos"} className="right-2 top-8" />
            <Annotation text={"Partículas\nde luz"} className="bottom-16 left-0" />
            <Annotation text={"Parallax\nsutil"} className="bottom-10 right-2" />
          </div>
        </div>

        {/* pillars strip */}
        <div className="mx-auto max-w-7xl px-6 pb-10">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium">
            {pillars.map((p, i) => (
              <span key={p} className="flex items-center gap-6">
                {p}
                {i < pillars.length - 1 && <span className="leader-dot" />}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Un sistema. Múltiples soluciones.
          </p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Todo lo que tu marca necesita para crecer<span className="dot">.</span>
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-5">
            {solutions.map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3 border-l border-line px-3 text-center first:border-l-0 sm:items-start sm:text-left">
                <Icon className="text-ink" />
                <span className="text-sm font-medium leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
