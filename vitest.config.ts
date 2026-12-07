import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  test: { globals: true },
  resolve: {
    alias: { "@": path("./src"), "server-only": path("./tests/stubs/server-only.ts") },
  },
});
