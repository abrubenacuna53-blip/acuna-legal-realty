import { Building2, Home, Scale, Lock, type LucideIcon } from "lucide-react";
import { TRUST_INDICATORS } from "@/lib/constants";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const ICONS: Record<string, LucideIcon> = { Building2, Home, Scale, Lock };

export function TrustIndicators() {
  return (
    <section className="border-y border-gold/15 bg-black-soft py-12" aria-label="Indicadores de confianza">
      <div className="container-section grid grid-cols-2 gap-8 lg:grid-cols-4">
        {TRUST_INDICATORS.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <RevealOnScroll key={item.label} delay={i * 100}>
              <div className="flex items-center gap-4">
                {Icon && (
                  <Icon className="h-9 w-9 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                )}
                <div>
                  <p className="font-display text-xl text-white sm:text-2xl">{item.value}</p>
                  <p className="text-xs uppercase tracking-wider text-text-gray sm:text-sm">
                    {item.label}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
