import type { Metadata } from "next";
import { Inter, Playfair_Display as PlayfairDisplay } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

const playfair = PlayfairDisplay({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Farman Khan | Product Innovator",
  description:
    "Portfolio for Farman Khan showcasing product strategy, human-centered design, and impactful digital experiences."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="bg-slate-950 text-slate-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
