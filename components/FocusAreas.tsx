'use client';

import { motion } from "framer-motion";
import { focusAreas } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function FocusAreas() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24" id="focus">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <SectionHeading
          eyebrow="Focus"
          title="Where I bring the most leverage"
          subtitle="Fractional CPO, embedded product partner, or catalyst for a single strategic initiative—I meet teams where momentum needs a push."
        />

        <div className="grid gap-8">
          {focusAreas.map((area, index) => (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
              className="gradient-border rounded-3xl bg-white/80 p-8 backdrop-blur dark:bg-slate-900/70"
            >
              <h3 className="font-display text-2xl text-slate-900 dark:text-white">{area.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {area.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
