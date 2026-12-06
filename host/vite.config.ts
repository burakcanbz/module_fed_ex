
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host",

      remotes: {
        remote: {
          type: "module",
          name: "remote",
          entry: "http://localhost:5174/remoteEntry.js",
          entryGlobalName: "remote",
          shareScope: "default",
        },
      },

      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
      },

      dev: {
        remoteHmr: true,
      },
    }),
  ],

  server: {
    port: 5173,
  },
});
