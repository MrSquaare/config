import type { OxlintConfig } from "oxlint";

export const storybook = {
  jsPlugins: [import.meta.resolve("eslint-plugin-storybook")],
  overrides: [
    {
      files: ["**/*.stories.{ts,tsx}"],
      rules: {
        "import/no-default-export": "off",
        "react/only-export-components": "off",
        "react/rules-of-hooks": "off",
        "storybook/await-interactions": "error",
        "storybook/context-in-play-function": "error",
        "storybook/default-exports": "error",
        "storybook/hierarchy-separator": "error",
        "storybook/no-redundant-story-name": "error",
        "storybook/no-renderer-packages": "error",
        "storybook/prefer-pascal-case": "error",
        "storybook/static-csf-properties": "error",
        "storybook/story-exports": "error",
        "storybook/use-storybook-expect": "error",
        "storybook/use-storybook-testing-library": "error",
      },
    },
    {
      files: ["**/.storybook/*.ts"],
      rules: {
        "import/no-default-export": "off",
      },
    },
    {
      files: ["**/.storybook/main.ts"],
      rules: {
        "storybook/no-uninstalled-addons": "error",
      },
    },
  ],
  plugins: ["react"],
} satisfies OxlintConfig;
