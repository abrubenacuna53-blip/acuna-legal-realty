export default function LoadingProperties() {
  return (
    <section className="section-padding container-section" aria-busy="true" aria-label="Cargando propiedades">
      <div className="mx-auto h-10 w-72 animate-pulse rounded-sm bg-black-soft" />
      <div className="mt-14 grid gap-10 lg:grid-cols-[280px_1fr]">
        <div className="h-96 animate-pulse rounded-sm bg-black-soft" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] animate-pulse rounded-sm bg-black-soft" />
          ))}
        </div>
      </div>
    </section>
  );
}
