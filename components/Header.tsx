'use client';

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#focus", label: "Focus" },
  { href: "#experience", label: "Experience" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="font-display text-xl text-slate-900 dark:text-white">
          FK
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold uppercase tracking-[0.3em] text-slate-600 dark:text-slate-200 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-brand-500 dark:hover:text-brand-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link
            href="#contact"
            className="hidden rounded-full border border-slate-900/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-slate-900 transition hover:border-brand-300/70 hover:text-brand-500 dark:border-white/20 dark:text-white dark:hover:text-brand-200 sm:inline-flex"
          >
            Connect
          </Link>
        </div>
      </div>
    </header>
  );
}
