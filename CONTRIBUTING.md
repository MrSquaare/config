# Contributing Guide

## Table of contents

- [Guidelines](#guidelines)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Development](#development)

## Guidelines

Read the [Guidelines](GUIDELINES.md) before opening an issue or a pull request.

## Getting started

### Prerequisites

1. Install [Node.js](https://nodejs.org/) (version in [.nvmrc](.nvmrc))
2. Install [pnpm](https://pnpm.io/installation) (version in [package.json](package.json))

### Installation

1. Clone the repository:

```shell
git clone https://github.com/MrSquaare/config.git
```

2. Enter the repository:

```shell
cd config
```

3. Install the dependencies:

```shell
pnpm install
```

## Development

Check the code style and the formatting:

```shell
pnpm lint
```

Fix the code style and the formatting:

```shell
pnpm lint:fix
```

Check the types:

```shell
pnpm typecheck
```

Build the package:

```shell
pnpm build
```
