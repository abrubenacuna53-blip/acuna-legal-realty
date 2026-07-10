import type { Metadata } from "next";
import { Suspense } from "react";
import { getProperties, getFilterOptions } from "@/lib/properties";
import { propertyFiltersSchema } from "@/lib/validations/property";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { PropertyFilters } from "@/components/properties/PropertyFilters";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Catálogo de Propiedades",
  description:
    "Explore nuestro catálogo completo de propiedades en Ecuador: casas, departamentos, terrenos y más, con asesoría legal incluida.",
  alternates: { canonical: "/propiedades" },
};

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PropertiesPage({ searchParams }: PageProps) {
  const rawParams = await searchParams;
  const flatParams = Object.fromEntries(
    Object.entries(rawParams).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v])
  );
  const parsed = propertyFiltersSchema.safeParse(flatParams);
  const filters = parsed.success ? parsed.data : {};

  const [properties, filterOptions] = await Promise.all([
    getProperties(filters),
    getFilterOptions(),
  ]);

  return (
    <section className="section-padding container-section">
      <div className="text-center">
        <p className="eyebrow mx-auto w-fit">{SITE_NAME}</p>
        <h1 className="mt-5 font-display text-4xl text-white sm:text-5xl">
          Catálogo de Propiedades
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-text-gray">
          Explore nuestra selección de propiedades disponibles, respaldadas
          por asesoría jurídica especializada en cada etapa del proceso.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[280px_1fr]">
        <aside aria-label="Filtros de búsqueda">
          <Suspense fallback={null}>
            <PropertyFilters cities={filterOptions.cities} sectors={filterOptions.sectors} />
          </Suspense>
        </aside>

        <div>
          <p className="mb-6 text-sm text-text-gray">
            {properties.length}{" "}
            {properties.length === 1 ? "propiedad encontrada" : "propiedades encontradas"}
          </p>

          {properties.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-gold/20 bg-black-soft p-12 text-center text-text-gray">
              No se encontraron propiedades con los filtros seleccionados.
              Intenta ajustar tu búsqueda.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
