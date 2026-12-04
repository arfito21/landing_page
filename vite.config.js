import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

/* global process */

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const baseUrl = env.VITE_API_BASE_URL || "http://11.1.1.5:7006/api/v1";
  let proxyTarget;
  try {
    proxyTarget = new URL(baseUrl).origin;
  } catch {
    proxyTarget = baseUrl;
  }
  const apiProxy = {
    "/api": {
      target: proxyTarget,
      changeOrigin: true,
      secure: true,
    },
  };

  return {
    plugins: [react()],
    server: {
      allowedHosts: [
        "localoka.co.id",
        "www.localoka.co.id",
        "localoka.id",
        "www.localoka.id",
      ],
      proxy: apiProxy,
    },
    preview: {
      allowedHosts: [
        "localoka.co.id",
        "www.localoka.co.id",
        "localoka.id",
        "www.localoka.id",
      ],
      proxy: apiProxy,
    },
  };
});
