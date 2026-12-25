# json-api-builder-init

Initialize boilerplate starter files and folders in `process.cwd()` using starter files and ESTree templates directly from `json-api-builder-input` (with `estree-printer` for `app.js`). No hardcoded starter content.

## Usage

```bash
# Create all starter items
npx json-api-builder-init

# Check present / missing status
npx json-api-builder-init status

# Create an individual item (slug or target key)
npx json-api-builder-init packageJson create
npx json-api-builder-init env create
npx json-api-builder-init envLocal create
npx json-api-builder-init readme create
npx json-api-builder-init app create
npx json-api-builder-init public create
npx json-api-builder-init data create
npx json-api-builder-init dataStore create

# Overwrite existing starter files from json-api-builder-input
npx json-api-builder-init --force
```

## Programmatic Usage

```js
import { initProject } from "json-api-builder-init";

const result = initProject({ cwd: process.cwd(), item: "all" });
```
# json-api-builder-init
