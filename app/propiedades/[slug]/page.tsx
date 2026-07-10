import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPropertyBySlug, getRelatedProperties } from "@/lib/properties";
import { PropertyDetailView } from "@/components/properties/PropertyDetailView";
import { SITE_URL } from "@/lib/constants";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Propiedad no encontrada" };

  const description = property.description.slice(0, 155);
  return {
    title: property.title,
    description,
    alternates: { canonical: `/propiedades/${property.slug}` },
    openGraph: {
      title: property.title,
      description,
      images: property.main_image_url ? [{ url: property.main_image_url }] : undefined,
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const related = await getRelatedProperties(property);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: property.title,
    description: property.description,
    image: property.main_image_url ?? undefined,
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: "USD",
      availability:
        property.status === "disponible"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/propiedades/${property.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <PropertyDetailView property={property} related={related} />
    </>
  );
}
