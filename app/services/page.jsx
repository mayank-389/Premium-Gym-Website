import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { siteConfig } from "@/config/site";
import { ConversionBand } from "@/components/sections/ConversionBand";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Training Services"
        subtitle="Programs for strength, fat loss, conditioning, and mobility with premium coaching quality."
        image="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="bg-[var(--surface)] py-24">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="What We Offer"
              title="High-Impact Services"
              description="Cards include hover lift, shadow depth, and image zoom to reinforce premium interaction design."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {siteConfig.services.map((service, idx) => (
              <ServiceCard key={service.title} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>
      <ConversionBand />
    </>
  );
}
