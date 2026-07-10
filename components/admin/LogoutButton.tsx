"use client";

import { LogOut } from "lucide-react";
import { signOutAction } from "@/lib/actions/auth";

export function LogoutButton({ compact = false }: { compact?: boolean }) {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className={
          compact
            ? "flex items-center gap-2 text-xs text-text-gray hover:text-gold"
            : "mt-auto flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-text-gray transition-colors hover:bg-red-500/10 hover:text-red-400"
        }
      >
        <LogOut className="h-4 w-4" aria-hidden="true" />
        Cerrar sesión
      </button>
    </form>
  );
}
