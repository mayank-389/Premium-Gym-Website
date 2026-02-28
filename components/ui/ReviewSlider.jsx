"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ReviewSlider({ reviews }) {
  const [index, setIndex] = useState(0);
  const list = useMemo(() => reviews ?? [], [reviews]);

  useEffect(() => {
    if (!list.length) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % list.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [list]);

  if (!list.length) return null;

  const item = list[index];

  return (
    <div className="mx-auto max-w-3xl">
      <AnimatePresence mode="wait">
        <motion.article
          key={`${item.name}-${index}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.65 }}
          className="luxury-border surface-panel rounded-xl p-8 text-center"
        >
          <p className="mb-4 text-lg text-[var(--accent)]">{"★".repeat(item.rating)}</p>
          <p className="text-lg text-white/90">"{item.text}"</p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-white/75">
            {item.name}
          </p>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
