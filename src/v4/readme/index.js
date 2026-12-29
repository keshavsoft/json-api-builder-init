import { getStarterFile } from "../readInput/index.js";
import { writeStarterFile } from "../shared/index.js";

export function createReadme(cwd = process.cwd(), options = {}) {
    const runtime = options.runtime || "hono";
    const raw = getStarterFile("README.md", runtime);
    if (raw === undefined) {
        return {
            ok: false,
            key: "README.md",
            path: "README.md",
            type: "file",
            status: "missing-in-input",
            error: `README.md (${runtime}) not found in json-api-builder-input`
        };
    }

    return writeStarterFile(cwd, {
        key: "README.md",
        targetPath: "README.md",
        content: String(raw),
        force: options.force
    });
}
