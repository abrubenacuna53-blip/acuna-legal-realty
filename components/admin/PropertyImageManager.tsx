"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Upload, Trash2, Star, ArrowUp, ArrowDown, AlertCircle } from "lucide-react";
import {
  uploadPropertyImagesAction,
  deletePropertyImageAction,
  reorderPropertyImagesAction,
  setMainImageAction,
} from "@/lib/actions/properties";
import type { PropertyImage } from "@/types/property";
import { cn } from "@/lib/utils/cn";

interface PropertyImageManagerProps {
  propertyId: string;
  images: PropertyImage[];
  mainImageUrl: string | null;
}

export function PropertyImageManager({ propertyId, images, mainImageUrl }: PropertyImageManagerProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const sorted = [...images].sort((a, b) => a.display_order - b.display_order);

  function handleUpload(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await uploadPropertyImagesAction(propertyId, formData);
      if (result?.error) {
        setError(result.error);
      } else {
        formRef.current?.reset();
        router.refresh();
      }
    });
  }

  function handleDelete(imageId: string) {
    startTransition(async () => {
      await deletePropertyImageAction(imageId, propertyId);
      router.refresh();
    });
  }

  function handleSetMain(url: string) {
    startTransition(async () => {
      await setMainImageAction(propertyId, url);
      router.refresh();
    });
  }

  function handleMove(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= sorted.length) return;
    const reordered = [...sorted];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved!);
    startTransition(async () => {
      await reorderPropertyImagesAction(propertyId, reordered.map((img) => img.id));
      router.refresh();
    });
  }

  return (
    <div>
      <form
        ref={formRef}
        action={handleUpload}
        className="flex flex-col gap-4 rounded-sm border border-dashed border-gold/40 bg-black-soft p-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <label htmlFor="images" className="mb-1.5 block text-sm font-medium text-offwhite">
            Subir fotografías
          </label>
          <input
            id="images"
            name="images"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            required
            className="block w-full text-sm text-text-gray file:mr-4 file:rounded-sm file:border-0 file:bg-gold file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:text-black hover:file:bg-gold-light"
          />
          <p className="mt-1.5 text-xs text-text-gray">
            Formatos JPG, PNG o WEBP. Máximo 8 MB por imagen, hasta 15 imágenes por carga.
          </p>
        </div>
        <button type="submit" disabled={isPending} className="btn-primary shrink-0">
          <Upload className="h-4 w-4" aria-hidden="true" />
          {isPending ? "Subiendo..." : "Subir"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      {sorted.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {sorted.map((image, index) => {
            const isMain = image.image_url === mainImageUrl;
            return (
              <div
                key={image.id}
                className={cn(
                  "group relative aspect-square overflow-hidden rounded-sm border",
                  isMain ? "border-gold" : "border-gold/20"
                )}
              >
                <Image src={image.image_url} alt={image.alt_text || ""} fill className="object-cover" sizes="200px" />
                {isMain && (
                  <span className="absolute left-2 top-2 rounded-sm bg-gold px-2 py-0.5 text-[10px] font-semibold uppercase text-black">
                    Principal
                  </span>
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-black/70 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleMove(index, -1)}
                      disabled={index === 0 || isPending}
                      aria-label="Mover a la izquierda / arriba"
                      className="flex h-7 w-7 items-center justify-center rounded-sm bg-black-soft text-gold disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(index, 1)}
                      disabled={index === sorted.length - 1 || isPending}
                      aria-label="Mover a la derecha / abajo"
                      className="flex h-7 w-7 items-center justify-center rounded-sm bg-black-soft text-gold disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSetMain(image.image_url)}
                    disabled={isMain || isPending}
                    className="flex items-center gap-1 rounded-sm bg-black-soft px-2 py-1 text-[11px] text-gold disabled:opacity-30"
                  >
                    <Star className="h-3 w-3" aria-hidden="true" />
                    Principal
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(image.id)}
                    disabled={isPending}
                    className="flex items-center gap-1 rounded-sm bg-red-500/20 px-2 py-1 text-[11px] text-red-400"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    Eliminar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
