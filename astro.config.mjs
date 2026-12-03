// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// The GitHub Actions workflow passes the live address and folder through SITE_URL and BASE_PATH,
// so the same code works on https://<user>.github.io/RK-Edutech/ and on https://rkedutech.co.in/.
export default defineConfig({
  site: process.env.SITE_URL || "https://rkedutech.co.in",
  base: process.env.BASE_PATH || "/",
  vite: { plugins: [tailwindcss()] },
});
