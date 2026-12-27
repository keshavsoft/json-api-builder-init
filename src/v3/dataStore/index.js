import { mkdirStarterDir } from "../shared/index.js";

export function createDataStore(cwd = process.cwd()) {
    return mkdirStarterDir(cwd, { key: "dataStore", targetPath: "dataStore" });
}
