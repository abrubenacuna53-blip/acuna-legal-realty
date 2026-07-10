"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, CalendarCheck } from "lucide-react";
import { NAV_LINKS, WHATSAPP_LEGAL, WHATSAPP_MESSAGES, buildWhatsAppUrl } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scheduleUrl = buildWhatsAppUrl(WHATSAPP_LEGAL.international, WHATSAPP_MESSAGES.legal);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-400",
        scrolled
          ? "bg-black/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(200,164,90,0.2)]"
          : "bg-gradient-to-b from-black/70 to-transparent"
      )}
    >
      <div className="container-section flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Ir al inicio">
          <Image
            src="/images/logo.png"
            alt="Logotipo de Acuña Legal & Realty"
            width={44}
            height={44}
            priority
            className="h-11 w-11"
          />
          <span className="hidden font-display text-lg tracking-wide text-white sm:block">
            ACUÑA <span className="text-gold">LEGAL &amp; REALTY</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-offwhite/90 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={scheduleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline gap-2 !py-2.5 !px-5 text-xs"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Agendar asesoría
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-gold lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú de navegación"
          aria-expanded={mobileOpen}
        >
          <Menu className="h-7 w-7" aria-hidden="true" />
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black transition-opacity duration-400 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación móvil"
      >
        <div className="container-section flex h-20 items-center justify-between">
          <Image src="/images/logo.png" alt="Logotipo de Acuña Legal & Realty" width={40} height={40} />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú"
            className="flex h-10 w-10 items-center justify-center text-gold"
          >
            <X className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
        <nav
          className="container-section mt-10 flex flex-col gap-8"
          aria-label="Navegación móvil"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl text-offwhite transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={scheduleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="btn-primary mt-4 w-fit"
          >
            Agendar asesoría
          </a>
        </nav>
      </div>
    </header>
  );
}
