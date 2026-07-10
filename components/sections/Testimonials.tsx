import { Star } from "lucide-react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

/**
 * No se inventan testimonios reales. Este contenido es explícitamente
 * un placeholder editable hasta que la firma proporcione testimonios
 * verificados de clientes.
 */
const PLACEHOLDER_COUNT = 3;

export function Testimonials() {
  return (
    <section className="section-padding bg-offwhite text-black">
      <div className="container-section">
        <RevealOnScroll className="text-center">
          <p className="eyebrow mx-auto w-fit text-gold-dark before:bg-gold-dark">
            Lo que dicen nuestros clientes
          </p>
          <h2 className="mt-5 font-display text-3xl text-black sm:text-4xl">
            Testimonios
          </h2>
          <div className="gold-divider mt-6" />
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
            <RevealOnScroll key={i} delay={i * 120}>
              <div className="flex h-full flex-col rounded-sm border border-black/10 bg-white p-7 shadow-sm">
                <div className="flex gap-1 text-gold-dark" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-sm italic leading-relaxed text-black/60">
                  &quot;Testimonio pendiente de aprobación.&quot;
                </p>
                <p className="mt-5 text-sm font-semibold text-black/80">
                  Cliente pendiente de identificar
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
