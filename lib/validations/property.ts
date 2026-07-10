import { z } from "zod";

const PROPERTY_TYPES = [
  "casa",
  "departamento",
  "terreno",
  "oficina",
  "local_comercial",
  "edificio",
  "finca",
] as const;

const PROPERTY_STATUSES = ["disponible", "reservada", "vendida"] as const;

const optionalUrl = z
  .string()
  .trim()
  .url("Ingresa una URL válida.")
  .optional()
  .or(z.literal(""));

export const propertyFormSchema = z.object({
  title: z.string().trim().min(5, "El título es muy corto.").max(160),
  slug: z
    .string()
    .trim()
    .min(3, "El slug es muy corto.")
    .regex(/^[a-z0-9-]+$/, "Usa solo minúsculas, números y guiones."),
  internal_code: z.string().trim().min(1, "El código interno es obligatorio."),
  property_type: z.enum(PROPERTY_TYPES),
  price: z.coerce.number().positive("El precio debe ser mayor a 0."),
  negotiable: z.boolean().default(false),
  city: z.string().trim().min(2, "La ciudad es obligatoria."),
  sector: z.string().trim().min(2, "El sector es obligatorio."),
  reference_address: z.string().trim().optional().or(z.literal("")),
  land_area: z.coerce.number().nonnegative().optional().nullable(),
  construction_area: z.coerce.number().nonnegative().optional().nullable(),
  bedrooms: z.coerce.number().int().nonnegative().optional().nullable(),
  bathrooms: z.coerce.number().int().nonnegative().optional().nullable(),
  parking_spaces: z.coerce.number().int().nonnegative().optional().nullable(),
  description: z
    .string()
    .trim()
    .min(30, "Agrega una descripción más completa (mínimo 30 caracteres)."),
  features: z.array(z.string().trim().min(1)).default([]),
  status: z.enum(PROPERTY_STATUSES).default("disponible"),
  featured: z.boolean().default(false),
  youtube_url: optionalUrl,
  tiktok_url: optionalUrl,
  maps_url: optionalUrl,
  contact_phone: z
    .string()
    .trim()
    .min(7, "Ingresa un teléfono de contacto válido."),
  published: z.boolean().default(false),
});

export type PropertyFormValues = z.infer<typeof propertyFormSchema>;

export const propertyFiltersSchema = z.object({
  city: z.string().trim().optional(),
  sector: z.string().trim().optional(),
  property_type: z.enum(PROPERTY_TYPES).optional(),
  min_price: z.coerce.number().nonnegative().optional(),
  max_price: z.coerce.number().nonnegative().optional(),
  bedrooms: z.coerce.number().int().nonnegative().optional(),
  status: z.enum(PROPERTY_STATUSES).optional(),
  search: z.string().trim().optional(),
});
