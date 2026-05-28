import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Alotive palette — dark editorial with electric blue accent
        bg: {
          DEFAULT: "#0a0a0b",      // page background
          elev: "#121214",          // slight elevation (hover, etc.)
          card: "#141417",          // panels and cards
        },
        line: {
          DEFAULT: "#26262b",       // default borders
          bright: "#3a3a42",        // emphasized borders
        },
        ink: {
          DEFAULT: "#f4f4f5",       // primary text
          2: "#a1a1a8",             // secondary text
          3: "#6e6e76",             // muted text
        },
        accent: {
          DEFAULT: "#3b82f6",       // electric blue
          bright: "#60a5fa",        // hover/active blue
          dim: "rgba(59,130,246,0.08)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightish: "-0.005em",
        tighter2: "-0.025em",
        tighter3: "-0.035em",
        wider2: "0.12em",
        wider3: "0.18em",
      },
      fontSize: {
        // Custom display sizes
        "display-xl": ["72px", { lineHeight: "1.02", letterSpacing: "-0.035em", fontWeight: "600" }],
        "display-lg": ["44px", { lineHeight: "1.1", letterSpacing: "-0.025em", fontWeight: "600" }],
      },
      maxWidth: {
        container: "1200px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        marquee: "marquee var(--marquee-duration, 32s) linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
