#!/usr/bin/env node
import { initProject, formatCli, STARTER_ITEMS } from "../src/index.js";

const rawArgs = process.argv.slice(2);
const force = rawArgs.includes("--force");
const asJson = rawArgs.includes("--json");
const runtimeIdx = rawArgs.indexOf("--runtime");
const runtime = runtimeIdx !== -1
    ? rawArgs[runtimeIdx + 1]
    : rawArgs.includes("--node")
        ? "node"
        : "hono";

const skipIndices = new Set();
if (runtimeIdx !== -1) {
    skipIndices.add(runtimeIdx);
    skipIndices.add(runtimeIdx + 1);
}

const args = rawArgs.filter((arg, i) =>
    arg !== "--force" &&
    arg !== "--json" &&
    arg !== "--node" &&
    !skipIndices.has(i)
);

if (args.includes("--help") || args.includes("-h")) {
    const slugs = Object.values(STARTER_ITEMS).map((entry) => entry.slug).join(", ");
    console.log("Usage:");
    console.log("  json-api-builder-init [--runtime hono|node] [--node] [--force] [--json]");
    console.log("  json-api-builder-init all [--runtime hono|node] [--force] [--json]");
    console.log("  json-api-builder-init status [--json]");
    console.log("  json-api-builder-init <item> [create] [--runtime hono|node] [--force] [--json]");
    console.log("");
    console.log(`Items: ${slugs}`);
    process.exit(0);
}

const [item = "all", action] = args;
if (action && action !== "create") {
    console.error(`Unknown action: "${action}". Expected "create".`);
    process.exit(1);
}

const result = initProject({ cwd: process.cwd(), item, force, runtime });
console.log(asJson ? JSON.stringify(result, null, 2) : formatCli(result));
process.exit(result.ok ? 0 : 1);
