import Link from "next/link";
import Image from "next/image";
import { LayoutList, PlusCircle, ExternalLink } from "lucide-react";
import { LogoutButton } from "@/components/admin/LogoutButton";

export default function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-black">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-gold/15 bg-black-soft p-6 lg:flex">
        <Link href="/admin/propiedades" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="Acuña Legal & Realty" width={36} height={36} />
          <span className="font-display text-sm text-white">Panel Admin</span>
        </Link>

        <nav className="mt-10 flex flex-1 flex-col gap-1" aria-label="Navegación del panel">
          <Link
            href="/admin/propiedades"
            className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-offwhite transition-colors hover:bg-gold/10 hover:text-gold"
          >
            <LayoutList className="h-4 w-4" aria-hidden="true" />
            Propiedades
          </Link>
          <Link
            href="/admin/propiedades/nueva"
            className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-offwhite transition-colors hover:bg-gold/10 hover:text-gold"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            Nueva propiedad
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-offwhite transition-colors hover:bg-gold/10 hover:text-gold"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Ver sitio público
          </Link>
        </nav>

        <LogoutButton />
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-gold/15 bg-black-soft px-6 py-4 lg:hidden">
          <Link href="/admin/propiedades" className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Acuña Legal & Realty" width={32} height={32} />
            <span className="font-display text-sm text-white">Panel Admin</span>
          </Link>
          <LogoutButton compact />
        </header>
        <main className="p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
