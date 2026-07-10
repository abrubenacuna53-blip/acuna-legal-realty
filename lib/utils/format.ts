/** Formatea un número como precio en dólares (USD, sin decimales). */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

/** Formatea un área en metros cuadrados. */
export function formatArea(area: number | null): string {
  if (area === null) return "—";
  return `${new Intl.NumberFormat("es-EC").format(area)} m²`;
}

/** Convierte un texto en un slug URL-friendly (sin tildes, minúsculas, guiones). */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Formatea una fecha ISO a formato legible en español. */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("es-EC", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(isoDate));
}
