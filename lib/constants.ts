/**
 * Información institucional centralizada de Acuña Legal & Realty.
 * Los valores marcados como "editable" están pensados para moverse a
 * variables de entorno o a una tabla de configuración en Supabase más
 * adelante; por ahora se centralizan aquí para facilitar su edición.
 */

export const SITE_NAME = "Acuña Legal & Realty";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.acunalegalrealty.com";

export const SITE_DESCRIPTION =
  "Firma especializada en servicios jurídicos, gestión inmobiliaria y asesoría patrimonial en Ecuador. Protegemos su patrimonio, impulsamos sus inversiones.";

// Números de contacto (formato local y formato internacional para WhatsApp)
export const WHATSAPP_LEGAL = {
  label: "Asesoría legal",
  local: "0995176953",
  international: "593995176953",
};

export const WHATSAPP_REALTY = {
  label: "Gestión inmobiliaria",
  local: "0985454801",
  international: "593985454801",
};

export const WHATSAPP_MESSAGES = {
  legal:
    "Hola, deseo recibir información sobre los servicios legales de Acuña Legal & Realty.",
  realty:
    "Hola, deseo recibir información sobre una propiedad o los servicios inmobiliarios de Acuña Legal & Realty.",
  property: (title: string, url: string) =>
    `Hola, deseo recibir información sobre la propiedad: ${title}. Enlace: ${url}.`,
};

export function buildWhatsAppUrl(
  phoneInternational: string,
  message: string
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneInternational}?text=${encoded}`;
}

// Contacto institucional (editable)
export const CONTACT_INFO = {
  email: "info@acunalegalrealty.com",
  address: "Samborondón, Ecuador",
  schedule: "Lunes a viernes, 9:00 – 18:00",
};

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/acunalegalrealty",
  instagram: "https://instagram.com/acunalegalrealty",
  linkedin: "https://linkedin.com/company/acunalegalrealty",
};

export const NAV_LINKS = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Propiedades", href: "/propiedades" },
  { label: "Equipo", href: "/#equipo" },
  { label: "Contacto", href: "/#contacto" },
];

export const TEAM = [
  {
    slug: "ruben-acuna",
    name: "Ab. Rubén Acuña",
    role: "Director Legal y Estratégico",
    photo: "/images/ruben-acuna.jpg",
    bio: [
      "El Ab. Rubén Acuña cuenta con más de trece años de experiencia en Derecho Notarial, Registral, Inmobiliario y Civil. Su trayectoria profesional se ha enfocado en la estructuración, revisión y formalización de actos jurídicos relacionados con bienes inmuebles, contratos y procedimientos notariales y registrales.",
      "Ha cursado un Diplomado en Inteligencia Artificial para Negocios en la Universidad San Francisco de Quito y un Diplomado en Derecho Notarial y Registral. Actualmente continúa fortaleciendo su formación mediante estudios de Maestría en Inteligencia Artificial con enfoque en LegalTech en la Universidad Internacional de Valencia.",
      "Su visión integra experiencia jurídica, innovación tecnológica y estrategia empresarial para desarrollar soluciones modernas, seguras y eficientes.",
    ],
  },
  {
    slug: "jose-pinilla",
    name: "Sr. José Pinilla",
    role: "Director Inmobiliario",
    photo: "/images/jose-pinilla.jpg",
    bio: [
      "El Sr. José Pinilla cuenta con más de veinticinco años de experiencia en la comercialización y negociación de bienes inmuebles. Durante su trayectoria ha acompañado a propietarios, compradores e inversionistas en procesos de promoción, negociación y cierre de operaciones inmobiliarias.",
      "Su conocimiento del mercado, capacidad de negociación y trato personalizado permiten desarrollar estrategias comerciales enfocadas en presentar adecuadamente cada propiedad, identificar compradores potenciales y facilitar acuerdos claros y beneficiosos para las partes.",
      "Su experiencia constituye un respaldo fundamental para la gestión inmobiliaria de Acuña Legal & Realty.",
    ],
  },
] as const;

export const SERVICES = [
  { icon: "Scale", name: "Asesoría jurídica" },
  { icon: "Building2", name: "Derecho inmobiliario" },
  { icon: "Handshake", name: "Compraventa de bienes inmuebles" },
  { icon: "FileSignature", name: "Promesas de compraventa" },
  { icon: "FileText", name: "Elaboración y revisión de contratos" },
  { icon: "SearchCheck", name: "Estudios de títulos" },
  { icon: "ShieldCheck", name: "Revisión de certificados de gravámenes" },
  { icon: "Landmark", name: "Trámites notariales" },
  { icon: "Building", name: "Gestión registral" },
  { icon: "FileCheck2", name: "Regularización documental" },
  { icon: "Megaphone", name: "Comercialización de propiedades" },
  { icon: "TrendingUp", name: "Marketing inmobiliario" },
  { icon: "Calculator", name: "Avalúos y análisis de mercado" },
  { icon: "LineChart", name: "Asesoría para inversionistas" },
] as const;

export const DIFFERENTIATORS = [
  {
    icon: "ShieldCheck",
    title: "Seguridad jurídica",
    description:
      "Analizamos la documentación y las condiciones de cada operación para identificar riesgos y brindar mayor tranquilidad.",
  },
  {
    icon: "Award",
    title: "Experiencia profesional",
    description:
      "Integramos más de trece años de experiencia jurídica y más de veinticinco años de trayectoria inmobiliaria.",
  },
  {
    icon: "UserCheck",
    title: "Atención personalizada",
    description:
      "Cada cliente recibe acompañamiento directo, comunicación clara y seguimiento durante todo el proceso.",
  },
  {
    icon: "Lightbulb",
    title: "Innovación",
    description:
      "Incorporamos tecnología y herramientas de inteligencia artificial para organizar, analizar y optimizar procesos legales e inmobiliarios.",
  },
] as const;

export const PROCESS_STEPS = [
  { step: 1, title: "Asesoría inicial", description: "Entendemos sus necesidades y objetivos." },
  { step: 2, title: "Análisis jurídico y comercial", description: "Evaluamos la documentación y la situación legal." },
  { step: 3, title: "Promoción y negociación", description: "Buscamos las mejores condiciones para usted." },
  { step: 4, title: "Firma, inscripción y cierre", description: "Formalizamos la operación con total seguridad." },
] as const;

export const TRUST_INDICATORS = [
  { icon: "Building2", value: "+13 años", label: "Experiencia jurídica" },
  { icon: "Home", value: "+25 años", label: "Experiencia inmobiliaria" },
  { icon: "Scale", value: "Asesoría integral", label: "Legal e inmobiliaria" },
  { icon: "Lock", value: "Procesos seguros", label: "Acompañamiento profesional" },
] as const;
