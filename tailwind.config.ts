import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050506",
          900: "#08090b",
          850: "#0c1010",
          800: "#111715"
        },
        neon: {
          cyan: "#30f4ff",
          magenta: "#ff4fd8",
          lime: "#b7ff4a",
          amber: "#ffbd5a"
        }
      },
      boxShadow: {
        "neon-cyan": "0 0 32px rgba(48, 244, 255, 0.22)",
        "neon-magenta": "0 0 34px rgba(255, 79, 216, 0.2)"
      },
      backgroundImage: {
        "lab-grid":
          "linear-gradient(rgba(48,244,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,79,216,0.09) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
