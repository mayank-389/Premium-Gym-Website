import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { TrainerCard } from "@/components/ui/TrainerCard";
import { CounterStat } from "@/components/ui/CounterStat";
import { ConversionBand } from "@/components/sections/ConversionBand";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our Gym"
        subtitle="A high-performance local gym created to deliver elite coaching and measurable transformation."
        image="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-[var(--surface)] py-24">
        <div className="container-shell grid gap-12 md:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Our Story"
              title="Mission-Driven Fitness Culture"
              description="This premium template section is intentionally generic and easily replaceable for any local gym brand."
            />
            <p className="mt-6 text-white/80">
              We blend science-backed training, coach accountability, and a motivating atmosphere
              that keeps members consistent. From beginners to athletes, our systems are designed
              to produce visible, long-term results.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {siteConfig.stats.slice(0, 3).map((item) => (
                <CounterStat
                  key={item.label}
                  value={item.value}
                  suffix={item.suffix}
                  label={item.label}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Coaches"
              title="Meet The Expert Trainers"
              description="Trainer profiles add trust and credibility. Swap names, photos, and specializations per client."
              center
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {siteConfig.trainers.map((trainer, idx) => (
              <TrainerCard key={trainer.name} trainer={trainer} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <ConversionBand />
    </>
  );
}
