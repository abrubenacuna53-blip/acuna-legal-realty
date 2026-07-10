import {
  Scale,
  Building2,
  Handshake,
  FileSignature,
  FileText,
  SearchCheck,
  ShieldCheck,
  Landmark,
  Building,
  FileCheck2,
  Megaphone,
  TrendingUp,
  Calculator,
  LineChart,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, WHATSAPP_LEGAL, WHATSAPP_MESSAGES, buildWhatsAppUrl } from "@/lib/constants";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const ICONS: Record<string, LucideIcon> = {
  Scale,
  Building2,
  Handshake,
  FileSignature,
  FileText,
  SearchCheck,
  ShieldCheck,
  Landmark,
  Building,
  FileCheck2,
  Megaphone,
  TrendingUp,
  Calculator,
  LineChart,
};

export function Services() {
  return (
    <section id="servicios" className="section-padding bg-black">
      <div className="container-section">
        <RevealOnScroll className="text-center">
          <p className="eyebrow mx-auto w-fit">Nuestros servicios</p>
          <h2 className="mt-5 font-display text-3xl text-white sm:text-4xl">
            Un acompañamiento jurídico e inmobiliario integral
          </h2>
          <div className="gold-divider mt-6" />
        </RevealOnScroll>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            const whatsappUrl = buildWhatsAppUrl(
              WHATSAPP_LEGAL.international,
              `Hola, deseo más información sobre el servicio de ${service.name.toLowerCase()}.`
            );
            return (
              <RevealOnScroll key={service.name} delay={(i % 4) * 80}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-gold-border group flex h-full flex-col gap-4 p-6"
                >
                  {Icon && (
                    <Icon
                      className="h-8 w-8 text-gold transition-transform duration-250 group-hover:scale-110"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}
                  <h3 className="font-display text-lg text-white">{service.name}</h3>
                  <span className="mt-auto text-xs font-medium uppercase tracking-wider text-gold opacity-0 transition-opacity duration-250 group-hover:opacity-100">
                    Consultar por WhatsApp →
                  </span>
                </a>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
