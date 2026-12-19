import { defineConfig } from "vite";

// Relative base so the build works on https://<user>.github.io/ and on project subpaths.
export default defineConfig({
  base: "./",
});
