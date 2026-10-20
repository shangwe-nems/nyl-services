import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";

// The site is a client-routed SPA: every unknown path must fall back to
// index.html in dev, and to the Apache rewrite rules (public/.htaccess) in
// production.
export default defineConfig({
  plugins: [react()],
  appType: "spa",
});
