import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F8FAF7",
        botanical: {
          DEFAULT: "#1F5E3B",
          dark: "#16452B",
          light: "#2B7A4E",
          tint: "#E3ECE5",
        },
        sage: {
          DEFAULT: "#EEF3EC",
          border: "#D6E2D3",
          deep: "#DFE8DC",
        },
        charcoal: {
          DEFAULT: "#1A2421",
          muted: "#4A5953",
          subtle: "#6B7C75",
        },
        status: {
          low: "#16A34A",
          moderate: "#D97706",
          high: "#DC2626",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(31, 94, 59, 0.08)",
        card: "0 4px 20px -4px rgba(26, 36, 33, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
