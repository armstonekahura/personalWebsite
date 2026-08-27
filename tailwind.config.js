/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./*.html",
    "./**/*.{html,js}",
  ],

  theme: {
    extend: {

      colors: {
        "color-primary": "#1e293b",
        "color-primary-light": "#334155",
        "color-secondary": "#2563eb",
        "color-background": "#0f172a",
        "color-text-mary": "#67e8f9",
        "color-text-dark": "#94A3B8",
        "color-text-light": "#ffffff",
      },

      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        "float": "float 4s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },

      keyframes: {

        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        fadeIn: {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },

        float: {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },

        pulseGlow: {
          "0%, 100%": {
            opacity: "0.25",
            transform: "scale(0.95)",
          },
          "50%": {
            opacity: "0.45",
            transform: "scale(1.05)",
          },
        },
      },
    },

    container: {
      center: true,

      padding: {
        DEFAULT: "20px",
        md: "50px",
      },
    },
  },

  plugins: [],
};