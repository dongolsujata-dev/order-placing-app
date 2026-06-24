import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Maps 'assets' directly to your src/assets folder
      assets: path.resolve(__dirname, "./src/assets"),
    },
  },
});
