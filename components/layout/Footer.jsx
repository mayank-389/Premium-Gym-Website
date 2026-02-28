import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-12">
      <div className="container-shell grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold tracking-widest">{siteConfig.brand.logoText}</p>
          <p className="mt-3 max-w-xs text-sm text-white/75">{siteConfig.brand.description}</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
            Quick Links
          </p>
          <div className="flex flex-col gap-2">
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/80 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
            Contact
          </p>
          <p className="text-sm text-white/80">{siteConfig.contact.address}</p>
          <a href={siteConfig.contact.phoneHref} className="mt-2 block text-sm text-white/90">
            {siteConfig.contact.phoneDisplay}
          </a>
          <a href={siteConfig.contact.whatsappHref} className="mt-1 block text-sm text-white/90">
            WhatsApp Us
          </a>
        </div>
      </div>
    </footer>
  );
}
