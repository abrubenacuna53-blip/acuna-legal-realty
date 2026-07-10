import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eye } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { PropertyImageManager } from "@/components/admin/PropertyImageManager";
import { updatePropertyAction } from "@/lib/actions/properties";
import type { Property } from "@/types/property";

export const metadata: Metadata = {
  title: "Editar propiedad",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPropertyPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: property } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("id", id)
    .single();

  if (!property) notFound();

  const boundUpdateAction = updatePropertyAction.bind(null, id);

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-white">Editar propiedad</h1>
          <p className="mt-1 text-sm text-text-gray">{(property as Property).title}</p>
        </div>
        <Link href={`/admin/propiedades/${id}/vista-previa`} target="_blank" className="btn-outline !py-2.5 text-xs">
          <Eye className="h-4 w-4" aria-hidden="true" />
          Vista previa
        </Link>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-lg text-white">Fotografías</h2>
        <div className="mt-4">
          <PropertyImageManager
            propertyId={id}
            images={(property as Property).property_images ?? []}
            mainImageUrl={(property as Property).main_image_url}
          />
        </div>
      </div>

      <div className="mt-10 border-t border-gold/15 pt-10">
        <PropertyForm
          action={boundUpdateAction}
          initialData={property as Property}
          submitLabel="Guardar cambios"
        />
      </div>
    </div>
  );
}
