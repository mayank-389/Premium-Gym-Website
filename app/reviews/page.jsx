import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewSlider } from "@/components/ui/ReviewSlider";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { ConversionBand } from "@/components/sections/ConversionBand";

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        title="Member Reviews"
        subtitle="Build social proof with real testimonials, star ratings, and transformation stories."
        image="https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-[var(--surface)] py-24">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="Trusted By Local Members"
              description="The slider auto-rotates to keep the page dynamic while spotlighting success stories."
              center
            />
          </Reveal>
          <div className="mt-12">
            <ReviewSlider reviews={siteConfig.reviews} />
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {siteConfig.reviews.map((review, idx) => (
              <Reveal key={`${review.name}-${idx}`} delay={idx * 0.08}>
                <article className="luxury-border surface-panel rounded-xl p-6">
                  <p className="text-[var(--accent)]">{"★".repeat(review.rating)}</p>
                  <p className="mt-3 text-white/85">"{review.text}"</p>
                  <p className="mt-4 text-sm uppercase tracking-wider text-white/70">{review.name}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ConversionBand />
    </>
  );
}
