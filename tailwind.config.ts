import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" }
    },
    extend: {
      colors: {
        // Quant Decision · Linear × Stripe palette
        bg: {
          DEFAULT: "#0a0a0f",
          subtle: "#0e0b1f",
          elevated: "#13111c"
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.08)",
          strong: "rgba(255,255,255,0.14)"
        },
        fg: {
          DEFAULT: "#f8fafc",
          muted: "#94a3b8",
          subtle: "#64748b"
        },
        brand: {
          blue: "#3b82f6",   // electric
          violet: "#8b5cf6", // neon
          indigo: "#6366f1"
        },
        success: "#22c55e",
        warning: "#f59e0b",
        danger: "#ef4444"
      },
      backgroundImage: {
        "grad-brand": "linear-gradient(90deg,#3b82f6 0%,#8b5cf6 100%)",
        "grad-brand-soft": "linear-gradient(135deg,rgba(59,130,246,0.10),rgba(139,92,246,0.10))",
        "grid-faint": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)",
        "noise": "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\"/></filter><rect width=\"100%\" height=\"100%\" filter=\"url(%23n)\" opacity=\"0.4\"/></svg>')"
      },
      fontFamily: {
        sans: ["var(--font-geist)", "var(--font-cn)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "Menlo", "Consolas", "monospace"],
        display: ["var(--font-display)", "var(--font-geist)", "ui-sans-serif"]
      },
      fontSize: {
        "display-lg": ["clamp(3rem,7vw,5.5rem)", { lineHeight: "1.05", letterSpacing: "-0.04em", fontWeight: "700" }],
        "display": ["clamp(2.25rem,4.5vw,3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "700" }],
        "title": ["clamp(1.5rem,2.5vw,2rem)", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" }]
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(139,92,246,0.4)",
        "glow-blue": "0 0 60px -15px rgba(59,130,246,0.4)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(255,255,255,0.04)"
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out",
        "slide-up": "slide-up 0.6s cubic-bezier(.22,.36,.13,.97)",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "shimmer": "shimmer 2.4s linear infinite",
        "float": "float 6s ease-in-out infinite"
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "slide-up": { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "shimmer": { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        "float": { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
