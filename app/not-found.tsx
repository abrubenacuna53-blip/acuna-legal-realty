import Link from "next/link";
import { Home, Building2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-5 font-display text-4xl text-white sm:text-5xl">
        Página no encontrada
      </h1>
      <p className="mt-4 max-w-md text-text-gray">
        La página que buscas no existe o fue movida. Verifica el enlace o
        regresa al inicio.
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link href="/" className="btn-primary">
          <Home className="h-4 w-4" aria-hidden="true" />
          Volver al inicio
        </Link>
        <Link href="/propiedades" className="btn-outline">
          <Building2 className="h-4 w-4" aria-hidden="true" />
          Ver propiedades
        </Link>
      </div>
    </section>
  );
}
