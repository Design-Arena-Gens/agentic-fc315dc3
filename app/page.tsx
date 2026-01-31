import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FocusAreas } from "@/components/FocusAreas";
import { Experience } from "@/components/Experience";
import { CaseStudies } from "@/components/CaseStudies";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <FocusAreas />
        <Experience />
        <CaseStudies />
        <Testimonials />
        <Contact />
      </main>
      <footer className="border-t border-slate-200/60 bg-slate-100 py-10 text-center text-xs uppercase tracking-[0.4em] text-slate-500 dark:border-white/10 dark:bg-slate-950">
        Crafted for Farman Khan · © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
