'use client';

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section className="bg-gradient-to-br from-slate-100 via-white to-slate-50 py-24 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" id="experience">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Trajectory"
          title="Leading teams across growth stages"
          subtitle="A journey through complex domains—healthcare, fintech, logistics—delivering clarity, direction, and the guardrails teams need to create."
        />

        <div className="mt-16 space-y-8 border-l border-slate-200 pl-6 md:pl-10 dark:border-white/10">
          {experience.map((item, index) => (
            <motion.article
              key={item.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.07, ease: "easeOut" }}
              className="relative pl-10"
            >
              <span className="absolute -left-[33px] top-2 flex h-6 w-6 items-center justify-center rounded-full border border-brand-300/40 bg-brand-500/40 text-xs font-semibold text-white">
                {experience.length - index}
              </span>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-400 dark:text-brand-200">
                {item.period}
              </p>
              <h3 className="mt-2 font-display text-2xl text-slate-900 dark:text-white">
                {item.role} ·{" "}
                <span className="text-slate-600 dark:text-slate-300">{item.company}</span>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
