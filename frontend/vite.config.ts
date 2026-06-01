import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  build: {
    outDir: "../nginx/html",
    emptyOutDir: true,
  },
});
