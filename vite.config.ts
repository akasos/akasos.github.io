import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works on https://<user>.github.io/ and on project subpaths.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
