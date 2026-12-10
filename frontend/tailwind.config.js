module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        "bv-navy": "#0A1F44",
        "bv-blue": "#004BAD",
        "bv-charcoal": "#4A5562",
        "bv-line": "#DFE4EA",
        "bv-btint": "#E6EEF9",
        "bv-warm": "#FAF8F5",
        "bv-ink": "#1B2433",
        "bv-orange": "#FF6100",
        "bv-otext": "#C74B00",
        "bv-otint": "#FFF1E8",
        "bv-dbody": "#D6DFEE",
        "bv-dline": "rgba(201, 214, 242, 0.25)",
        "bv-dlink": "#A9C8FF",
        "bv-dorange": "#FF985A",
        "bv-card": "rgba(255, 255, 255, 0.12)",
        "border": "hsl(var(--border))",
        "background": "hsl(var(--background))",
        "foreground": "hsl(var(--foreground))",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};