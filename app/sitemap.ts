import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/propiedades`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/politica-de-privacidad`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terminos-y-condiciones`, changeFrequency: "yearly", priority: 0.2 },
  ];

  try {
    const supabase = await createClient();
    const { data: properties } = await supabase
      .from("properties")
      .select("slug, updated_at")
      .eq("published", true);

    const propertyRoutes: MetadataRoute.Sitemap = (properties ?? []).map((p) => ({
      url: `${SITE_URL}/propiedades/${p.slug}`,
      lastModified: p.updated_at,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [...staticRoutes, ...propertyRoutes];
  } catch {
    // Si Supabase aún no está configurado, se devuelve solo el sitemap estático.
    return staticRoutes;
  }
}
