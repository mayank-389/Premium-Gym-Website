"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, UserRoundCheck, Waves } from "lucide-react";

const iconMap = {
  Dumbbell,
  HeartPulse,
  UserRoundCheck,
  Waves
};

export function ServiceCard({ service, index = 0 }) {
  const Icon = iconMap[service.icon] ?? Dumbbell;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.07 }}
      className="group overflow-hidden rounded-xl luxury-border surface-panel"
    >
      <div className="relative h-56 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 transition duration-300 group-hover:-translate-y-1">
        <Icon className="h-6 w-6 text-[var(--accent)]" />
        <h3 className="text-2xl font-semibold uppercase">{service.title}</h3>
        <p className="mt-3 text-sm text-white/75">{service.description}</p>
      </div>
    </motion.article>
  );
}
