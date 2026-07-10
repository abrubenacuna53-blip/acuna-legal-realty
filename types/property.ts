/**
 * Tipos correspondientes al modelo de datos de Supabase.
 * Ver /supabase/schema.sql para la definición de las tablas.
 */

export type PropertyStatus = "disponible" | "reservada" | "vendida";

export type PropertyType =
  | "casa"
  | "departamento"
  | "terreno"
  | "oficina"
  | "local_comercial"
  | "edificio"
  | "finca";

export interface PropertyImage {
  id: string;
  property_id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
  created_at: string;
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  internal_code: string;
  property_type: PropertyType;
  price: number;
  negotiable: boolean;
  city: string;
  sector: string;
  reference_address: string | null;
  land_area: number | null;
  construction_area: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  parking_spaces: number | null;
  description: string;
  features: string[];
  status: PropertyStatus;
  featured: boolean;
  main_image_url: string | null;
  youtube_url: string | null;
  tiktok_url: string | null;
  maps_url: string | null;
  contact_phone: string;
  published: boolean;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
  property_images?: PropertyImage[];
}

export interface PropertyFilters {
  city?: string;
  sector?: string;
  property_type?: PropertyType;
  min_price?: number;
  max_price?: number;
  bedrooms?: number;
  status?: PropertyStatus;
  search?: string;
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  casa: "Casa",
  departamento: "Departamento",
  terreno: "Terreno",
  oficina: "Oficina",
  local_comercial: "Local comercial",
  edificio: "Edificio",
  finca: "Finca / Hacienda",
};

export const PROPERTY_STATUS_LABELS: Record<PropertyStatus, string> = {
  disponible: "Disponible",
  reservada: "Reservada",
  vendida: "Vendida",
};
