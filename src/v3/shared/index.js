import fs from "node:fs";
import path from "node:path";

/**
 * Resolves a relative path against cwd and prevents escaping outside it.
 */
export function resolveInsideRoot(cwd, relPath = "") {
    const root = path.resolve(cwd);
    const resolved = path.resolve(root, relPath);
    const relative = path.relative(root, resolved);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
        throw new Error(`Path escapes target rootDir: ${relPath}`);
    }
    return resolved;
}

export function writeStarterFile(cwd, { key, targetPath, content, force = false }) {
    const absPath = resolveInsideRoot(cwd, targetPath);
    if (!force && fs.existsSync(absPath)) {
        return { ok: true, key, path: targetPath, type: "file", status: "exists" };
    }

    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content, "utf8");

    return { ok: true, key, path: targetPath, type: "file", status: "created", content };
}

export function mkdirStarterDir(cwd, { key, targetPath }) {
    const absPath = resolveInsideRoot(cwd, targetPath);
    if (fs.existsSync(absPath)) {
        return { ok: true, key, path: targetPath, type: "dir", status: "exists" };
    }

    fs.mkdirSync(absPath, { recursive: true });

    return { ok: true, key, path: targetPath, type: "dir", status: "created" };
}
