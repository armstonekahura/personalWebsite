/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./*.js", "./**/*.html", "./**/*.js"],
  theme: {
    extend: {
      colors: {
        "color-primary": '#1e293b',
        "color-primary-light": '#334155',
        "color-secondary": '#2563eb',
        "color-background": '#0f172a',
        "color-text-mary": '#67e8f9',
        "color-text-dark": "#94A3B8",
        "color-text-light": "#ffffff",
      }
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '20px',
        md: "50px"
      }
    }
  },
  plugins: [],
}