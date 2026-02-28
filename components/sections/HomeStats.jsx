import { siteConfig } from "@/config/site";
import { CounterStat } from "@/components/ui/CounterStat";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HomeStats() {
  return (
    <section className="py-24">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Results"
            title="Numbers That Build Trust"
            description="Social proof that increases confidence and membership enquiries."
            center
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((item) => (
            <CounterStat
              key={item.label}
              value={item.value}
              suffix={item.suffix}
              label={item.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
