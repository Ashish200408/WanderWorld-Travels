import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Preserve the custom SSR error wrapper.
    server: { entry: "server" },
  },

  nitro: {
    // Build the server output for Vercel instead of Cloudflare.
    preset: "vercel",
  },
});