import { PROCESS_STEPS } from "@/lib/constants";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function WorkProcess() {
  return (
    <section className="section-padding bg-black">
      <div className="container-section">
        <RevealOnScroll className="text-center">
          <p className="eyebrow mx-auto w-fit">Nuestro proceso de trabajo</p>
          <h2 className="mt-5 font-display text-3xl text-white sm:text-4xl">
            Un acompañamiento claro, paso a paso
          </h2>
          <div className="gold-divider mt-6" />
        </RevealOnScroll>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute top-8 left-0 hidden h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((step, i) => (
            <RevealOnScroll key={step.step} delay={i * 120}>
              <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-black font-display text-xl text-gold">
                  {step.step}
                </div>
                <h3 className="mt-5 font-display text-lg text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-gray">
                  {step.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
