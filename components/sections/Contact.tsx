import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "./ContactForm";
import {
  CONTACT_INFO,
  WHATSAPP_LEGAL,
  WHATSAPP_REALTY,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Contact() {
  return (
    <section id="contacto" className="section-padding bg-black">
      <div className="container-section grid gap-16 lg:grid-cols-2">
        <RevealOnScroll>
          <p className="eyebrow">Contacto</p>
          <h2 className="mt-5 font-display text-3xl text-white sm:text-4xl">
            Conversemos sobre su caso
          </h2>
          <p className="mt-4 max-w-md text-text-gray">
            Complete el formulario o escríbanos directamente por WhatsApp.
            Le responderemos a la brevedad.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_LEGAL.international, WHATSAPP_MESSAGES.legal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-offwhite transition-colors hover:text-gold"
                >
                  {WHATSAPP_LEGAL.local} — {WHATSAPP_LEGAL.label}
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_REALTY.international, WHATSAPP_MESSAGES.realty)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-offwhite transition-colors hover:text-gold"
                >
                  {WHATSAPP_REALTY.local} — {WHATSAPP_REALTY.label}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-sm text-offwhite transition-colors hover:text-gold"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span className="text-sm text-offwhite">{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span className="text-sm text-offwhite">{CONTACT_INFO.schedule}</span>
            </li>
          </ul>

          <div
            className="mt-10 flex aspect-video w-full items-center justify-center rounded-sm border border-gold/25 bg-black-soft text-sm text-text-gray"
            role="img"
            aria-label="Espacio reservado para el mapa de ubicación"
          >
            Mapa de ubicación — agregar URL de Google Maps
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={150}>
          <div className="card-gold-border p-8">
            <ContactForm />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
