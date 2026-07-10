"use client";

import { useActionState } from "react";
import { LogIn, AlertCircle } from "lucide-react";
import { signInAction, type LoginState } from "@/lib/actions/auth";

const initialState: LoginState = {};

export function LoginForm({ redirectTo }: { redirectTo?: string }) {
  const [state, formAction, isPending] = useActionState(signInAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="redirectTo" value={redirectTo ?? "/admin/propiedades"} />

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-offwhite">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-sm border border-gold/25 bg-black px-4 py-3 text-sm text-offwhite focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-offwhite">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-sm border border-gold/25 bg-black px-4 py-3 text-sm text-offwhite focus:border-gold focus:outline-none"
        />
      </div>

      {state.error && (
        <p role="alert" className="flex items-center gap-2 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {state.error}
        </p>
      )}

      <button type="submit" disabled={isPending} className="btn-primary w-full">
        <LogIn className="h-4 w-4" aria-hidden="true" />
        {isPending ? "Ingresando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}
