import type { OxlintConfig } from "oxlint";

export const tanstackRouter = {
  jsPlugins: [import.meta.resolve("@tanstack/eslint-plugin-router")],
  overrides: [
    {
      files: ["**/src/routes/**"],
      rules: {
        "react/only-export-components": "off",
      },
    },
  ],
  plugins: ["react"],
  rules: {
    "@tanstack/router/create-route-property-order": "error",
    "@tanstack/router/route-param-names": "error",
    "perfectionist/sort-objects": [
      "error",
      {
        type: "unsorted",
        useConfigurationIf: {
          callingFunctionNamePattern: "^create(File|Root)Route",
        },
      },
      {
        order: "asc",
        type: "natural",
      },
    ],
    "typescript/only-throw-error": [
      "error",
      {
        allow: [
          {
            from: "package",
            name: ["NotFoundError", "Redirect"],
            package: "@tanstack/router-core",
          },
        ],
      },
    ],
  },
} satisfies OxlintConfig;
