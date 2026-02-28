import Link from "next/link";
import { ReviewSlider } from "@/components/ui/ReviewSlider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export function TestimonialsPreview() {
  return (
    <section className="py-24">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Reviews"
            title="Real Member Transformations"
            description="Consistent social proof for trust, credibility, and conversions."
            center
          />
        </Reveal>
        <div className="mt-10">
          <ReviewSlider reviews={siteConfig.reviews} />
        </div>
        <div className="mt-8 text-center">
          <Link href="/reviews" className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
            See All Reviews
          </Link>
        </div>
      </div>
    </section>
  );
}
