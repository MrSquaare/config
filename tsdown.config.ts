import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  dts: true,
  entry: ["src/oxfmt/*.ts", "src/oxlint/*.ts"],
  format: "esm",
});
