"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { ConversionBand } from "@/components/sections/ConversionBand";

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gym Gallery"
        subtitle="Showcase real equipment, classes, and member energy to increase trust and visit intent."
        image="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-[var(--surface-soft)] py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Facilities"
            title="Premium Environment"
            description="Use actual local gym photos when deploying for a client for maximum conversion."
            center
          />
          <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {siteConfig.gallery.map((src, idx) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.04 }}
                className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl luxury-border"
              >
                <div className="relative h-72 w-full">
                  <Image
                    src={src}
                    alt={`Gym gallery image ${idx + 1}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ConversionBand />
    </>
  );
}
