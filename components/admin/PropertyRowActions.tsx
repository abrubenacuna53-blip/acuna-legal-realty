"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Star, Trash2, Eye, EyeOff } from "lucide-react";
import {
  setFeaturedAction,
  setPublishedAction,
  setStatusAction,
  deletePropertyAction,
} from "@/lib/actions/properties";
import type { PropertyStatus } from "@/types/property";
import { PROPERTY_STATUS_LABELS } from "@/types/property";
import { cn } from "@/lib/utils/cn";

interface PropertyRowActionsProps {
  id: string;
  title: string;
  featured: boolean;
  published: boolean;
  status: PropertyStatus;
}

export function PropertyRowActions({
  id,
  title,
  featured,
  published,
  status,
}: PropertyRowActionsProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const [confirmDelete, setConfirmDelete] = useState(false);

  function handleToggleFeatured() {
    startTransition(async () => {
      await setFeaturedAction(id, !featured);
      router.refresh();
    });
  }

  function handleTogglePublished() {
    startTransition(async () => {
      await setPublishedAction(id, !published);
      router.refresh();
    });
  }

  function handleStatusChange(newStatus: PropertyStatus) {
    startTransition(async () => {
      await setStatusAction(id, newStatus);
      router.refresh();
    });
  }

  function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    startTransition(async () => {
      await deletePropertyAction(id);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={status}
        onChange={(e) => handleStatusChange(e.target.value as PropertyStatus)}
        disabled={isPending}
        aria-label={`Cambiar estado de ${title}`}
        className="rounded-sm border border-gold/25 bg-black px-2 py-1.5 text-xs text-offwhite focus:border-gold focus:outline-none"
      >
        {Object.entries(PROPERTY_STATUS_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={handleToggleFeatured}
        disabled={isPending}
        aria-pressed={featured}
        title={featured ? "Quitar de destacadas" : "Marcar como destacada"}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-sm border transition-colors",
          featured
            ? "border-gold bg-gold/15 text-gold"
            : "border-gold/25 text-text-gray hover:text-gold"
        )}
      >
        <Star className="h-4 w-4" fill={featured ? "currentColor" : "none"} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={handleTogglePublished}
        disabled={isPending}
        aria-pressed={published}
        title={published ? "Pasar a borrador" : "Publicar"}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-sm border transition-colors",
          published
            ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-400"
            : "border-gold/25 text-text-gray hover:text-gold"
        )}
      >
        {published ? <Eye className="h-4 w-4" aria-hidden="true" /> : <EyeOff className="h-4 w-4" aria-hidden="true" />}
      </button>

      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        title="Eliminar propiedad"
        className={cn(
          "flex h-8 items-center gap-1.5 rounded-sm border px-2.5 text-xs transition-colors",
          confirmDelete
            ? "border-red-500 bg-red-500/20 text-red-400"
            : "border-gold/25 text-text-gray hover:border-red-500/50 hover:text-red-400"
        )}
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        {confirmDelete ? "¿Confirmar?" : ""}
      </button>
    </div>
  );
}
