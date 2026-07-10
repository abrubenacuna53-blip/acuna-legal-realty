import type { Metadata } from "next";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { createPropertyAction } from "@/lib/actions/properties";

export const metadata: Metadata = {
  title: "Nueva propiedad",
  robots: { index: false, follow: false },
};

export default function NewPropertyPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl text-white">Nueva propiedad</h1>
      <p className="mt-1 text-sm text-text-gray">
        Completa la información. Podrás subir fotografías después de crear la
        propiedad.
      </p>
      <div className="mt-8">
        <PropertyForm action={createPropertyAction} submitLabel="Crear propiedad" />
      </div>
    </div>
  );
}
