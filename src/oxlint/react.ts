import type { OxlintConfig } from "oxlint";

export const react = {
  plugins: ["react", "jsx-a11y"],
  rules: {
    "react/display-name": "error",
    "react/exhaustive-deps": "error",
    "react/jsx-curly-brace-presence": ["error", { props: "always" }],
    "react/jsx-no-comment-textnodes": "error",
    "react/jsx-no-target-blank": "error",
    "react/no-danger": "error",
    "react/no-unescaped-entities": "error",
    "react/no-unknown-property": "error",
    "react/no-unstable-nested-components": "error",
    "react/only-export-components": [
      "error",
      {
        allowConstantExport: true,
      },
    ],
    "react/rules-of-hooks": "error",
    "react/unsupported-syntax": "error",
  },
} satisfies OxlintConfig;
