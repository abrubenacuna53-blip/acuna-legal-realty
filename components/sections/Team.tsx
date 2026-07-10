import Image from "next/image";
import { TEAM } from "@/lib/constants";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Team() {
  return (
    <section id="equipo" className="section-padding bg-black-soft">
      <div className="container-section">
        <RevealOnScroll className="text-center">
          <p className="eyebrow mx-auto w-fit">Equipo y experiencia</p>
          <h2 className="mt-5 font-display text-3xl text-white sm:text-4xl">
            Experiencia que genera confianza
          </h2>
          <div className="gold-divider mt-6" />
        </RevealOnScroll>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          {TEAM.map((member, i) => (
            <RevealOnScroll key={member.slug} delay={i * 150}>
              <article className="group card-gold-border overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={`Fotografía de ${member.name}, ${member.role}`}
                    fill
                    className="object-cover transition-transform duration-400 group-hover:scale-105"
                    sizes="(min-width: 1024px) 45vw, 90vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                </div>
                <div className="p-8">
                  <h3 className="font-display text-2xl text-white">{member.name}</h3>
                  <p className="mt-1 text-sm uppercase tracking-widest text-gold">
                    {member.role}
                  </p>
                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-text-gray">
                    {member.bio.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
