import { createClient } from "@/lib/supabase/server";
import type { Property, PropertyFilters } from "@/types/property";

/**
 * Capa de acceso a datos para propiedades. Centraliza las consultas a
 * Supabase que usan las páginas públicas (catálogo, detalle, destacadas).
 * Solo devuelve propiedades publicadas (published = true).
 */

export async function getFeaturedProperties(limit = 4): Promise<Property[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Error al obtener propiedades destacadas:", error.message);
    return [];
  }
  return (data as Property[]) ?? [];
}

export async function getProperties(filters: PropertyFilters = {}): Promise<Property[]> {
  const supabase = await createClient();
  let query = supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("published", true);

  if (filters.city) query = query.ilike("city", `%${filters.city}%`);
  if (filters.sector) query = query.ilike("sector", `%${filters.sector}%`);
  if (filters.property_type) query = query.eq("property_type", filters.property_type);
  if (filters.status) query = query.eq("status", filters.status);
  if (filters.min_price !== undefined) query = query.gte("price", filters.min_price);
  if (filters.max_price !== undefined) query = query.lte("price", filters.max_price);
  if (filters.bedrooms !== undefined) query = query.gte("bedrooms", filters.bedrooms);
  if (filters.search) {
    query = query.or(
      `title.ilike.%${filters.search}%,city.ilike.%${filters.search}%,sector.ilike.%${filters.search}%`
    );
  }

  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) {
    console.error("Error al obtener propiedades:", error.message);
    return [];
  }
  return (data as Property[]) ?? [];
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error) {
    if (error.code !== "PGRST116") {
      console.error("Error al obtener la propiedad:", error.message);
    }
    return null;
  }
  return data as Property;
}

export async function getRelatedProperties(
  property: Property,
  limit = 3
): Promise<Property[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("published", true)
    .eq("city", property.city)
    .neq("id", property.id)
    .limit(limit);

  if (error) {
    console.error("Error al obtener propiedades relacionadas:", error.message);
    return [];
  }
  return (data as Property[]) ?? [];
}

export async function getFilterOptions(): Promise<{
  cities: string[];
  sectors: string[];
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select("city, sector")
    .eq("published", true);

  if (error || !data) return { cities: [], sectors: [] };

  const rows = data as { city: string; sector: string }[];
  const cities = Array.from(new Set(rows.map((d) => d.city))).sort();
  const sectors = Array.from(new Set(rows.map((d) => d.sector))).sort();
  return { cities, sectors };
}
