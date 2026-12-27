import inputPackage from "json-api-builder-input";

export function getInputVersion() {
    return inputPackage?.version || null;
}

export function getStarterFile(fileKey) {
    return inputPackage?.files?.[fileKey];
}

export function getAppSimpleAst() {
    return inputPackage?.templates?.templates?.app?.simple || inputPackage?.templates?.app?.simple;
}
