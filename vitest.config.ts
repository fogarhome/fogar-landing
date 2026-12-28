import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    // Solo los tests de componentes necesitan DOM: lo piden con `// @vitest-environment jsdom` (crear jsdom era el 75 % del tiempo).
    environment: "node",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    // Skills copiadas de fogar-skills (sync semanal): traen tests de node:test, no de vitest.
    exclude: [...configDefaults.exclude, ".agents/**", ".claude/**"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
