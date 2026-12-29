import inputPackage from "json-api-builder-input";

export function getInputVersion() {
    return inputPackage?.version || null;
}

export function getStarterFile(fileKey, runtime = "hono") {
    return inputPackage?.files?.[runtime]?.[fileKey];
}

export function getAppSimpleAst(runtime = "hono") {
    return inputPackage?.templates?.app?.[runtime]?.simple || null;
}
