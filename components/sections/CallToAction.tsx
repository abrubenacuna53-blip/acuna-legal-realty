import { CalendarCheck, Home } from "lucide-react";
import {
  WHATSAPP_LEGAL,
  WHATSAPP_REALTY,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-black py-20">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,164,90,0.12),_transparent_60%)]"
        aria-hidden="true"
      />
      <div className="container-section relative z-10">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl text-white sm:text-4xl">
            ¿Está listo para proteger su patrimonio y tomar decisiones con
            respaldo profesional?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-gray sm:text-lg">
            Converse con nuestro equipo y reciba una orientación legal o
            inmobiliaria adaptada a sus necesidades.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={buildWhatsAppUrl(WHATSAPP_LEGAL.international, WHATSAPP_MESSAGES.legal)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Agendar asesoría legal
            </a>
            <a
              href={buildWhatsAppUrl(WHATSAPP_REALTY.international, WHATSAPP_MESSAGES.realty)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Consultar por una propiedad
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
