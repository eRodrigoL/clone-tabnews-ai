import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    ...vitest.configs.recommended,
    files: ["**/*.{test,spec}.{js,jsx,mjs,cjs}"],
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
