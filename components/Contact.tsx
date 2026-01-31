'use client';

import Link from "next/link";
import { contactLinks } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-28 pt-16" id="contact">
      <div className="gradient-border rounded-3xl bg-white/80 p-10 text-center backdrop-blur dark:bg-slate-900/70">
        <SectionHeading
          eyebrow="Collaborate"
          title="Let’s co-create what’s next"
          subtitle="I'm currently open to fractional leadership engagements, advisory partnerships, and mission-critical sprints."
          align="center"
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-sm font-semibold uppercase tracking-[0.3em] text-brand-400 dark:text-brand-200">
          {contactLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-slate-700 transition hover:border-brand-300/60 hover:text-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:text-white"
            >
              {link.label}:{" "}
              <span className="ml-2 text-slate-900 dark:text-slate-100">{link.value}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
