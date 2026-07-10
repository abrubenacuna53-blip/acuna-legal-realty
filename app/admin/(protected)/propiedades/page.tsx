import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PlusCircle, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PropertyRowActions } from "@/components/admin/PropertyRowActions";
import { formatPrice } from "@/lib/utils/format";
import type { Property } from "@/types/property";

export const metadata: Metadata = {
  title: "Propiedades",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage() {
  const supabase = await createClient();
  const { data: properties, error } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl text-white">Propiedades</h1>
          <p className="mt-1 text-sm text-text-gray">
            Administra el catálogo completo de propiedades.
          </p>
        </div>
        <Link href="/admin/propiedades/nueva" className="btn-primary">
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          Nueva propiedad
        </Link>
      </div>

      {error && (
        <p className="mt-6 rounded-sm border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-400">
          Error al cargar propiedades: {error.message}. Verifica que hayas
          ejecutado supabase/schema.sql y que tu usuario esté en admin_users.
        </p>
      )}

      {properties?.length === 0 && !error && (
        <p className="mt-10 text-center text-text-gray">
          Aún no hay propiedades. Crea la primera con el botón &quot;Nueva propiedad&quot;.
        </p>
      )}

      {properties && properties.length > 0 && (
        <div className="mt-8 space-y-3">
          {(properties as Property[]).map((property) => (
            <div
              key={property.id}
              className="flex flex-col gap-4 rounded-sm border border-gold/15 bg-black-soft p-4 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-sm bg-black">
                  <Image
                    src={property.main_image_url || "/images/property-placeholder-1.jpg"}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div>
                  <p className="max-w-[260px] truncate text-sm font-medium text-offwhite">
                    {property.title}
                  </p>
                  <p className="text-xs text-text-gray">
                    {property.internal_code} · {property.city} · {formatPrice(property.price)}
                  </p>
                  <p className="mt-0.5 text-xs">
                    {property.published ? (
                      <span className="text-emerald-400">Publicada</span>
                    ) : (
                      <span className="text-text-gray">Borrador</span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <PropertyRowActions
                  id={property.id}
                  title={property.title}
                  featured={property.featured}
                  published={property.published}
                  status={property.status}
                />
                <Link
                  href={`/admin/propiedades/${property.id}/editar`}
                  aria-label={`Editar ${property.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-gold/25 text-gold hover:bg-gold/10"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
