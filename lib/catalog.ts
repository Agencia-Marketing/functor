export type Service = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: number; // EUR
  delivery: string; // plazo
  features: string[];
};

export const services: Service[] = [
  {
    slug: "landing-page",
    name: "Landing Page",
    category: "Web",
    tagline: "Páginas de alta conversión enfocadas en resultados.",
    description:
      "Diseñamos y desarrollamos una landing de alto rendimiento orientada a un objetivo claro: capturar leads o vender. Copy persuasivo, diseño Functor y métricas desde el día uno.",
    price: 890,
    delivery: "7–10 días",
    features: [
      "Diseño a medida (1 página larga)",
      "Copywriting orientado a conversión",
      "Responsive + velocidad optimizada",
      "Integración de formulario / pixel",
      "1 ronda de revisiones",
    ],
  },
  {
    slug: "website",
    name: "Website",
    category: "Web",
    tagline: "Sitios rápidos, escalables y centrados en el usuario.",
    description:
      "Un sitio corporativo completo construido como sistema: rápido, escalable y fácil de mantener. Hasta 6 secciones con tu identidad de marca.",
    price: 2400,
    delivery: "3–4 semanas",
    features: [
      "Hasta 6 páginas/secciones",
      "Sistema de diseño reutilizable",
      "SEO técnico base",
      "CMS para autogestión",
      "2 rondas de revisiones",
    ],
  },
  {
    slug: "commerce-whatsapp",
    name: "Commerce WhatsApp",
    category: "Web",
    tagline: "Catálogos, pagos y atención directa por WhatsApp.",
    description:
      "Convierte WhatsApp en tu canal de venta: catálogo, carrito y pagos integrados con atención directa. Ideal para venta rápida sin fricción.",
    price: 1200,
    delivery: "2 semanas",
    features: [
      "Catálogo conectado",
      "Flujo de pago integrado",
      "Respuestas automatizadas",
      "Panel de pedidos",
    ],
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    category: "Web",
    tagline: "Tiendas online optimizadas para vender más.",
    description:
      "Tienda online completa optimizada para conversión: catálogo, checkout, pagos y analítica. Lista para escalar tu volumen de ventas.",
    price: 3600,
    delivery: "4–6 semanas",
    features: [
      "Catálogo + variantes",
      "Checkout y pagos (Stripe)",
      "Gestión de inventario",
      "Analítica de ventas",
      "3 rondas de revisiones",
    ],
  },
  {
    slug: "social-ads-setup",
    name: "Social Ads Setup",
    category: "Performance",
    tagline: "Estructura y optimización de campañas en redes.",
    description:
      "Montamos y optimizamos tus campañas en Meta y TikTok con estructura profesional: públicos, creatividades y medición real del ROAS.",
    price: 950,
    delivery: "1 semana",
    features: [
      "Estructura de campañas",
      "Configuración de píxeles/eventos",
      "Públicos y segmentación",
      "Reporte de ROAS",
    ],
  },
  {
    slug: "google-search-setup",
    name: "Google Search Setup",
    category: "Performance",
    tagline: "Campañas en buscadores con foco en conversión.",
    description:
      "Campañas de Google Search estructuradas para captar demanda con intención de compra. Keywords, anuncios y conversiones medibles.",
    price: 850,
    delivery: "1 semana",
    features: [
      "Investigación de keywords",
      "Estructura de campañas",
      "Anuncios optimizados",
      "Seguimiento de conversiones",
    ],
  },
  {
    slug: "google-display-setup",
    name: "Google Display Setup",
    category: "Performance",
    tagline: "Audiencias, creatividades y segmentación inteligente.",
    description:
      "Campañas de display para generar alcance y remarketing con creatividades efectivas y segmentación precisa.",
    price: 780,
    delivery: "1 semana",
    features: [
      "Audiencias y remarketing",
      "Banners adaptables",
      "Segmentación avanzada",
      "Optimización continua",
    ],
  },
  {
    slug: "youtube-ads-setup",
    name: "YouTube Ads Setup",
    category: "Performance",
    tagline: "Estrategia y anuncios en video que generan demanda.",
    description:
      "Estrategia de anuncios en video para YouTube que genera demanda y posiciona tu marca con creatividades pensadas para captar.",
    price: 1100,
    delivery: "1–2 semanas",
    features: [
      "Estrategia de video ads",
      "Configuración de campañas",
      "Públicos por intención",
      "Reporte de rendimiento",
    ],
  },
  {
    slug: "ai-sales-agent",
    name: "AI Sales Agent",
    category: "Automatización",
    tagline: "Agentes con IA que califican, responden y convierten 24/7.",
    description:
      "Un agente de IA que atiende, califica y convierte leads en automático las 24 horas, integrado con tus canales y tu CRM.",
    price: 1900,
    delivery: "2–3 semanas",
    features: [
      "Agente IA entrenado con tu marca",
      "Calificación de leads",
      "Integración multicanal",
      "Conexión a CRM",
    ],
  },
  {
    slug: "lead-funnel",
    name: "Lead Funnel",
    category: "Automatización",
    tagline: "Embudo completo para atraer, nutrir y convertir leads.",
    description:
      "Diseñamos e implementamos un embudo completo: captación, nurturing automatizado y conversión, medido de punta a punta.",
    price: 1600,
    delivery: "2–3 semanas",
    features: [
      "Diseño de embudo completo",
      "Automatización de email/WhatsApp",
      "Lead scoring",
      "Dashboard de conversión",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const categories = ["Todos", "Web", "Performance", "Automatización"];

export function formatPrice(eur: number) {
  // Separador de miles con punto, determinista (independiente del ICU del runtime).
  const n = Math.round(eur)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${n} €`;
}
