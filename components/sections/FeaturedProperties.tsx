import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProperties } from "@/lib/properties";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export async function FeaturedProperties() {
  const properties = await getFeaturedProperties(4);

  return (
    <section id="propiedades-destacadas" className="section-padding bg-black-soft">
      <div className="container-section">
        <RevealOnScroll className="text-center">
          <p className="eyebrow mx-auto w-fit">Propiedades destacadas</p>
          <h2 className="mt-5 font-display text-3xl text-white sm:text-4xl">
            Selección exclusiva de propiedades
          </h2>
          <div className="gold-divider mt-6" />
        </RevealOnScroll>

        {properties.length > 0 ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {properties.map((property, i) => (
              <RevealOnScroll key={property.id} delay={i * 100}>
                <PropertyCard property={property} />
              </RevealOnScroll>
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-sm border border-gold/20 bg-black p-10 text-center text-text-gray">
            <p>
              Aún no hay propiedades destacadas publicadas. Agrégalas desde el{" "}
              <Link href="/admin" className="text-gold underline underline-offset-4">
                panel de administración
              </Link>
              .
            </p>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link href="/propiedades" className="btn-outline">
            Ver todas las propiedades
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
