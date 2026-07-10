import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: `Términos y condiciones de uso del sitio web de ${SITE_NAME}.`,
};

export default function TermsPage() {
  return (
    <section className="section-padding container-section max-w-3xl">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-5 font-display text-4xl text-white">Términos y Condiciones</h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-gray">
        <p>
          [Contenido editable] El acceso y uso de este sitio web implica la
          aceptación de los presentes términos y condiciones. La información
          publicada sobre propiedades y servicios tiene fines informativos y
          no constituye una oferta vinculante hasta la firma de los
          documentos correspondientes.
        </p>
        <p>
          Los precios, características y disponibilidad de las propiedades
          publicadas pueden variar sin previo aviso. {SITE_NAME} no se hace
          responsable por decisiones tomadas exclusivamente con base en la
          información del sitio sin la debida asesoría profesional.
        </p>
        <p>
          Queda prohibida la reproducción total o parcial del contenido de
          este sitio sin autorización previa y por escrito.
        </p>
        <p className="text-xs text-text-gray/70">
          Este texto es un modelo general y debe ser revisado por un
          profesional del derecho antes de su publicación definitiva.
        </p>
      </div>
    </section>
  );
}
