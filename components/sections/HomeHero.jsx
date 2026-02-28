"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/config/site";

export function HomeHero() {
  return (
    <section
      className="relative flex min-h-screen items-end overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.9)), url(https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1800&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="container-shell pb-24 pt-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--accent)]"
        >
          Real Local Fitness Center
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="max-w-5xl text-5xl font-bold uppercase leading-[0.95] md:text-8xl"
        >
          Push Harder.
          <span className="text-gradient block">Live Stronger.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.2 }}
          className="mt-5 max-w-xl text-white/80"
        >
          High-performance coaching, premium facilities, and a transformation system built for
          lasting results.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <ButtonLink href="/contact">Join Now</ButtonLink>
          <ButtonLink href={siteConfig.contact.phoneHref} variant="secondary">
            Call Now
          </ButtonLink>
          <ButtonLink href={siteConfig.contact.whatsappHref} variant="secondary">
            WhatsApp
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
