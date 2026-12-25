import { mkdirStarterDir } from "../shared/index.js";

export function createPublic(cwd = process.cwd()) {
    return mkdirStarterDir(cwd, { key: "public", targetPath: "public" });
}
