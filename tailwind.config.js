/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F4EF",
        "paper-2": "#ECEAE3",
        ink: "#141414",
        "ink-2": "#3A3936",
        muted: "#6F6D66",
        rule: "#D9D6CD",
        accent: "#D9461E",
        honey: "#C9822B",
        spruce: "#1F5F5B",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "1240px",
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
    },
  },
  plugins: [],
};
