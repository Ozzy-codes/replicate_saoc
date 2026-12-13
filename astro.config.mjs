// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

import solidJs from "@astrojs/solid-js";

// https://astro.build/config
export default defineConfig({
  // OwnerRez widgets return 403 on localhost/IP addresses, so in dev open
  // http://saoc.test:4321 (requires "127.0.0.1 saoc.test" in /etc/hosts).
  server: {
    allowedHosts: ['saoc.test'],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [solidJs()],
});