import type { OxlintConfig } from "oxlint";

const PARTIAL_MATCHER_MESSAGE = "Compare the full value with toEqual.";

export const vitest = {
  overrides: [
    {
      files: ["**/*.test.{ts,tsx}"],
      rules: {
        "typescript/no-unsafe-type-assertion": "off",
        "typescript/unbound-method": "off",
      },
    },
  ],
  plugins: ["vitest"],
  rules: {
    "vitest/no-identical-title": "error",
    "vitest/no-restricted-matchers": [
      "error",
      {
        toContain: PARTIAL_MATCHER_MESSAGE,
        toMatchObject: PARTIAL_MATCHER_MESSAGE,
        toThrowError: "Compare the full error with toThrow.",
      },
    ],
    "vitest/valid-title": ["error", { mustMatch: { it: "^should ", test: "^should " } }],
  },
} satisfies OxlintConfig;
