import ContactForm from "@/components/ContactForm";
import Scene3DClient from "@/components/Scene3DClient";
import { IconTarget, IconChat, IconCube, IconPen, IconGrowth, IconWhatsApp, IconMail } from "@/components/Icons";

const WHATSAPP = "5219995589234"; // +52 1 999 558 9234
const EMAIL = "direccion@functor.studio";

const steps = [
  { n: "01", Icon: IconTarget, title: "Esencia", desc: "Descubrimos la identidad profunda de tu marca, su propósito y lo que la hace única." },
  { n: "02", Icon: IconChat, title: "Relaciones", desc: "Definimos audiencias, mensajes y relaciones clave para construir conexiones reales." },
  { n: "03", Icon: IconCube, title: "Sistema", desc: "Diseñamos un sistema estratégico de contenido y experiencias que funciona en conjunto." },
  { n: "04", Icon: IconPen, title: "Expresión", desc: "Traducimos la estrategia en piezas y experiencias visuales consistentes y memorables." },
  { n: "05", Icon: IconGrowth, title: "Crecimiento", desc: "Medimos, optimizamos y escalamos el sistema para lograr crecimiento sostenible." },
];

function Annotation({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`absolute hidden items-center gap-2 xl:flex ${className}`}>
      <span className="leader-dot" />
      <span className="leader leading-tight">{text}</span>
    </div>
  );
}

export default function MetodologiaPage() {
  return (
    <>
      {/* METHODOLOGY */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="eyebrow">Nuestra metodología</span>
            <h1 className="display mt-6 text-5xl sm:text-6xl">
              Construyamos un sistema de crecimiento para tu marca<span className="dot">.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">
              Un enfoque claro, estratégico y creativo que convierte la esencia de tu marca en resultados medibles.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:border-l lg:border-line lg:pl-10">
            {steps.map(({ n, Icon, title, desc }, i) => (
              <div key={n} className="relative">
                {/* conector punteado entre nodos */}
                {i < steps.length - 1 && (
                  <span className="absolute left-12 right-0 top-6 hidden border-t border-dashed border-line lg:block" />
                )}
                <div className="text-sm font-semibold text-accent">{n}</div>
                <div className="relative mt-3 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white ring-4 ring-paper">
                  <Icon className="h-6 w-6 text-ink" />
                  <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent" />
                </div>
                <h3 className="mt-3 text-sm font-bold">{title}</h3>
                <p className="mt-1 text-xs leading-snug text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" className="scroll-mt-24 bg-paper">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="eyebrow">Hablemos de tu proyecto</span>
            <h2 className="display mt-6 text-4xl sm:text-5xl">
              Cuéntanos tu proyecto. Estaremos encantados de escucharte<span className="dot">.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              Completa el formulario y nuestro equipo se pondrá en contacto contigo a la brevedad.
            </p>

            {/* contacto directo: WhatsApp + correo */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inline-flex bg-[#25D366] text-white hover:bg-[#1ebe57]"
              >
                <IconWhatsApp className="h-5 w-5" /> Escríbenos por WhatsApp
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent"
              >
                <IconMail className="h-5 w-5 text-accent" /> {EMAIL}
              </a>
            </div>

            {/* 3D stacked glass discs (real-time WebGL) */}
            <div className="hero-stage mt-12 hidden h-72 lg:flex">
              <Scene3DClient variant="discs" />
              <Annotation text="halo 3D" className="right-4 top-6" />
              <Annotation text="luz ambiental" className="right-2 top-28" />
              <Annotation text="glow interactivo" className="bottom-6 right-6" />
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
