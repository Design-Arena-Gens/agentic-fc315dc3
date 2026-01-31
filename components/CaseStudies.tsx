'use client';

import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function CaseStudies() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24" id="case-studies">
      <SectionHeading
        eyebrow="Proof"
        title="Selected case studies"
        subtitle="Partnerships with exec teams, founders, and operators—taking complex systems and turning them into orchestrated, human experiences."
        align="center"
      />

      <div className="mt-16 grid gap-10 md:grid-cols-2">
        {caseStudies.map((study, index) => (
          <motion.article
            key={study.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
            className="gradient-border flex h-full flex-col rounded-3xl bg-white/80 p-8 backdrop-blur dark:bg-slate-900/60"
          >
            <h3 className="font-display text-3xl text-slate-900 dark:text-white">{study.title}</h3>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.25em] text-brand-400 dark:text-brand-200">
              {study.outcome}
            </p>
            <p className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {study.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
