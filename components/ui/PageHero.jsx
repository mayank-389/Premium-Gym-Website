import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({ title, subtitle, image }) {
  return (
    <section
      className="relative flex min-h-[52vh] items-end overflow-hidden pt-28"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.82)), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="container-shell py-20">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--accent)]">Premium Fitness</p>
          <h1 className="max-w-4xl text-5xl font-bold uppercase leading-tight md:text-7xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-white/80">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/contact">Join Now</ButtonLink>
            <ButtonLink href={siteConfig.contact.phoneHref} variant="secondary">
              Call Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
