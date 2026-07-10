"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useTransition } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PROPERTY_TYPE_LABELS, PROPERTY_STATUS_LABELS } from "@/types/property";

interface PropertyFiltersProps {
  cities: string[];
  sectors: string[];
}

export function PropertyFilters({ cities, sectors }: PropertyFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  function clearFilters() {
    startTransition(() => {
      router.push(pathname);
    });
  }

  const hasActiveFilters = searchParams.toString().length > 0;

  return (
    <div className="card-gold-border p-6">
      <div className="flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 text-sm font-semibold text-gold"
          aria-expanded={open}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filtros
        </button>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-text-gray hover:text-gold"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" /> Limpiar
          </button>
        )}
      </div>

      <div className={`${open ? "grid" : "hidden"} mt-5 gap-5 lg:mt-0 lg:grid lg:grid-cols-1`}>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold"
            aria-hidden="true"
          />
          <label htmlFor="search" className="sr-only">
            Buscar propiedades
          </label>
          <input
            id="search"
            type="search"
            placeholder="Buscar por título, ciudad o sector..."
            defaultValue={searchParams.get("search") ?? ""}
            onChange={(e) => updateParam("search", e.target.value)}
            className="w-full rounded-sm border border-gold/25 bg-black py-2.5 pl-10 pr-3 text-sm text-offwhite placeholder:text-text-gray/60 focus:border-gold focus:outline-none"
          />
        </div>

        <FilterSelect
          id="city"
          label="Ciudad"
          value={searchParams.get("city") ?? ""}
          onChange={(v) => updateParam("city", v)}
          options={cities}
        />

        <FilterSelect
          id="sector"
          label="Sector"
          value={searchParams.get("sector") ?? ""}
          onChange={(v) => updateParam("sector", v)}
          options={sectors}
        />

        <FilterSelect
          id="property_type"
          label="Tipo"
          value={searchParams.get("property_type") ?? ""}
          onChange={(v) => updateParam("property_type", v)}
          options={Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => ({ value, label }))}
        />

        <FilterSelect
          id="status"
          label="Estado"
          value={searchParams.get("status") ?? ""}
          onChange={(v) => updateParam("status", v)}
          options={Object.entries(PROPERTY_STATUS_LABELS).map(([value, label]) => ({ value, label }))}
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="min_price" className="mb-1.5 block text-xs uppercase tracking-wider text-text-gray">
              Precio mínimo
            </label>
            <input
              id="min_price"
              type="number"
              min={0}
              defaultValue={searchParams.get("min_price") ?? ""}
              onChange={(e) => updateParam("min_price", e.target.value)}
              className="w-full rounded-sm border border-gold/25 bg-black px-3 py-2.5 text-sm text-offwhite focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="max_price" className="mb-1.5 block text-xs uppercase tracking-wider text-text-gray">
              Precio máximo
            </label>
            <input
              id="max_price"
              type="number"
              min={0}
              defaultValue={searchParams.get("max_price") ?? ""}
              onChange={(e) => updateParam("max_price", e.target.value)}
              className="w-full rounded-sm border border-gold/25 bg-black px-3 py-2.5 text-sm text-offwhite focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="bedrooms" className="mb-1.5 block text-xs uppercase tracking-wider text-text-gray">
            Habitaciones (mínimo)
          </label>
          <input
            id="bedrooms"
            type="number"
            min={0}
            defaultValue={searchParams.get("bedrooms") ?? ""}
            onChange={(e) => updateParam("bedrooms", e.target.value)}
            className="w-full rounded-sm border border-gold/25 bg-black px-3 py-2.5 text-sm text-offwhite focus:border-gold focus:outline-none"
          />
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="hidden items-center justify-center gap-1.5 text-xs text-text-gray hover:text-gold lg:flex"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" /> Limpiar filtros
          </button>
        )}

        {isPending && <p className="text-xs text-gold">Actualizando resultados...</p>}
      </div>
    </div>
  );
}

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[] | { value: string; label: string }[];
}

function FilterSelect({ id, label, value, onChange, options }: FilterSelectProps) {
  const normalized = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs uppercase tracking-wider text-text-gray">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-gold/25 bg-black px-3 py-2.5 text-sm text-offwhite focus:border-gold focus:outline-none"
      >
        <option value="">Todos</option>
        {normalized.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
