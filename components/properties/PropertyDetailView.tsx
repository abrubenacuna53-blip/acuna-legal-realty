import Link from "next/link";
import { BedDouble, Bath, Car, Ruler, MapPin, Calendar, MessageCircle } from "lucide-react";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { VideoEmbed } from "@/components/properties/VideoEmbed";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { StatusBadge } from "@/components/properties/StatusBadge";
import { formatPrice, formatArea, formatDate } from "@/lib/utils/format";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES, SITE_URL } from "@/lib/constants";
import { PROPERTY_TYPE_LABELS } from "@/types/property";
import type { Property } from "@/types/property";

interface PropertyDetailViewProps {
  property: Property;
  related?: Property[];
  breadcrumbHref?: string;
  breadcrumbLabel?: string;
}

export function PropertyDetailView({
  property,
  related = [],
  breadcrumbHref = "/propiedades",
  breadcrumbLabel = "Propiedades",
}: PropertyDetailViewProps) {
  const images = [
    ...(property.main_image_url
      ? [{ url: property.main_image_url, alt: property.title }]
      : []),
    ...(property.property_images ?? [])
      .sort((a, b) => a.display_order - b.display_order)
      .map((img) => ({ url: img.image_url, alt: img.alt_text || property.title })),
  ];

  const whatsappUrl = buildWhatsAppUrl(
    property.contact_phone,
    WHATSAPP_MESSAGES.property(property.title, `${SITE_URL}/propiedades/${property.slug}`)
  );

  return (
    <section className="section-padding container-section">
      <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-text-gray">
        <Link href="/" className="hover:text-gold">Inicio</Link>
        <span className="mx-2">/</span>
        <Link href={breadcrumbHref} className="hover:text-gold">{breadcrumbLabel}</Link>
        <span className="mx-2">/</span>
        <span className="text-offwhite">{property.title}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        <div>
          <PropertyGallery images={images} title={property.title} />

          <div className="mt-10">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={property.status} />
              <span className="text-xs uppercase tracking-wider text-text-gray">
                {PROPERTY_TYPE_LABELS[property.property_type]} · Código {property.internal_code}
              </span>
              {!property.published && (
                <span className="rounded-sm border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-400">
                  Borrador — no visible públicamente
                </span>
              )}
            </div>
            <h1 className="mt-4 font-display text-3xl text-white sm:text-4xl">{property.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-text-gray">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              {property.sector}, {property.city}
              {property.reference_address ? ` — ${property.reference_address}` : ""}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-y border-gold/15 py-6 sm:grid-cols-4">
              {property.bedrooms !== null && (
                <Feature icon={BedDouble} label="Habitaciones" value={property.bedrooms} />
              )}
              {property.bathrooms !== null && (
                <Feature icon={Bath} label="Baños" value={property.bathrooms} />
              )}
              {property.parking_spaces !== null && (
                <Feature icon={Car} label="Parqueos" value={property.parking_spaces} />
              )}
              {property.construction_area !== null && (
                <Feature icon={Ruler} label="Construcción" value={formatArea(property.construction_area)} />
              )}
            </div>

            <div className="mt-8">
              <h2 className="font-display text-xl text-white">Descripción</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-text-gray">
                {property.description}
              </p>
            </div>

            {property.features.length > 0 && (
              <div className="mt-8">
                <h2 className="font-display text-xl text-white">Características</h2>
                <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {property.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-text-gray">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(property.youtube_url || property.tiktok_url) && (
              <div className="mt-8">
                <h2 className="font-display text-xl text-white">Video</h2>
                <div className="mt-3">
                  <VideoEmbed youtubeUrl={property.youtube_url} tiktokUrl={property.tiktok_url} />
                </div>
              </div>
            )}

            {property.maps_url && (
              <div className="mt-8">
                <h2 className="font-display text-xl text-white">Ubicación</h2>
                <div className="mt-3 aspect-video w-full overflow-hidden rounded-sm border border-gold/25">
                  <iframe
                    src={property.maps_url}
                    title={`Mapa de ubicación de ${property.title}`}
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            )}

            <p className="mt-8 flex items-center gap-1.5 text-xs text-text-gray">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Publicado el {formatDate(property.created_at)}
            </p>
          </div>
        </div>

        <aside className="h-fit lg:sticky lg:top-28">
          <div className="card-gold-border p-7">
            <p className="font-display text-3xl text-gold">{formatPrice(property.price)}</p>
            {property.negotiable && (
              <p className="mt-1 text-xs text-text-gray">Precio negociable</p>
            )}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Consultar por WhatsApp
            </a>
            <p className="mt-4 text-center text-xs text-text-gray">
              Respuesta personalizada de nuestro equipo inmobiliario y legal.
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-2xl text-white">Propiedades relacionadas</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Feature({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof BedDouble;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
      <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
      <p className="mt-2 font-display text-lg text-white">{value}</p>
      <p className="text-xs uppercase tracking-wider text-text-gray">{label}</p>
    </div>
  );
}
