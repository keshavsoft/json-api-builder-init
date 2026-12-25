# json-api-builder-init

[![npm version](https://img.shields.io/npm/v/json-api-builder-init)](https://www.npmjs.com/package/json-api-builder-init) [![docs](https://img.shields.io/badge/docs-GitHub%20Pages-0f766e)](https://keshavsoft.github.io/json-api-builder-init/)

Initialize boilerplate starter files and folders directly inside `process.cwd()`, powered by starter files and ESTree templates from [`json-api-builder-input`](https://github.com/keshavsoft/json-api-builder-input) and [`estree-printer`](https://www.npmjs.com/package/estree-printer). Zero hardcoded starter content.

## Quick Start (`npx`)

```bash
mkdir my-hono-api && cd my-hono-api
npx json-api-builder-init
```

Check what is present or missing:

```bash
npx json-api-builder-init status
```

Create an individual item (using its slug or target key):

```bash
npx json-api-builder-init packageJson create
npx json-api-builder-init env create
npx json-api-builder-init envLocal create
npx json-api-builder-init readme create
npx json-api-builder-init app create
npx json-api-builder-init public create
npx json-api-builder-init data create
npx json-api-builder-init dataStore create
```

Overwrite existing files with fresh templates from `json-api-builder-input`:

```bash
npx json-api-builder-init --force
```

## Programmatic Usage

Pass **`cwd`**, **`item`** (`"all"`, `"status"`, or any slug/key), and optional **`force`** — all starter files and AST templates come from `json-api-builder-input`.

```js
import { initProject } from "json-api-builder-init";

const result = initProject({
    cwd: process.cwd(),
    item: "all",
    force: false
});

console.log(result.inputVersion);
console.log(result.results);
```

## Structure

```text
json-api-builder-init/
├── bin/cli.js                 # npx CLI entry
├── src/
│   ├── index.js               # Root barrel exporting initProject & STARTER_ITEMS
│   └── v1/
│       ├── index.js           # Pure orchestrator
│       ├── readInput/         # Reads starter files & app AST from json-api-builder-input
│       ├── shared/            # Safe path resolution, file & dir helpers
│       ├── packageJson/       # Creates package.json
│       ├── env/               # Creates .env
│       ├── envLocal/          # Creates .env.local
│       ├── readme/            # Creates README.md
│       ├── app/               # Prints app.js from ESTree AST via estree-printer
│       ├── public/            # Creates public/
│       ├── data/              # Creates data/
│       ├── dataStore/         # Creates dataStore/
│       └── getStatus/         # Reports present/missing status
└── docs/index.html            # GitHub Pages docs
```

## Ecosystem

- [`json-api-builder-input`](https://github.com/keshavsoft/json-api-builder-input) — Versioned JSON configs, starter files, and ESTree templates
- [`json-api-builder-init`](https://github.com/keshavsoft/json-api-builder-init) — Initialize starter files & folders in `process.cwd()`
- [`json-api-builder-hook-app`](https://github.com/keshavsoft/json-api-builder-hook-app) — Discover and wire hookable files into `app.js`
- [`json-api-builder-http`](https://github.com/keshavsoft/json-api-builder-http) — HTTP server & studio UI

---

Package on [npm](https://www.npmjs.com/package/json-api-builder-init) · Source on [GitHub](https://github.com/keshavsoft/json-api-builder-init) · Docs on [GitHub Pages](https://keshavsoft.github.io/json-api-builder-init/).
