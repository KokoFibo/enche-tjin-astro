import { defineConfig } from "astro/config";

// Ganti `site` dengan domain produksi agar canonical & sitemap benar.
export default defineConfig({
  site: "https://www.example.com",
  trailingSlash: "ignore",
});
