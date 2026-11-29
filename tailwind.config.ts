import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      colors: {
        "canvas-cream": "#faf9f7",
        "surface-ivory": "#fbfaf7",
        "pure-white": "#ffffff",
        "lavender-mist": "#f4f0ff",
        "powder-blue": "#d6e4f1",
        "ink-charcoal": "#121722",
        "deep-ink": "#1d1d1d",
        "mid-graphite": "#2d2d2d",
        "slate-gray": "#777c86",
        "steel-gray": "#a5a5a5",
        hairline: "#efefef",
        "faint-gray": "#cccccc",
        "electric-cobalt": "#0068f9",
        "deep-cobalt": "#024bb1",
        cerulean: "#0074dd",
        "vivid-violet": "#6736eb",
        forest: "#046645",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        pill: "48px",
        card: "16px",
        tag: "8px",
      },
      boxShadow: {
        subtle:
          "rgba(0, 0, 0, 0.07) 0px 1px 1px 0px, rgba(0, 0, 0, 0.04) 0px -1px 1px 0px inset, rgba(0, 0, 0, 0.14) 0px 0px 0px 0.5px inset",
        screenshot: "rgba(0, 0, 0, 0.04) 0px 20px 20px -8px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
