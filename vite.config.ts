import { defineConfig } from "vite";

// Відносний base ('./') робить збірку сумісною і з project-page GitHub Pages
// (username.github.io/logisto/), і з кастомним доменом (logisto.in.ua).
export default defineConfig({
  base: "./",
  build: {
    target: "es2020",
    outDir: "dist",
    assetsInlineLimit: 0,
  },
});
