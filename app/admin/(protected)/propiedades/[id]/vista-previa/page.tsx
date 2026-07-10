import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PropertyDetailView } from "@/components/properties/PropertyDetailView";
import type { Property } from "@/types/property";

export const metadata: Metadata = {
  title: "Vista previa de propiedad",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PropertyPreviewPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: property } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("id", id)
    .single();

  if (!property) notFound();

  return (
    <div>
      <div className="border-b border-amber-500/40 bg-amber-500/10 px-6 py-3 text-center text-sm text-amber-400">
        Vista previa administrativa — esta página no es pública hasta que la
        propiedad esté marcada como &quot;Publicada&quot;.
      </div>
      <PropertyDetailView
        property={property as Property}
        breadcrumbHref="/admin/propiedades"
        breadcrumbLabel="Panel de propiedades"
      />
    </div>
  );
}
