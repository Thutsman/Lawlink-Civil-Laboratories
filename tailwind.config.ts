import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette
        brown: {
          50:  "#fdf6f0",
          100: "#f7e3cf",
          200: "#edbf98",
          300: "#df9562",
          400: "#d4701e",
          500: "#c45b1a",
          600: "#a34915",
          700: "#7d3610",
          800: "#57250b",
          900: "#3d1a00",
          950: "#1e0d00",
        },
        charcoal: {
          50:  "#f2f2f2",
          100: "#d9d9d9",
          200: "#b3b3b3",
          300: "#808080",
          400: "#595959",
          500: "#333333",
          600: "#262626",
          700: "#1a1a1a",
          800: "#0d0d0d",
          900: "#0a0a0a",
        },
        accent: {
          blue:   "#1E3A5F",
          yellow: "#F5A623",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-montserrat)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #3d1a00 0%, #1a1a1a 50%, #0a0a0a 100%)",
        "gradient-card":
          "linear-gradient(145deg, rgba(61,26,0,0.6) 0%, rgba(26,26,26,0.8) 100%)",
        "texture-engineering":
          "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-in":     "fadeIn 0.6s ease-out forwards",
        "slide-up":    "slideUp 0.7s ease-out forwards",
        "pulse-slow":  "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        brand:  "0 4px 24px rgba(196, 91, 26, 0.25)",
        "brand-lg": "0 8px 40px rgba(196, 91, 26, 0.35)",
        dark:   "0 4px 24px rgba(0, 0, 0, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
