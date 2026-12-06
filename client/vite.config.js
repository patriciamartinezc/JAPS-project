// client/vite.config.js
// In development the React app runs on http://localhost:5173 and Express on
// http://localhost:3000. The proxy forwards every /api request to Express, so
// the browser only ever talks to ONE origin (no CORS, relative URLs like in Practice 1).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:3000" } },
});
