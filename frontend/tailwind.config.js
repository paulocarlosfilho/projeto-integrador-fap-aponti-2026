/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { mu: "#9aa5b8", o1: "#ff6a3d", o2: "#ffb23d", ok: "#34d399", go: "#fbbf24", er: "#f87171", line: "rgba(255,255,255,0.09)" },
      fontFamily: { sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
