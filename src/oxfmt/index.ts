import type { OxfmtConfig } from "oxfmt";

export const base = {
  sortImports: {
    customGroups: [
      {
        elementNamePattern: ["**/*.mock", "./*.mock", "../**/*.mock", "**/mocks/**"],
        groupName: "mock",
      },
    ],
    groups: [
      "mock",
      "type-import",
      ["value-builtin", "value-external"],
      "type-internal",
      "value-internal",
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
      "unknown",
    ],
    internalPattern: ["@/", "~/"],
    newlinesBetween: true,
    order: "asc",
  },
} satisfies OxfmtConfig;
