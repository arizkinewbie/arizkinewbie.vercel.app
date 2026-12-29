// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Override per environment: SITE_URL=https://arizkinewbie.nbies.id npm run build
  site: process.env.SITE_URL || "https://arizkinewbie.com",
  integrations: [
    sitemap({
            i18n: {
        defaultLocale: "id",
        locales: { id: "id", en: "en" },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Izinkan akses dev preview via hostname publik (agent.nbies.id:4321), bukan cuma IP/localhost.
      allowedHosts: ["agent.nbies.id"],
    },
  },
  i18n: {
    defaultLocale: "id",
    locales: ["id", "en"],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: "auto" },
});
