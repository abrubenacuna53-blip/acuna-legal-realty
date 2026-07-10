import Image from "next/image";
import Link from "next/link";
import { BedDouble, Bath, Car, MapPin } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { formatPrice } from "@/lib/utils/format";
import { buildWhatsAppUrl, SITE_URL, WHATSAPP_REALTY, WHATSAPP_MESSAGES } from "@/lib/constants";
import type { Property } from "@/types/property";

export function PropertyCard({ property }: { property: Property }) {
  const image = property.main_image_url || "/images/property-placeholder-1.jpg";
  const whatsappUrl = buildWhatsAppUrl(
    property.contact_phone || WHATSAPP_REALTY.international,
    WHATSAPP_MESSAGES.property(property.title, `${SITE_URL}/propiedades/${property.slug}`)
  );

  return (
    <article className="card-gold-border group flex h-full flex-col overflow-hidden">
      <Link href={`/propiedades/${property.slug}`} className="relative block aspect-[4/3] w-full overflow-hidden">
        <Image
          src={image}
          alt={`Fotografía principal de ${property.title}`}
          fill
          className="object-cover transition-transform duration-400 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
        />
        <div className="absolute left-4 top-4">
          <StatusBadge status={property.status} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link href={`/propiedades/${property.slug}`}>
          <h3 className="font-display text-lg text-white transition-colors hover:text-gold">
            {property.title}
          </h3>
        </Link>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-text-gray">
          <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          {property.sector}, {property.city}
        </p>

        <p className="mt-4 font-display text-xl text-gold">
          {formatPrice(property.price)}
          {property.negotiable && (
            <span className="ml-2 text-xs font-sans font-normal text-text-gray">Negociable</span>
          )}
        </p>

        <div className="mt-4 flex flex-wrap gap-4 text-xs text-text-gray">
          {property.bedrooms !== null && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" aria-hidden="true" /> {property.bedrooms}
            </span>
          )}
          {property.bathrooms !== null && (
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" aria-hidden="true" /> {property.bathrooms}
            </span>
          )}
          {property.parking_spaces !== null && (
            <span className="flex items-center gap-1.5">
              <Car className="h-4 w-4" aria-hidden="true" /> {property.parking_spaces}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href={`/propiedades/${property.slug}`}
            className="btn-outline flex-1 !py-2.5 text-xs"
          >
            Ver propiedad
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 !py-2.5 text-xs"
          >
            Consultar
          </a>
        </div>
      </div>
    </article>
  );
}
