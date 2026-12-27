import { mkdirStarterDir } from "../shared/index.js";

export function createData(cwd = process.cwd()) {
    return mkdirStarterDir(cwd, { key: "data", targetPath: "data" });
}
