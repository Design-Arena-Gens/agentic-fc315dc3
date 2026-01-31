'use client';

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-slate-100 via-white to-slate-50 py-24 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" id="testimonials">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Trust"
          title="Teammates on building with Farman"
          subtitle="Leaders who have partnered with me share how we navigated ambiguity and landed impact together."
          align="center"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.blockquote
              key={testimonial.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
              className="gradient-border h-full rounded-3xl bg-white/80 p-8 backdrop-blur dark:bg-slate-900/60"
            >
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-200">
                {testimonial.quote}
              </p>
              <footer className="mt-6 text-sm uppercase tracking-[0.32em] text-brand-400 dark:text-brand-200">
                {testimonial.name} · {testimonial.title}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
