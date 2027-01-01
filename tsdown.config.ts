import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  dts: true,
  entry: { oxfmt: "src/oxfmt/index.ts", oxlint: "src/oxlint/index.ts" },
  format: "esm",
});
