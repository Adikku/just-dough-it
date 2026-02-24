import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      colors: {
        primary: "#F5F4F1",
        surface: "#FFFFFF",
        muted: "#EDECEA",
        elevated: "#FAFAF8",
        "accent-green": "#3D8A5A",
        "accent-green-light": "#C8F0D8",
        "accent-green-dark": "#4D9B6A",
        "accent-warm": "#D89575",
        "text-primary": "#1A1918",
        "text-secondary": "#6D6C6A",
        "text-tertiary": "#9C9B99",
        "border-subtle": "#E5E4E1",
        "border-strong": "#D1D0CD",
        "blue-light": "#E8F0FE",
        "blue-border": "#B8D4F0",
        "green-light": "#E8F5E9",
        "green-border": "#A5D6A7",
        "status-warning": "#D4A64A",
      },
      spacing: {
        touch: "44px",
      },
      minHeight: {
        touch: "44px",
      },
      minWidth: {
        touch: "44px",
      },
    },
  },
  plugins: [],
};

export default config;
