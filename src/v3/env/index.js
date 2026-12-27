import { getStarterFile } from "../readInput/index.js";
import { writeStarterFile } from "../shared/index.js";

export function createEnv(cwd = process.cwd(), options = {}) {
    const raw = getStarterFile(".env");
    if (raw === undefined) {
        return {
            ok: false,
            key: ".env",
            path: ".env",
            type: "file",
            status: "missing-in-input",
            error: ".env not found in json-api-builder-input"
        };
    }

    return writeStarterFile(cwd, {
        key: ".env",
        targetPath: ".env",
        content: String(raw),
        force: options.force
    });
}
