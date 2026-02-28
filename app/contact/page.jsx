import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Our Team"
        subtitle="Call, WhatsApp, or submit the form to book your consultation and gym walkthrough."
        image="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-[var(--surface)] py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Get In Touch"
              title="Start Your Fitness Journey"
              description="Keep this content editable per gym client. Leads can be routed to CRM, email, or WhatsApp."
            />
            <form className="mt-8 space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-md border border-white/20 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-md border border-white/20 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-md border border-white/20 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
              <textarea
                rows={5}
                placeholder="Tell us about your fitness goals"
                className="w-full rounded-md border border-white/20 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
              <button
                type="submit"
                className="rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-black"
              >
                Send Enquiry
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5">
              <div className="luxury-border overflow-hidden rounded-xl">
                <iframe
                  title="Gym Location Map"
                  src={siteConfig.contact.mapEmbed}
                  className="h-80 w-full"
                  loading="lazy"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="luxury-border surface-panel rounded-xl p-6">
                  <p className="text-xs uppercase tracking-wider text-[var(--accent)]">Call</p>
                  <a href={siteConfig.contact.phoneHref} className="mt-2 block font-semibold text-white">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <p className="mt-4 text-xs uppercase tracking-wider text-[var(--accent)]">WhatsApp</p>
                  <a href={siteConfig.contact.whatsappHref} className="mt-2 block text-white">
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                </div>
                <div className="luxury-border surface-panel rounded-xl p-6">
                  <p className="text-xs uppercase tracking-wider text-[var(--accent)]">Gym Timings</p>
                  <div className="mt-2 space-y-2 text-sm text-white/80">
                    {siteConfig.contact.timings.map((slot) => (
                      <p key={slot}>{slot}</p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={siteConfig.contact.phoneHref}>Call Now</ButtonLink>
                <ButtonLink href={siteConfig.contact.whatsappHref} variant="secondary">
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
