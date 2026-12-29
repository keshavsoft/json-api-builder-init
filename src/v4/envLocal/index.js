import { getStarterFile } from "../readInput/index.js";
import { writeStarterFile } from "../shared/index.js";

export function createEnvLocal(cwd = process.cwd(), options = {}) {
    const runtime = options.runtime || "hono";
    const raw = getStarterFile(".env.local", runtime);
    if (raw === undefined) {
        return {
            ok: false,
            key: ".env.local",
            path: ".env.local",
            type: "file",
            status: "missing-in-input",
            error: `.env.local (${runtime}) not found in json-api-builder-input`
        };
    }

    return writeStarterFile(cwd, {
        key: ".env.local",
        targetPath: ".env.local",
        content: String(raw),
        force: options.force
    });
}
