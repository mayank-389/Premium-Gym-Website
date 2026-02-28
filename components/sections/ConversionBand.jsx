import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export function ConversionBand() {
  return (
    <section className="py-24">
      <div className="container-shell">
        <Reveal>
          <div className="luxury-border rounded-2xl bg-[linear-gradient(120deg,#101010_0%,#1a1a1a_65%,#151515_100%)] p-10 text-center md:p-14">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent)]">Start Today</p>
            <h3 className="mt-4 text-4xl font-bold uppercase md:text-5xl">
              Book A Free Gym Tour
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-white/80">
              Make this section client-editable to push instant enquiries, calls, and WhatsApp chats.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/contact">Join Now</ButtonLink>
              <ButtonLink href={siteConfig.contact.phoneHref} variant="secondary">
                Call Now
              </ButtonLink>
              <ButtonLink href={siteConfig.contact.whatsappHref} variant="secondary">
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
