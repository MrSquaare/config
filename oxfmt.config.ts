import { defineConfig } from "oxfmt";

import { base } from "./src/oxfmt/base.ts";

export default defineConfig({
  ...base,
  ignorePatterns: ["CHANGELOG.md", "pnpm-lock.yaml"],
});
