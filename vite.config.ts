import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, ".", "");
  return {
    base: environment.VITE_BASE_PATH || "/syllabi-ctf/",
    plugins: [react()],
    build: { sourcemap: false },
    test: {
      environment: "jsdom",
      setupFiles: "./tests/setup.ts",
      css: true,
    },
  };
});
