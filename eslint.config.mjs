import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  { files: ["**/*.{js,jsx,mjs,cjs}"], extends: [js.configs.recommended] },
  {
    ...vitest.configs.recommended,
    files: ["**/*.{test,spec}.{js,jsx,mjs,cjs}"],
  },
  {
    files: ["tests/**/*.{js,jsx,mjs,cjs}", "**/*.{test,spec}.{js,jsx,mjs,cjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: null,
          doMock: null,
          importMock: null,
          mockObject: null,
          fn: null,
          spyOn: null,
          stubGlobal: null,
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
