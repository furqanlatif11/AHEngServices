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
        primaryBlue: "#0056D2", // Equivalent to Tailwind's blue-600
        secondaryBlue: "#F0F8FF",
        primaryDark: "#2B2D42	",  // Equivalent to Tailwind's red-600
        hoverRed: "#b91c1c",    // Equivalent to Tailwind's red-700
      },
    },
  },
  plugins: [],
} satisfies Config;
