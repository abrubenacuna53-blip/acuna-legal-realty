import type { Metadata } from "next";
import { CONTACT_INFO, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: `Política de privacidad y tratamiento de datos personales de ${SITE_NAME}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-padding container-section max-w-3xl">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-5 font-display text-4xl text-white">Política de Privacidad</h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-gray">
        <p>
          [Contenido editable] En {SITE_NAME} valoramos la privacidad de
          nuestros clientes y visitantes. Esta política describe cómo
          recopilamos, usamos y protegemos la información personal que nos
          proporciona a través de nuestro sitio web, formularios de contacto
          y canales de WhatsApp.
        </p>
        <p>
          La información recopilada (nombre, teléfono, correo electrónico y
          mensaje) se utiliza exclusivamente para responder sus consultas y
          brindarle asesoría legal o inmobiliaria. No compartimos su
          información con terceros sin su consentimiento, salvo obligación
          legal.
        </p>
        <p>
          Usted puede solicitar la actualización o eliminación de sus datos
          personales escribiéndonos a{" "}
          <a href={`mailto:${CONTACT_INFO.email}`} className="text-gold underline underline-offset-4">
            {CONTACT_INFO.email}
          </a>
          .
        </p>
        <p className="text-xs text-text-gray/70">
          Este texto es un modelo general y debe ser revisado por un
          profesional del derecho antes de su publicación definitiva, para
          asegurar el cumplimiento de la Ley Orgánica de Protección de Datos
          Personales del Ecuador (LOPDP).
        </p>
      </div>
    </section>
  );
}
