import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin, Clock } from "lucide-react";
import {
  SITE_NAME,
  CONTACT_INFO,
  SOCIAL_LINKS,
  WHATSAPP_LEGAL,
  WHATSAPP_REALTY,
  SERVICES,
  NAV_LINKS,
} from "@/lib/constants";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-black-soft">
      <div className="container-section grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt={`Logotipo de ${SITE_NAME}`}
              width={40}
              height={40}
            />
            <span className="font-display text-lg text-white">
              ACUÑA <span className="text-gold">LEGAL &amp; REALTY</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-text-gray">
            Integramos el derecho y los bienes raíces para ofrecer soluciones
            patrimoniales seguras, eficientes y orientadas a resultados.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Acuña Legal & Realty"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-black"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Acuña Legal & Realty"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-black"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Acuña Legal & Realty"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-black"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Servicios</h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.slice(0, 6).map((service) => (
              <li key={service.name}>
                <span className="text-sm text-text-gray">{service.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Enlaces rápidos</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-text-gray transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Contacto</h3>
          <ul className="mt-4 space-y-3 text-sm text-text-gray">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {WHATSAPP_LEGAL.local} · {WHATSAPP_REALTY.local}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="transition-colors hover:text-gold"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{CONTACT_INFO.schedule}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="container-section flex flex-col items-center justify-between gap-4 py-6 text-xs text-text-gray md:flex-row">
          <p>
            © {currentYear} {SITE_NAME}. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="/politica-de-privacidad" className="transition-colors hover:text-gold">
              Política de Privacidad
            </Link>
            <Link href="/terminos-y-condiciones" className="transition-colors hover:text-gold">
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
