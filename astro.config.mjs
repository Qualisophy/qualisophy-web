import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  output: "server",
  adapter: vercel({
    webAnalytics: { enabled: true },
    speedInsights: { enabled: true },
  }),
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
  vite: {
    build: {
      // Mismos navegadores que antes de Astro 7. Por defecto se exige Safari 16.4 y en los
      // móviles más antiguos no funcionarían los breakpoints (@media (width>=640px)).
      cssTarget: ["edge88", "firefox78", "chrome87", "safari14"],
    },
    ssr: {
      noExternal: ["@vercel/analytics", "@vercel/speed-insights"],
    },
  },
  // Añadimos la redirección 301 para salvar la campaña de Cypress
  redirects: {
    "/learning/qa/cypress-bootcamp": "/cursos/qa/bootcamp-cypress",
  },
});
