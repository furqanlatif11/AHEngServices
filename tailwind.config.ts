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
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        "ink-line": "var(--ink-line)",
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        line: "var(--line)",
        text: "var(--text)",
        muted: "var(--muted)",
        brand: "var(--brand)",
        "brand-soft": "var(--brand-soft)",
        success: "var(--success)",
        "success-soft": "var(--success-soft)",
        warning: "var(--warning)",
        "warning-soft": "var(--warning-soft)",
        primaryBlue: "#0056D2", // Equivalent to Tailwind's blue-600
        secondaryBlue: "#F0F8FF",
        primaryDark: "#0f182b	",  // Equivalent to Tailwind's red-600
        hoverRed: "#b91c1c",    // Equivalent to Tailwind's red-700
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
