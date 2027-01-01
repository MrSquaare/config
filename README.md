# @mrsquaare/config

Shared Oxlint, Oxfmt, and TypeScript configurations

## Table of contents

- [About](#about)
  - [Built with](#built-with)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
  - [Oxlint](#oxlint)
  - [Oxfmt](#oxfmt)
  - [TypeScript](#typescript)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

## About

The lint, format, and TypeScript configurations shared by the projects of MrSquaare.

### Built with

- [Oxlint](https://oxc.rs/docs/guide/usage/linter)
- [Oxfmt](https://oxc.rs/docs/guide/usage/formatter)
- [TypeScript](https://www.typescriptlang.org/)

## Getting started

### Prerequisites

1. Install [Node.js](https://nodejs.org/) (version in [.nvmrc](.nvmrc))
2. Install [pnpm](https://pnpm.io/installation)

### Installation

1. Install the package with its tools:

```shell
pnpm add --save-dev @mrsquaare/config oxfmt oxlint oxlint-tsgolint typescript
```

## Usage

### Oxlint

Extend `base`, then the configurations of the tools that the project uses:

```ts
// oxlint.config.ts
import { base } from "@mrsquaare/config/oxlint/base";
import { react } from "@mrsquaare/config/oxlint/react";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [base, react],
  ignorePatterns: ["dist/**"],
  plugins: [],
});
```

Keep `plugins: []`: without it, Oxlint adds its default plugins.

| Configuration    | Import                                     | Plugin to install                | Description                                 |
| ---------------- | ------------------------------------------ | -------------------------------- | ------------------------------------------- |
| `base`           | `@mrsquaare/config/oxlint/base`            |                                  | Rules for every TypeScript project          |
| `react`          | `@mrsquaare/config/oxlint/react`           |                                  | Rules for React components and their markup |
| `storybook`      | `@mrsquaare/config/oxlint/storybook`       | `eslint-plugin-storybook`        | Rules for Storybook stories and settings    |
| `tanstackRouter` | `@mrsquaare/config/oxlint/tanstack-router` | `@tanstack/eslint-plugin-router` | Rules for TanStack Router routes            |
| `vitest`         | `@mrsquaare/config/oxlint/vitest`          |                                  | Rules for Vitest tests                      |

### Oxfmt

```ts
// oxfmt.config.ts
import { base } from "@mrsquaare/config/oxfmt/base";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...base,
  ignorePatterns: ["pnpm-lock.yaml"],
});
```

### TypeScript

Extend `base`, then the configurations of the tools that the project uses:

```json
// tsconfig.json
{
  "extends": ["@mrsquaare/config/tsconfig/base", "@mrsquaare/config/tsconfig/react"],
  "compilerOptions": {
    "types": ["vite/client"]
  },
  "include": ["src"]
}
```

| Configuration | Description                                      |
| ------------- | ------------------------------------------------ |
| `base`        | Strict options for code that another tool builds |
| `react`       | JSX and browser types, in addition to `base`     |

## Contributing

Bug reports, feature requests, and pull requests are welcome.
See the [Contributing Guide](CONTRIBUTING.md).

## Security

See the [Security Policy](SECURITY.md).

## License

Distributed under the [MIT](https://choosealicense.com/licenses/mit/) License.
See [LICENSE](LICENSE) for more information.
