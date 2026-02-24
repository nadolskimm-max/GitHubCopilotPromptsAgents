// E2E Vitest configuration: separate config for end-to-end tests with longer timeout.

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    include: ["tests/e2e/**/*.test.ts"],
    testTimeout: 30000,
    pool: "forks",
    forks: {
      singleFork: true,
    },
  },
});
