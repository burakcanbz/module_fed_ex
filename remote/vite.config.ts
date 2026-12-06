
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote",
      filename: "remoteEntry.js",

      exposes: {
        "./Mfe1": "./src/index.ts",
      },

      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
      },

      // Cross-federation HMR: remote tarafında da açık olmalı
      dev: {
        remoteHmr: true,
      },
    }),
  ],

  server: {
    port: 5174,
  },

  preview: {
    port: 4174,
  },
});
