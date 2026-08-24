/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0B0E1A",
        surface: "#121935",
        surface2: "#1A2344",
        edge: "#2A3563",
        teal: "#5EEAD4",
        violet: "#C084FC",
        amber: "#FBBF7A",
        ink: "#E7E9F5",
        muted: "#8892B0",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(94,234,212,0.35)",
        glowViolet: "0 0 40px -8px rgba(192,132,252,0.35)",
      },
    },
  },
  plugins: [],
}

