import type { Config } from "tailwindcss";

/**
 * Configuration Tailwind
 * ----------------------
 * darkMode: "class"  → le mode sombre est piloté par la classe `dark` posée
 * sur <html> (choix Clair / Sombre / Auto géré dans l'app).
 *
 * Palette : fond blanc cassé / gris chaud, accent bleu doux « encre ».
 * Les couleurs vives sont réservées aux badges de disciplines.
 */
const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Accent principal — bleu marine (plus de terracotta/orange).
        ink: {
          50: "#eef2f8",
          100: "#d9e2f0",
          200: "#b6c7e1",
          300: "#8aa5cc",
          400: "#5a7db0",
          500: "#3a5e93",
          600: "#284a7c",
          700: "#1f3a63",
          800: "#1a3054",
          900: "#172842",
          950: "#0d1726",
        },
        // Fonds neutres frais (off-white légèrement froid, cartes blanches).
        paper: {
          light: "#f5f6f8",
          card: "#ffffff",
          dark: "#12151b",
          "dark-card": "#1b1f27",
        },
      },
      fontFamily: {
        sans: [
          "Nunito",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20,21,26,0.04), 0 6px 20px -8px rgba(20,21,26,0.12)",
        "soft-lg":
          "0 2px 6px rgba(20,21,26,0.06), 0 16px 40px -12px rgba(20,21,26,0.20)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
    },
  },
  plugins: [],
};

export default config;
