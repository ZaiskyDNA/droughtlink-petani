/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Memuat berkas .geojson sebagai modul JSON biasa. */
function geojson(): Plugin {
  return {
    name: "geojson",
    transform(code, id) {
      if (!id.endsWith(".geojson")) return null;
      return { code: `export default ${code};`, map: null };
    },
  };
}

export default defineConfig({
  plugins: [react(), geojson()],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
