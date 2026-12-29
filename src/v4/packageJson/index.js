import { getStarterFile } from "../readInput/index.js";
import { writeStarterFile } from "../shared/index.js";

export function createPackageJson(cwd = process.cwd(), options = {}) {
    const runtime = options.runtime || "hono";
    const raw = getStarterFile("package.json", runtime);
    if (!raw) {
        return {
            ok: false,
            key: "package.json",
            path: "package.json",
            type: "file",
            status: "missing-in-input",
            error: `package.json (${runtime}) not found in json-api-builder-input`
        };
    }

    const content = typeof raw === "object" ? `${JSON.stringify(raw, null, 2)}\n` : String(raw);
    return writeStarterFile(cwd, {
        key: "package.json",
        targetPath: "package.json",
        content,
        force: options.force
    });
}
