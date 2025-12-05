import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      // devOptions: {
      //   enabled: true,
      // },
      manifest: {
        name: 'Cam.co',
        short_name: 'Camera co.',
        description: 'A progressive web app to click pictures.',
        theme_color: '#4A90E2',
        icons: [
                {
                  src: "logo.png",
                  sizes: "192x192",
                  type: "image/png"
                }
          ]
      }
    }),
  ],
});
