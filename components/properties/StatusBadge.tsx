import { cn } from "@/lib/utils/cn";
import { PROPERTY_STATUS_LABELS, type PropertyStatus } from "@/types/property";

const STATUS_STYLES: Record<PropertyStatus, string> = {
  disponible: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  reservada: "bg-amber-500/15 text-amber-400 border-amber-500/40",
  vendida: "bg-red-500/15 text-red-400 border-red-500/40",
};

export function StatusBadge({ status }: { status: PropertyStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        STATUS_STYLES[status]
      )}
    >
      {PROPERTY_STATUS_LABELS[status]}
    </span>
  );
}
