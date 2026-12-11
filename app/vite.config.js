import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// The built site goes to the repository root, which GitHub Pages serves.
// img/ already lives in the root, so pages reference it as "img/...".
export default defineConfig({
  plugins: [react()],
  base: "./",
  publicDir: false,
  build: { outDir: fileURLToPath(new URL("..", import.meta.url)), emptyOutDir: false, assetsDir: "assets" },
  server: { fs: { allow: [".."] } }
});
