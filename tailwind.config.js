/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Values live in globals.css (:root). "paper" is the ground, "ink" the figure.
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        "paper-2": "rgb(var(--c-paper-2) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        "ink-2": "rgb(var(--c-ink-2) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        rule: "rgb(var(--c-rule) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
        honey: "rgb(var(--c-honey) / <alpha-value>)",
        spruce: "rgb(var(--c-spruce) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Satoshi", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "1240px",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
