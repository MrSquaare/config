import { defineConfig } from "oxlint";

import { base } from "./src/oxlint/base.ts";

export default defineConfig({
  extends: [base],
  ignorePatterns: ["dist/**"],
  plugins: [],
});
