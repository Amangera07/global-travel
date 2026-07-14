/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FDFDFD",
        foreground: "#111827",
        primary: {
          DEFAULT: "#0F172A", // Deep Navy
          hover: "#1E293B",
        },
        secondary: {
          DEFAULT: "#D4AF37", // Soft Gold
          hover: "#E5C158",
        },
        accent: {
          DEFAULT: "#10B981", // Emerald
          hover: "#059669",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F3F4F6",
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
