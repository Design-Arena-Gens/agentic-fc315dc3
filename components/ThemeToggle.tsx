'use client';

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark" || !theme;

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex h-10 w-20 items-center rounded-full border border-slate-900/20 bg-slate-900/10 px-1 text-xs font-bold uppercase tracking-[0.3em] text-slate-900 transition hover:border-brand-300/60 dark:border-white/15 dark:bg-white/10 dark:text-white"
      aria-label="Toggle theme"
    >
      <motion.span
        layout
        className={`absolute inset-y-1 w-8 rounded-full ${isDark ? "left-1 bg-white" : "right-1 bg-slate-900"}`}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      />
      <span className="ml-3 text-slate-700 dark:text-slate-200">☀︎</span>
      <span className="ml-auto mr-3 text-slate-400 dark:text-slate-200">☾</span>
    </button>
  );
}
