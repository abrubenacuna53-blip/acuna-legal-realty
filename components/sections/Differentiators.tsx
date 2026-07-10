import { ShieldCheck, Award, UserCheck, Lightbulb, type LucideIcon } from "lucide-react";
import { DIFFERENTIATORS } from "@/lib/constants";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const ICONS: Record<string, LucideIcon> = { ShieldCheck, Award, UserCheck, Lightbulb };

export function Differentiators() {
  return (
    <section className="section-padding bg-offwhite text-black">
      <div className="container-section">
        <RevealOnScroll className="text-center">
          <p className="eyebrow mx-auto w-fit text-gold-dark before:bg-gold-dark">
            Nuestros diferenciales
          </p>
          <h2 className="mt-5 font-display text-3xl text-black sm:text-4xl">
            Lo que nos distingue
          </h2>
          <div className="gold-divider mt-6" />
        </RevealOnScroll>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <RevealOnScroll key={item.title} delay={i * 100}>
                <div>
                  {Icon && (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-dark/40">
                      <Icon className="h-6 w-6 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                  )}
                  <h3 className="mt-5 font-display text-lg text-black">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/60">
                    {item.description}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
