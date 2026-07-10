import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Acceso al panel",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ redirectTo?: string; error?: string }>;
}

export default async function AdminLoginPage({ searchParams }: PageProps) {
  const { redirectTo, error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-6 py-24">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image src="/images/logo.png" alt="Acuña Legal & Realty" width={64} height={64} />
          <h1 className="mt-5 font-display text-2xl text-white">Panel de administración</h1>
          <p className="mt-2 text-sm text-text-gray">
            Ingresa con tu correo y contraseña de administrador.
          </p>
        </div>

        {error === "not_admin" && (
          <p role="alert" className="mb-4 rounded-sm border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            Tu cuenta no tiene permisos de administrador para este panel.
          </p>
        )}

        <div className="card-gold-border p-8">
          <LoginForm redirectTo={redirectTo} />
        </div>
      </div>
    </div>
  );
}
