import { getInputVersion } from "./readInput/index.js";
import { createPackageJson } from "./packageJson/index.js";
import { createEnv } from "./env/index.js";
import { createEnvLocal } from "./envLocal/index.js";
import { createReadme } from "./readme/index.js";
import { createApp } from "./app/index.js";
import { createPublic } from "./public/index.js";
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
    public: { label: "public/", targetPath: "public", slug: "public", handler: createPublic },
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
 * Pure orchestrator mirroring json-api-builder-http starter routes
 * and pulling every file/template directly from json-api-builder-input:
 * 1. package.json  <- inputPackage.files["package.json"]
 * 2. .env          <- inputPackage.files[".env"]
 * 3. .env.local    <- inputPackage.files[".env.local"]
 * 4. README.md     <- inputPackage.files["README.md"]
 * 5. app.js        <- printEstree(inputPackage.templates.app.simple)
 * 6. public/       <- mkdir
 * 7. data/         <- mkdir
 * 8. dataStore/    <- mkdir
 */
export function initProject({ cwd = process.cwd(), item = "all", force = false } = {}) {
    const inputVersion = getInputVersion();

    if (item === "status") {
        return {
            ok: true,
            cwd,
            inputVersion,
            action: "status",
            items: getStatus(cwd, STARTER_ITEMS)
        };
    }

    if (!item || item === "all") {
        const results = Object.values(STARTER_ITEMS).map((entry) => entry.handler(cwd, { force }));
        return {
            ok: results.every((r) => r.ok !== false),
            cwd,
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
            inputVersion,
            action: "create",
            error: `Unknown starter item: "${item}". Valid items: ${valid}`
        };
    }

    const result = entry.handler(cwd, { force });
    return {
        ok: result.ok !== false,
        cwd,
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
    createPublic,
    createData,
    createDataStore,
    getStatus,
    formatCli
};
