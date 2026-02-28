import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { siteConfig } from "@/config/site";

export function FeaturedServices() {
  return (
    <section className="bg-[var(--surface-soft)] py-24">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Core Programs"
            title="Services Built For Fast Progress"
            description="Every program is structured to improve strength, conditioning, movement quality, and confidence."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteConfig.services.map((service, idx) => (
            <ServiceCard key={service.title} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
