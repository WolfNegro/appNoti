import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg:    "#0A0F1C",
        brand: "#007BFF",
        text:  "#DDE3F0",
        card:  "#0F172A",
        line:  "#1E293B"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.25)"
      },
      borderRadius: {
        xl2: "1rem"
      }
    },
    fontFamily: {
      sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"]
    }
  },
  plugins: []
};
export default config;
