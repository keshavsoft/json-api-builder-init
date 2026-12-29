# json-api-builder-init

[![npm version](https://badge.fury.io/js/json-api-builder-init.svg)](https://www.npmjs.com/package/json-api-builder-init)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f766e)](https://keshavsoft.github.io/json-api-builder-init/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/json-api-builder-init)

Initialize starter project files and folders (`package.json`, `.env`, `.env.local`, `README.md`, `app.js`, `data/`, `dataStore/`) inside `process.cwd()` for either **`hono`** (default) or zero-dependency **`node:http`**, reading strictly from [`json-api-builder-input`](https://www.npmjs.com/package/json-api-builder-input) `files[runtime]` and `templates.app[runtime].simple`.

## Quick Start (`npx`)

```bash
# Default Hono backend
npx json-api-builder-init

# Zero-dependency native node:http backend
npx json-api-builder-init --runtime node
# (or: npx json-api-builder-init --node)

# Inspect or scaffold a single item
npx json-api-builder-init status
npx json-api-builder-init app create --runtime node --force
```

## Programmatic API (`src/v4/` · `1.4.1`)

```js
import { initProject } from "json-api-builder-init";

const result = initProject({
  cwd: process.cwd(),
  item: "all",
  runtime: "node", // "hono" | "node"
  force: false
});
```

## Links

- **npm:** [https://www.npmjs.com/package/json-api-builder-init](https://www.npmjs.com/package/json-api-builder-init)
- **Docs (GitHub Pages):** [https://keshavsoft.github.io/json-api-builder-init/](https://keshavsoft.github.io/json-api-builder-init/)
- **GitHub:** [https://github.com/keshavsoft/json-api-builder-init](https://github.com/keshavsoft/json-api-builder-init)

## License

MIT © [KeshavSoft](https://github.com/keshavsoft)
