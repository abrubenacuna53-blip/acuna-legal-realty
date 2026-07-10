"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, Scale, Home, X } from "lucide-react";
import {
  WHATSAPP_LEGAL,
  WHATSAPP_REALTY,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

export function WhatsAppFloatingButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <div
        className={cn(
          "flex flex-col gap-2 rounded-sm border border-gold/30 bg-black-soft p-3 shadow-gold-lg transition-all duration-250 origin-bottom-right",
          open
            ? "scale-100 opacity-100 pointer-events-auto"
            : "scale-90 opacity-0 pointer-events-none"
        )}
        role="menu"
        aria-hidden={!open}
      >
        <a
          role="menuitem"
          href={buildWhatsAppUrl(WHATSAPP_LEGAL.international, WHATSAPP_MESSAGES.legal)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-sm px-4 py-3 text-sm font-medium text-offwhite transition-colors hover:bg-gold/10"
        >
          <Scale className="h-4 w-4 text-gold" aria-hidden="true" />
          {WHATSAPP_LEGAL.label}
        </a>
        <a
          role="menuitem"
          href={buildWhatsAppUrl(WHATSAPP_REALTY.international, WHATSAPP_MESSAGES.realty)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-sm px-4 py-3 text-sm font-medium text-offwhite transition-colors hover:bg-gold/10"
        >
          <Home className="h-4 w-4 text-gold" aria-hidden="true" />
          {WHATSAPP_REALTY.label}
        </a>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Cerrar opciones de WhatsApp" : "Contactar por WhatsApp"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-black shadow-gold-lg transition-transform duration-250 hover:scale-105 active:scale-95"
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
