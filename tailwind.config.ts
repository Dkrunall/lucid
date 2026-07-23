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
        sans: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        display: ["Cabinet Grotesk", "Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        gold: {
          50: "#FFFDF0",
          100: "#FFF9C4",
          400: "#FACC15",
          500: "#EAB308",
          600: "#CA8A04",
        },
        dark: {
          900: "#090A0F",
          800: "#12141D",
          700: "#1A1D2B",
          600: "#262A3D",
        },
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
