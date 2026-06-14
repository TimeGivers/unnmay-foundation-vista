import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Removes the `crossorigin` attribute Vite adds to the built <script> and
// <link rel="stylesheet"> tags. Same-origin assets don't need CORS mode, and
// keeping it causes mobile data-saver proxies / in-app browsers to drop the
// stylesheet (it gets re-fetched cross-origin without CORS headers), leaving
// the page rendered but unstyled.
const stripCrossorigin = () => ({
  name: "strip-crossorigin",
  transformIndexHtml(html: string) {
    return html.replace(/\s+crossorigin(?=[\s>])/g, "");
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    stripCrossorigin(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
