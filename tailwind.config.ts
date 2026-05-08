import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light mode palette
        cream: {
          50: "#FDFCF8",
          100: "#F9F7F0",
          200: "#F3EFE4",
          300: "#EAE4D4",
          400: "#DDD5C0",
          500: "#CEC3A8",
        },
        // Brand colors
        atlantic: {
          red: "#C41E3A",
          "red-dark": "#A01830",
          "red-light": "#E8314F",
          gold: "#B8860B",
          "gold-light": "#D4A017",
          charcoal: "#1C1C1E",
          ink: "#0F0F12",
          slate: "#2C2C30",
        },
        // Dark mode palette
        night: {
          50: "#F0EDE6",
          100: "#D8D4CC",
          200: "#A8A49C",
          300: "#787470",
          400: "#484450",
          500: "#282830",
          600: "#1E1E26",
          700: "#18181C",
          800: "#121216",
          900: "#0D0E14",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "Courier New", "monospace"],
      },
      fontSize: {
        "headline-xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" }],
        "headline-lg": ["3.5rem", { lineHeight: "1.08", letterSpacing: "-0.025em", fontWeight: "700" }],
        "headline-md": ["2.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "headline-sm": ["1.875rem", { lineHeight: "1.15", letterSpacing: "-0.015em", fontWeight: "600" }],
        "article-xl": ["1.375rem", { lineHeight: "1.7", letterSpacing: "-0.005em" }],
        "article-lg": ["1.125rem", { lineHeight: "1.75", letterSpacing: "-0.003em" }],
        "article-base": ["1.0625rem", { lineHeight: "1.75" }],
        "label-sm": ["0.6875rem", { lineHeight: "1", letterSpacing: "0.08em", fontWeight: "600" }],
        "label-md": ["0.75rem", { lineHeight: "1", letterSpacing: "0.07em", fontWeight: "600" }],
      },
      spacing: {
        "content-sm": "680px",
        "content-md": "780px",
        "content-lg": "900px",
      },
      maxWidth: {
        "content-sm": "680px",
        "content-md": "780px",
        "content-lg": "900px",
        "content-xl": "1200px",
        "layout": "1440px",
      },
      boxShadow: {
        "card": "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
        "editorial": "0 0 0 1px rgba(0,0,0,0.05), 0 4px 24px rgba(0,0,0,0.08)",
        "dark-card": "0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)",
        "dark-card-hover": "0 4px 16px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "fade-up": "fadeUp 0.5s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "shimmer": "shimmer 2s infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      typography: {
        editorial: {
          css: {
            "--tw-prose-body": "var(--color-ink)",
            "--tw-prose-headings": "var(--color-ink)",
            fontSize: "1.0625rem",
            lineHeight: "1.75",
          },
        },
      },
      transitionTimingFunction: {
        "editorial": "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
