import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    expect: { requireAssertions: true },
    globalSetup: "./tests/production.setup.mjs",
  },
});
