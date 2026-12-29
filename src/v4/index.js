import { getInputVersion } from "./readInput/index.js";
import { createPackageJson } from "./packageJson/index.js";
import { createEnv } from "./env/index.js";
import { createEnvLocal } from "./envLocal/index.js";
import { createReadme } from "./readme/index.js";
import { createApp } from "./app/index.js";
import { createData } from "./data/index.js";
import { createDataStore } from "./dataStore/index.js";
import { getStatus } from "./getStatus/index.js";
import { formatCli } from "./formatCli/index.js";

export const STARTER_ITEMS = Object.freeze({
    "package.json": { label: "package.json", targetPath: "package.json", slug: "packageJson", handler: createPackageJson },
    ".env": { label: ".env", targetPath: ".env", slug: "env", handler: createEnv },
    ".env.local": { label: ".env.local", targetPath: ".env.local", slug: "envLocal", handler: createEnvLocal },
    "README.md": { label: "README.md", targetPath: "README.md", slug: "readme", handler: createReadme },
    "app.js": { label: "app.js", targetPath: "app.js", slug: "app", handler: createApp },
    data: { label: "data/", targetPath: "data", slug: "data", handler: createData },
    dataStore: { label: "dataStore/", targetPath: "dataStore", slug: "dataStore", handler: createDataStore }
});

function findStarterItem(target) {
    if (STARTER_ITEMS[target]) {
        return STARTER_ITEMS[target];
    }
    return Object.values(STARTER_ITEMS).find((entry) => entry.slug === target) || null;
}

/**
 * Pure backend orchestrator (v3 — public/ moved to json-api-builder-templates-public):
 * 1. package.json  <- inputPackage.files["package.json"]
 * 2. .env          <- inputPackage.files[".env"]
 * 3. .env.local    <- inputPackage.files[".env.local"]
 * 4. README.md     <- inputPackage.files["README.md"]
 * 5. app.js        <- printEstree(inputPackage.templates.app.simple)
 * 6. data/         <- mkdir
 * 7. dataStore/    <- mkdir
 */
export function initProject({ cwd = process.cwd(), item = "all", force = false, runtime = "hono" } = {}) {
    const inputVersion = getInputVersion();

    if (item === "status") {
        return {
            ok: true,
            cwd,
            runtime,
            inputVersion,
            action: "status",
            items: getStatus(cwd, STARTER_ITEMS)
        };
    }

    if (!item || item === "all") {
        const results = Object.values(STARTER_ITEMS).map((entry) => entry.handler(cwd, { force, runtime }));
        return {
            ok: results.every((r) => r.ok !== false),
            cwd,
            runtime,
            inputVersion,
            action: "all",
            results
        };
    }

    const entry = findStarterItem(item);
    if (!entry) {
        const valid = Object.values(STARTER_ITEMS).map((e) => e.slug).join(", ");
        return {
            ok: false,
            cwd,
            runtime,
            inputVersion,
            action: "create",
            error: `Unknown starter item: "${item}". Valid items: ${valid}`
        };
    }

    const result = entry.handler(cwd, { force, runtime });
    return {
        ok: result.ok !== false,
        cwd,
        runtime,
        inputVersion,
        action: "create",
        result
    };
}

export {
    createPackageJson,
    createEnv,
    createEnvLocal,
    createReadme,
    createApp,
    createData,
    createDataStore,
    getStatus,
    formatCli
};
