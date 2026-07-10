"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface PropertyGalleryProps {
  images: { url: string; alt: string }[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const list = images.length > 0 ? images : [{ url: "/images/property-placeholder-1.jpg", alt: title }];
  const [active, setActive] = useState(0);

  function prev() {
    setActive((i) => (i === 0 ? list.length - 1 : i - 1));
  }
  function next() {
    setActive((i) => (i === list.length - 1 ? 0 : i + 1));
  }

  return (
    <div>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold/25 bg-black-soft">
        <Image
          src={list[active]!.url}
          alt={list[active]!.alt}
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1024px) 60vw, 100vw"
        />

        {list.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-gold hover:text-black"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Imagen siguiente"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-gold hover:text-black"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="absolute bottom-3 right-3 rounded-sm bg-black/70 px-2.5 py-1 text-xs text-white">
              {active + 1} / {list.length}
            </div>
          </>
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {list.map((img, i) => (
            <button
              key={img.url + i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver imagen ${i + 1}`}
              aria-current={i === active}
              className={cn(
                "relative aspect-square overflow-hidden rounded-sm border transition-colors",
                i === active ? "border-gold" : "border-gold/20 hover:border-gold/50"
              )}
            >
              <Image src={img.url} alt={img.alt} fill className="object-cover" sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
