import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#1B365D",
        biru: "#005A9C",
        langit: "#60C1E5",
        hitam: "#000000",
        putih: "#FFFFFF",
        tint: "#EAF2F8",
        garis: "#C9D6E2",
        redup: "#5A6573",
        p1: "#1B365D",
        p2: "#005A9C",
        p3: "#7FA6CC",
        p4: "#D4E3F0",
        tekanan: "#B9D3EA",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      borderRadius: {
        kartu: "8px",
      },
    },
  },
  plugins: [],
} satisfies Config;
