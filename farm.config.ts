import { defineConfig } from "@farm.js/core";

export default defineConfig({
  serverComponents: true,
  experimental: {
    optimizedBoundary: true,
  },
  deploy: {
    target: "vercel",
  },
});
