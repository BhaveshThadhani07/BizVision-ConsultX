module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        "bv-navy": "#0A1F44",
        "bv-ink": "#0A1F44",
        "bv-ink2": "#4A5260",
        "bv-ink3": "#6B7280",
        "bv-paper": "#F8F6F2",
        "bv-raised": "#F1EDE6",
        "bv-blue": "#004BAD",
        "bv-orange": "#FF6100",
        "bv-otext": "#C74B00",
        "bv-onnavy": "#EEF1F6",
        "bv-onnavy2": "#AEB8C8",
        "border": "hsl(var(--border))",
        "background": "hsl(var(--background))",
        "foreground": "hsl(var(--foreground))",
      },
      borderColor: {
        "bv-line": "rgba(10, 31, 68, 0.10)",
        "bv-line-strong": "rgba(10, 31, 68, 0.16)",
        "bv-navyline": "rgba(255, 255, 255, 0.10)",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};