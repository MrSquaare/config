import type { OxlintConfig } from "oxlint";

import { configs as perfectionistConfigs } from "eslint-plugin-perfectionist";

const VARIABLE_SELECTOR = {
  selector: ":is(VariableDeclaration, ExpressionStatement[expression.type='AssignmentExpression'])",
};

const CALL_SELECTOR = {
  selector:
    ":is(ExpressionStatement[expression.type='CallExpression'], ExpressionStatement[expression.type='AwaitExpression'])",
};

const CONTROL_FLOW_SELECTOR = {
  selector: ":is(BreakStatement, ContinueStatement, ReturnStatement, ThrowStatement)",
};

export const base = {
  categories: {
    correctness: "error",
  },
  jsPlugins: [
    import.meta.resolve("@stylistic/eslint-plugin"),
    import.meta.resolve("eslint-plugin-perfectionist"),
  ],
  options: {
    reportUnusedDisableDirectives: "error",
    typeAware: true,
  },
  overrides: [
    {
      files: ["**/*.config.{js,ts}"],
      rules: {
        "import/no-default-export": "off",
      },
    },
  ],
  plugins: ["eslint", "typescript", "oxc", "import"],
  rules: {
    ...perfectionistConfigs["recommended-natural"].rules,
    "@stylistic/padding-line-between-statements": [
      "error",
      { blankLine: "always", next: "*", prev: "import" },
      { blankLine: "always", next: "export", prev: "*" },
      { blankLine: "always", next: "*", prev: "export" },
      { blankLine: "always", next: "block-like", prev: "*" },
      { blankLine: "always", next: "*", prev: "block-like" },
      { blankLine: "always", next: CONTROL_FLOW_SELECTOR, prev: "*" },
      { blankLine: "always", next: CALL_SELECTOR, prev: VARIABLE_SELECTOR },
      { blankLine: "always", next: VARIABLE_SELECTOR, prev: CALL_SELECTOR },
      { blankLine: "any", next: "import", prev: "import" },
      { blankLine: "any", next: "export", prev: "export" },
      { blankLine: "any", next: VARIABLE_SELECTOR, prev: VARIABLE_SELECTOR },
      { blankLine: "any", next: CALL_SELECTOR, prev: CALL_SELECTOR },
    ],
    "eslint/eqeqeq": "error",
    "eslint/no-array-constructor": "error",
    "eslint/no-case-declarations": "error",
    "eslint/no-empty": "error",
    "eslint/no-fallthrough": ["error", { allowEmptyCase: true }],
    "eslint/no-param-reassign": "error",
    "eslint/no-prototype-builtins": "error",
    "eslint/no-redeclare": "error",
    "eslint/no-regex-spaces": "error",
    "eslint/no-shadow": "error",
    "eslint/no-unexpected-multiline": "error",
    "eslint/no-var": "error",
    "eslint/no-warning-comments": "error",
    "eslint/prefer-const": "error",
    "eslint/prefer-rest-params": "error",
    "eslint/prefer-spread": "error",
    "eslint/preserve-caught-error": "error",
    "import/consistent-type-specifier-style": ["error", "prefer-top-level"],
    "import/no-cycle": "error",
    "import/no-default-export": "error",
    "import/no-duplicates": "error",
    "import/no-named-as-default": "error",
    "import/no-named-as-default-member": "error",
    "import/no-self-import": "error",
    "perfectionist/sort-imports": "off",
    "perfectionist/sort-modules": "off",
    "typescript/ban-ts-comment": "error",
    "typescript/consistent-type-imports": [
      "error",
      {
        fixStyle: "separate-type-imports",
        prefer: "type-imports",
      },
    ],
    "typescript/no-deprecated": "error",
    "typescript/no-empty-object-type": "error",
    "typescript/no-explicit-any": "error",
    "typescript/no-misused-promises": ["error", { checksVoidReturn: { attributes: false } }],
    "typescript/no-namespace": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/no-require-imports": "error",
    "typescript/no-unnecessary-condition": "error",
    "typescript/no-unnecessary-type-constraint": "error",
    "typescript/no-unsafe-argument": "error",
    "typescript/no-unsafe-assignment": "error",
    "typescript/no-unsafe-call": "error",
    "typescript/no-unsafe-function-type": "error",
    "typescript/no-unsafe-member-access": "error",
    "typescript/no-unsafe-return": "error",
    "typescript/no-unsafe-type-assertion": "error",
    "typescript/only-throw-error": "error",
    "typescript/strict-boolean-expressions": "error",
    "typescript/switch-exhaustiveness-check": [
      "error",
      { considerDefaultExhaustiveForUnions: true },
    ],
  },
} satisfies OxlintConfig;
