import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "fluor-primary": "#DF00FF",
        "fluor-light": "#f380ff",
        "fluor-bright": "#fbabff",
        "fluor-vibrant": "#bd00ff",
        "fluor-deep": "#7000FF",
        "fluor-dark": "#3a0050",
        "fluor-neon-green": "#00fe66",
        "fluor-cyan": "#00f0ff",
        "fluor-bg": "#08070d",
        "fluor-surface": "#110d18",
        "fluor-card": "#191224",
        "fluor-border": "rgba(223, 0, 255, 0.2)",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-geist)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        "fluor-glow": "0 0 40px -5px rgba(223, 0, 255, 0.5)",
        "fluor-glow-lg": "0 0 60px 10px rgba(223, 0, 255, 0.4)",
        "fluor-neon": "0 0 25px rgba(223, 0, 255, 0.8)",
        "green-glow": "0 0 35px rgba(0, 254, 102, 0.5)",
      },
      animation: {
        "pulse-electric": "pulse-electric 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-x": "bounce-x 1.2s infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s infinite linear",
      },
      keyframes: {
        "pulse-electric": {
          "0%, 100%": { opacity: "1", filter: "brightness(1.1) blur(45px)" },
          "50%": { opacity: "0.6", filter: "brightness(1.6) blur(65px)" },
        },
        "bounce-x": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(6px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
