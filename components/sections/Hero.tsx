import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-black pt-20"
    >
      {/* Fondo con degradado e imagen */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-ruben.jpg"
          alt="Ab. Rubén Acuña, Director Legal y Estratégico de Acuña Legal & Realty"
          fill
          priority
          className="object-cover object-center opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      <div className="container-section relative z-10 grid gap-12 py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Acuña Legal &amp; Realty</p>
          <h1 className="mt-6 font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Protegemos su patrimonio.
            <br />
            <span className="text-gold">Impulsamos sus inversiones.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-gray sm:text-lg">
            En Acuña Legal &amp; Realty integramos experiencia jurídica,
            conocimiento inmobiliario y soluciones estratégicas para proteger
            el patrimonio de nuestros clientes y acompañarlos en decisiones
            seguras, transparentes y orientadas a resultados.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/#contacto" className="btn-primary">
              Solicitar asesoría
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/propiedades" className="btn-outline">
              Ver propiedades
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-gray md:flex">
        <span className="text-xs uppercase tracking-[0.3em]">Descubra más</span>
        <div className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
