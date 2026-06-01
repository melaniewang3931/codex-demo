import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./dashboard.html", "./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 20px 50px rgba(15, 23, 42, 0.08)"
      },
      colors: {
        brand: {
          50: "#effbff",
          100: "#dbf4fb",
          500: "#16b4ea",
          700: "#0f7ca1"
        },
        sleep: {
          awake: "#e9839c",
          rem: "#c2b1f2",
          light: "#9a7dea",
          deep: "#5c4b8c"
        }
      },
      backgroundImage: {
        "page-glow":
          "radial-gradient(circle at top left, rgba(22,180,234,0.12), transparent 28%), linear-gradient(180deg, #f8fdff 0%, #f7f8fa 45%, #ffffff 100%)"
      }
    }
  },
  plugins: []
};

export default config;
