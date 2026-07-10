import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre completo.")
    .max(120, "El nombre es demasiado largo."),
  phone: z
    .string()
    .trim()
    .min(7, "Ingresa un teléfono válido.")
    .max(20, "El teléfono es demasiado largo.")
    .regex(/^[0-9+\s()-]+$/, "El teléfono contiene caracteres inválidos."),
  email: z.string().trim().email("Ingresa un correo electrónico válido."),
  serviceOfInterest: z
    .string()
    .trim()
    .min(1, "Selecciona un servicio de interés."),
  message: z
    .string()
    .trim()
    .min(10, "Cuéntanos brevemente en qué podemos ayudarte.")
    .max(2000, "El mensaje es demasiado largo."),
  acceptedPrivacyPolicy: z.literal(true, {
    errorMap: () => ({
      message: "Debes aceptar la política de privacidad para continuar.",
    }),
  }),
  // Campo trampa anti-spam: debe llegar vacío. Si un bot lo llena, se rechaza.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const SERVICE_OPTIONS = [
  "Asesoría jurídica",
  "Derecho inmobiliario",
  "Compraventa de bienes inmuebles",
  "Trámites notariales y registrales",
  "Comercialización de una propiedad",
  "Asesoría para inversionistas",
  "Otro",
];
