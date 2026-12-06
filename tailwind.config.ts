import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#d94537",
          orange: "#c64b33",
          green: "#3db54a",
          "green-dark": "#2f9a3a",
          navy: "#1a2e4a",
          ink: "#111827",
          mute: "#6b7280",
          highlight: "#fff59d",
          promise: "#eef6ff",
          "promise-border": "#c5ddf5",
          invite: "#eefaf3",
          "invite-border": "#b7e4c7",
        },
        ac: {
          red: "#e53935",
          "red-dark": "#c62828",
          ink: "#050505",
          card: "#111111",
          line: "rgba(255,255,255,0.1)",
        },
        ws: {
          gold: "#b8955a",
          "gold-light": "#d4b47a",
          "gold-dark": "#9a7a45",
          ink: "#1d1b16",
          mute: "#5c574c",
          cream: "#fbf8f1",
          sand: "#f4eedf",
          card: "#ffffff",
          dark: "#000000",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        interDisplay: [
          "var(--font-inter-display)",
          "Inter Display",
          "Inter",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        cta: "0 8px 24px rgba(61, 181, 74, 0.35)",
        media: "0 20px 50px rgba(17, 24, 39, 0.14)",
        card: "0 12px 40px rgba(17, 24, 39, 0.08)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(0.85)" },
        },
        riseIn: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-dot": "pulseDot 1.6s ease-in-out infinite",
        "rise-in": "riseIn 0.55s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
