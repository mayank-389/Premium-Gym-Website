import { siteConfig } from "@/config/site";

export function FloatingActions() {
  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-black shadow-xl transition hover:scale-105"
        >
          WhatsApp
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-black/95 p-3 md:hidden">
        <div className="container-shell grid grid-cols-2 gap-3">
          <a
            href={siteConfig.contact.phoneHref}
            className="rounded bg-[var(--accent)] px-4 py-3 text-center text-sm font-semibold text-black"
          >
            Call Now
          </a>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-white/35 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
