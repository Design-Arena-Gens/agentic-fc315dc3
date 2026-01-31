import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f3f8ff",
          100: "#e1edff",
          200: "#bfd9ff",
          300: "#92bbff",
          400: "#6192ff",
          500: "#3b6bf5",
          600: "#284fe0",
          700: "#1f3fba",
          800: "#1d368f",
          900: "#1c3073",
          950: "#101b45"
        }
      },
      boxShadow: {
        glow: "0 20px 45px -20px rgba(59, 107, 245, 0.65)"
      }
    }
  },
  plugins: []
};

export default config;
