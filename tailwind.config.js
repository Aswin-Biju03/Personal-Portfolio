/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#020202",
        panel: "#0d1320",
        line: "rgba(255,255,255,0.12)",
        violet: "#c65dff",
        mint: "#3ff2ae",
        cyan: "#38bdf8",
        amber: "#f7c948",
        coral: "#fb7185"
      },
      fontFamily: {
        sans: ["Outfit", "Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        glow: "0 0 38px rgba(56,189,248,0.18)",
        mint: "0 0 34px rgba(63,242,174,0.18)"
      }
    }
  },
  plugins: []
};
