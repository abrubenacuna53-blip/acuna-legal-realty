import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function AboutUs() {
  return (
    <section id="nosotros" className="section-padding bg-black">
      <div className="container-section max-w-4xl">
        <RevealOnScroll>
          <p className="eyebrow">Quiénes somos</p>
          <h2 className="mt-5 font-display text-3xl text-white sm:text-4xl">
            ACUÑA LEGAL &amp; REALTY
          </h2>
          <p className="mt-3 font-display text-xl text-gold sm:text-2xl">
            Seguridad jurídica. Visión inmobiliaria. Resultados con valor.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="mt-8 space-y-6 text-base leading-relaxed text-text-gray sm:text-lg">
            <p>
              Acuña Legal &amp; Realty es una firma especializada en servicios
              jurídicos, gestión inmobiliaria y asesoría patrimonial.
              Integramos conocimiento legal, experiencia comercial y
              herramientas tecnológicas para ofrecer soluciones seguras,
              eficientes y adaptadas a las necesidades de cada cliente.
            </p>
            <p>
              Acompañamos a personas, familias, inversionistas y empresas en
              la compraventa de bienes inmuebles, revisión documental,
              estructuración de contratos, trámites notariales y registrales,
              comercialización de propiedades y análisis de oportunidades de
              inversión.
            </p>
            <p>
              Nuestro trabajo no se limita a publicar o vender inmuebles.
              Revisamos cada operación desde una perspectiva jurídica y
              comercial, procurando reducir riesgos, fortalecer las
              negociaciones y brindar acompañamiento hasta la culminación del
              proceso.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
