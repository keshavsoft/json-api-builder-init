import printEstree from "estree-printer";
import { getAppSimpleAst } from "../readInput/index.js";
import { writeStarterFile } from "../shared/index.js";

export function createApp(cwd = process.cwd(), options = {}) {
    const runtime = options.runtime || "hono";
    const ast = getAppSimpleAst(runtime);
    if (!ast) {
        return {
            ok: false,
            key: "app.js",
            path: "app.js",
            type: "file",
            status: "missing-in-input",
            error: `app/${runtime}/simple template not found in json-api-builder-input`
        };
    }

    const content = printEstree(ast);
    return writeStarterFile(cwd, {
        key: "app.js",
        targetPath: "app.js",
        content,
        force: options.force
    });
}
