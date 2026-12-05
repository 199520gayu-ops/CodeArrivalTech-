import type { Config } from "tailwindcss";
const c = (v: string) => `hsl(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Plus Jakarta Sans", "Noto Sans Tamil", "Noto Sans Devanagari", "system-ui", "sans-serif"] },
      colors: {
        background: c("background"), foreground: c("foreground"), card: c("card"),
        muted: c("muted"), "muted-foreground": c("muted-foreground"), border: c("border"),
        brand: { DEFAULT: c("brand"), foreground: c("brand-foreground"), soft: c("brand-soft") },
      },
      borderRadius: { xl: "1.25rem", "2xl": "1.75rem" },
      keyframes: { marquee: { to: { transform: "translateX(-50%)" } } },
      animation: { marquee: "marquee 40s linear infinite" },
    },
  },
} satisfies Config;
