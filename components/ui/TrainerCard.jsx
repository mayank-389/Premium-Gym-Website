"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function TrainerCard({ trainer, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="group overflow-hidden rounded-xl luxury-border surface-panel"
    >
      <div className="relative h-80 overflow-hidden">
        <Image
          src={trainer.image}
          alt={trainer.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold uppercase">{trainer.name}</h3>
        <p className="mt-1 text-sm uppercase tracking-wider text-[var(--accent)]">{trainer.role}</p>
        <p className="mt-3 text-sm text-white/75">{trainer.bio}</p>
      </div>
    </motion.article>
  );
}
