// vite.config.js
// Vite build tool config — enables React JSX transform and HMR in dev.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
