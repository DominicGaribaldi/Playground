import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || "http://localhost:3000",
    env: {
      apiMode: process.env.CYPRESS_API_MODE || "mock",
    },
    supportFile: "./cypress/support/e2e.ts",
  },
});
