import fs from "node:fs";
import { resolveInsideRoot } from "../shared/index.js";

export function getStatus(cwd = process.cwd(), starterItems = {}) {
    return Object.entries(starterItems).map(([key, item]) => ({
        key,
        label: item.label,
        targetPath: item.targetPath,
        slug: item.slug,
        exists: fs.existsSync(resolveInsideRoot(cwd, item.targetPath))
    }));
}
