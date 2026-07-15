import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          bg: "#0a0a0b",
          panel: "#141416",
          border: "#26262a",
          red: "#ff4d4d",
          redDim: "#e23e3e",
          blue: "#2f6bff",
          pink: "#ff2f92",
          amber: "#f5b400",
        },
      },
      fontFamily: {
        display: ["Rajdhani", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["Share Tech Mono", "monospace"],
      },
      backgroundImage: {
        "circuit": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
} satisfies Config;
