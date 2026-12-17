import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { fileURLToPath } from "node:url"

const stylesDir = fileURLToPath(new URL("./src/styles", import.meta.url))

export default defineConfig({
  site: "https://example.ru",
  integrations: [sitemap()],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [stylesDir],
          additionalData: `
            @use "variables" as *;
            @use "sizes" as *;
            @use "mixins" as *;
          `,
        },
      },
    },
  },
})