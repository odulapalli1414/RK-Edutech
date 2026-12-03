// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Set this to the live domain before deploying (used for SEO / sitemap).
  site: "https://rkedutech.co.in",
  vite: { plugins: [tailwindcss()] },
});
