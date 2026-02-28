"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md shadow-lg shadow-black/40" : "bg-transparent"
      }`}
    >
      <nav className="container-shell flex min-h-20 items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-widest text-white">
          {siteConfig.brand.logoText}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded border border-white/25 px-3 py-2 text-sm text-white md:hidden"
        >
          Menu
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm uppercase tracking-wider transition hover:text-[var(--accent)] ${
                pathname === item.href ? "text-[var(--accent)]" : "text-white/85"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.contact.phoneHref}
            className="rounded bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black"
          >
            Call Now
          </a>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-black/95 md:hidden">
          <div className="container-shell flex flex-col py-4">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm uppercase tracking-widest text-white/90"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={siteConfig.contact.phoneHref}
              className="mt-2 rounded bg-[var(--accent)] px-4 py-3 text-center text-sm font-semibold text-black"
            >
              Call Now
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
}
