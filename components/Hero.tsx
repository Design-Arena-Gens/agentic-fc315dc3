'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { achievements } from "@/lib/data";

const heroVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-32 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl dark:bg-brand-500/30" />
        <div className="absolute bottom-0 left-10 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl dark:bg-emerald-400/20" />
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-36">
        <motion.div
          initial="hidden"
          animate="show"
          variants={heroVariants}
          className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
        >
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-slate-900/15 bg-slate-900/5 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-brand-400 dark:border-white/20 dark:bg-white/5 dark:text-brand-200">
              Farman Khan
            </div>
            <h1 className="font-display text-5xl leading-tight text-slate-900 dark:text-white sm:text-6xl">
              Product leader sculpting evidence-backed experiences that feel inevitable.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              I architect digital products that braid human insight with measurable outcomes. From zero-to-one bets to operational excellence, I help teams ship the work that unlocks the next horizon.
            </p>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <Link
                href="#case-studies"
                className="rounded-full bg-slate-900 px-6 py-3 text-white shadow-glow transition hover:bg-brand-400 hover:text-white dark:bg-white dark:text-slate-900"
              >
                View case studies
              </Link>
              <Link
                href="#contact"
                className="rounded-full border border-slate-900/20 px-6 py-3 text-slate-900 transition hover:border-brand-300/60 hover:text-brand-500 dark:border-white/20 dark:text-white dark:hover:text-brand-200"
              >
                Start a conversation
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.label}
                className="gradient-border rounded-3xl bg-white/70 p-6 backdrop-blur dark:bg-slate-900/60"
              >
                <p className="text-sm uppercase tracking-[0.3em] text-brand-400 dark:text-brand-200">
                  {achievement.label}
                </p>
                <p className="mt-3 font-display text-4xl text-slate-900 dark:text-white">
                  {achievement.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
