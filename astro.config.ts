import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://prisonercorrespondenceproject.com",
  env: {
    schema: {
      PENPALS_PAGE_PASSWORD: envField.string({
        context: "server",
        access: "secret",
      }),
      PENPALS_PAGE_IFRAME_URL: envField.string({
        context: "server",
        access: "secret",
      }),
    },
  },
  trailingSlash: "never",
  redirects: {
    "product/the-word-is-out-20": "/newsletters",
    "product/the-word-is-out-23": "/newsletters",
    "product/the-word-is-out-26-music": "/newsletters",

    // leftover weird urls from wordpress
    "about-3": "/about",
    "about-2": "/donate",
    "donate-2": "/donate",
    "contact-us-2": "/contact-us",

    "expectations-and-guidelines": "/expectations-and-guidelines/1",
  },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
