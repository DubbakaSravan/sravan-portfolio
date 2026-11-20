/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#07080a", 900: "#0b0d10", 850: "#101318", 800: "#14181e", 700: "#1c2129", 600: "#272d37" },
        line: "rgba(255,255,255,0.08)",
        fog: { 100: "#f3f4f6", 300: "#c9ccd3", 400: "#9aa0ab", 500: "#717784" },
        accent: { DEFAULT: "#6f9cff", soft: "#a8c2ff", deep: "#3567e0" },
        mint: "#5eead4",
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Inter Tight"', '"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(0,0,0,0.7)",
        glow: "0 0 0 1px rgba(139,156,255,0.25), 0 20px 60px -20px rgba(91,108,240,0.35)",
      },
      keyframes: {
        blink: { "0%,49%": { opacity: 1 }, "50%,100%": { opacity: 0 } },
        drift: { "0%": { transform: "translate3d(0,0,0)" }, "100%": { transform: "translate3d(0,-50%,0)" } },
      },
      animation: { blink: "blink 1.1s steps(1) infinite", drift: "drift 60s linear infinite" },
    },
  },
  plugins: [],
};
