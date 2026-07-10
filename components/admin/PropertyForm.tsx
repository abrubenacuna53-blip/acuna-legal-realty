"use client";

import { useActionState } from "react";
import { Save, AlertCircle } from "lucide-react";
import type { PropertyFormState } from "@/lib/actions/properties";
import type { Property } from "@/types/property";
import { PROPERTY_TYPE_LABELS, PROPERTY_STATUS_LABELS } from "@/types/property";

interface PropertyFormProps {
  action: (state: PropertyFormState, formData: FormData) => Promise<PropertyFormState>;
  initialData?: Property;
  submitLabel?: string;
}

const initialState: PropertyFormState = {};

export function PropertyForm({ action, initialData, submitLabel = "Guardar propiedad" }: PropertyFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-8">
      {state.error && (
        <p role="alert" className="flex items-center gap-2 rounded-sm border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {state.error}
        </p>
      )}

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-2 font-display text-lg text-white sm:col-span-2">
          Información general
        </legend>

        <Field label="Título" name="title" required defaultValue={initialData?.title} error={state.fieldErrors?.title} />
        <Field
          label="Slug (URL)"
          name="slug"
          placeholder="se genera automáticamente si se deja vacío"
          defaultValue={initialData?.slug}
          error={state.fieldErrors?.slug}
        />
        <Field label="Código interno" name="internal_code" required defaultValue={initialData?.internal_code} error={state.fieldErrors?.internal_code} />

        <div>
          <label htmlFor="property_type" className="mb-1.5 block text-sm font-medium text-offwhite">
            Tipo de propiedad
          </label>
          <select
            id="property_type"
            name="property_type"
            defaultValue={initialData?.property_type ?? "casa"}
            className="w-full rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite focus:border-gold focus:outline-none"
          >
            {Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <Field label="Precio (USD)" name="price" type="number" required defaultValue={initialData?.price} error={state.fieldErrors?.price} />
        <CheckboxField label="Precio negociable" name="negotiable" defaultChecked={initialData?.negotiable} />
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-2 font-display text-lg text-white sm:col-span-2">Ubicación</legend>
        <Field label="Ciudad" name="city" required defaultValue={initialData?.city} error={state.fieldErrors?.city} />
        <Field label="Sector" name="sector" required defaultValue={initialData?.sector} error={state.fieldErrors?.sector} />
        <Field
          label="Dirección referencial"
          name="reference_address"
          defaultValue={initialData?.reference_address ?? ""}
          className="sm:col-span-2"
        />
        <Field
          label="URL de Google Maps (embed)"
          name="maps_url"
          placeholder="https://www.google.com/maps/embed?..."
          defaultValue={initialData?.maps_url ?? ""}
          error={state.fieldErrors?.maps_url}
          className="sm:col-span-2"
        />
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-3">
        <legend className="mb-2 font-display text-lg text-white sm:col-span-3">
          Áreas y distribución
        </legend>
        <Field label="Terreno (m²)" name="land_area" type="number" defaultValue={initialData?.land_area ?? ""} />
        <Field label="Construcción (m²)" name="construction_area" type="number" defaultValue={initialData?.construction_area ?? ""} />
        <Field label="Habitaciones" name="bedrooms" type="number" defaultValue={initialData?.bedrooms ?? ""} />
        <Field label="Baños" name="bathrooms" type="number" defaultValue={initialData?.bathrooms ?? ""} />
        <Field label="Estacionamientos" name="parking_spaces" type="number" defaultValue={initialData?.parking_spaces ?? ""} />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-2 font-display text-lg text-white">Descripción y características</legend>
        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-offwhite">
            Descripción completa
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={6}
            defaultValue={initialData?.description}
            className="w-full resize-y rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite focus:border-gold focus:outline-none"
          />
          {state.fieldErrors?.description && (
            <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.description[0]}</p>
          )}
        </div>
        <div>
          <label htmlFor="features" className="mb-1.5 block text-sm font-medium text-offwhite">
            Características (una por línea)
          </label>
          <textarea
            id="features"
            name="features"
            rows={5}
            placeholder={"Seguridad 24/7\nÁreas verdes\nCocina equipada"}
            defaultValue={initialData?.features.join("\n")}
            className="w-full resize-y rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite focus:border-gold focus:outline-none"
          />
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-2 font-display text-lg text-white sm:col-span-2">
          Video y contacto
        </legend>
        <Field label="Enlace de YouTube" name="youtube_url" defaultValue={initialData?.youtube_url ?? ""} error={state.fieldErrors?.youtube_url} />
        <Field label="Enlace de TikTok" name="tiktok_url" defaultValue={initialData?.tiktok_url ?? ""} error={state.fieldErrors?.tiktok_url} />
        <Field
          label="Teléfono de contacto (formato internacional)"
          name="contact_phone"
          required
          placeholder="593985454801"
          defaultValue={initialData?.contact_phone}
          error={state.fieldErrors?.contact_phone}
        />
        <div>
          <label htmlFor="status" className="mb-1.5 block text-sm font-medium text-offwhite">
            Estado
          </label>
          <select
            id="status"
            name="status"
            defaultValue={initialData?.status ?? "disponible"}
            className="w-full rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite focus:border-gold focus:outline-none"
          >
            {Object.entries(PROPERTY_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      <fieldset className="flex flex-wrap gap-8">
        <legend className="sr-only">Visibilidad</legend>
        <CheckboxField label="Propiedad destacada" name="featured" defaultChecked={initialData?.featured} />
        <CheckboxField label="Publicar (visible en el sitio)" name="published" defaultChecked={initialData?.published} />
      </fieldset>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={isPending} className="btn-primary">
          <Save className="h-4 w-4" aria-hidden="true" />
          {isPending ? "Guardando..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  defaultValue,
  placeholder,
  error,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string | number | null;
  placeholder?: string;
  error?: string[];
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-offwhite">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue ?? undefined}
        className="w-full rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite placeholder:text-text-gray/50 focus:border-gold focus:outline-none"
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error[0]}</p>}
    </div>
  );
}

function CheckboxField({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label htmlFor={name} className="flex items-center gap-3 text-sm text-offwhite">
      <input
        id={name}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded-sm border-gold/40 bg-black-soft text-gold focus:ring-gold"
      />
      {label}
    </label>
  );
}
