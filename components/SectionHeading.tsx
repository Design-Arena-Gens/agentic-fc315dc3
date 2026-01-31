'use client';

import { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actions,
  align = "left"
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`space-y-4 ${alignment} max-w-3xl`}>
      {eyebrow ? (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        className="inline-flex items-center rounded-full bg-slate-900/5 px-4 py-1 text-sm font-medium uppercase tracking-[0.3em] text-brand-400 dark:bg-white/5 dark:text-brand-200"
      >
        {eyebrow}
      </motion.span>
      ) : null}

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
        className="font-display text-4xl tracking-tight text-slate-900 dark:text-white sm:text-5xl"
      >
        {title}
      </motion.h2>

      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-lg text-slate-600 dark:text-slate-300"
        >
          {subtitle}
        </motion.p>
      ) : null}

      {actions ? <div className="mt-6">{actions}</div> : null}
    </div>
  );
}
