import { defineConfig } from "vite";

export default defineConfig({
  base: "/portfolio-joelson/",

  root: ".",

  server: {
    port: 5173,
    host: true,
    open: false,
  },

  build: {
    outDir: "dist",
  },
});