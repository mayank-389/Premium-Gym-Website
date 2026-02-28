import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export function Highlights() {
  return (
    <section className="bg-[var(--surface)] py-24">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Why Us"
            title="Luxury Facilities. Proven Systems."
            description="Designed for high outcomes, with the atmosphere and coaching standards of a premium fitness brand."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {siteConfig.highlights.map((point, index) => (
            <Reveal key={point} delay={index * 0.08}>
              <div className="luxury-border surface-panel rounded-xl p-6">
                <p className="text-base text-white/85">{point}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
