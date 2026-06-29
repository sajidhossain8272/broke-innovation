import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        surface: "hsl(var(--surface))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },
      borderRadius: {
        xl: "var(--radius)",
        "2xl": "1.5rem",
        button: "0.75rem",
        card: "1rem",
      },
      boxShadow: {
        "soft-glow": "0 0 0 1px rgba(249, 115, 22, 0.08), 0 24px 80px rgba(0, 0, 0, 0.32)",
        lift: "0 18px 48px rgba(0, 0, 0, 0.28)",
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1", letterSpacing: "0", fontWeight: "700" }],
        "display-lg": ["3.75rem", { lineHeight: "1.05", letterSpacing: "0", fontWeight: "700" }],
        heading: ["2.5rem", { lineHeight: "1.1", letterSpacing: "0", fontWeight: "650" }],
        subheading: ["1.5rem", { lineHeight: "1.35", letterSpacing: "0", fontWeight: "600" }],
        body: ["1rem", { lineHeight: "1.75", letterSpacing: "0", fontWeight: "400" }],
        small: ["0.875rem", { lineHeight: "1.6", letterSpacing: "0", fontWeight: "400" }],
        caption: ["0.75rem", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "500" }],
      },
      transitionDuration: {
        150: "150ms",
        200: "200ms",
        250: "250ms",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
