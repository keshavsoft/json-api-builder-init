#!/usr/bin/env node
import { initProject, formatCli, STARTER_ITEMS } from "../src/index.js";

const rawArgs = process.argv.slice(2);
const force = rawArgs.includes("--force");
const asJson = rawArgs.includes("--json");
const args = rawArgs.filter((arg) => arg !== "--force" && arg !== "--json");

if (args.includes("--help") || args.includes("-h")) {
    const slugs = Object.values(STARTER_ITEMS).map((entry) => entry.slug).join(", ");
    console.log("Usage:");
    console.log("  json-api-builder-init [--force] [--json]");
    console.log("  json-api-builder-init all [--force] [--json]");
    console.log("  json-api-builder-init status [--json]");
    console.log("  json-api-builder-init <item> [create] [--force] [--json]");
    console.log("");
    console.log(`Items: ${slugs}`);
    process.exit(0);
}

const [item = "all", action] = args;
if (action && action !== "create") {
    console.error(`Unknown action: "${action}". Expected "create".`);
    process.exit(1);
}

const result = initProject({ cwd: process.cwd(), item, force });
console.log(asJson ? JSON.stringify(result, null, 2) : formatCli(result));
process.exit(result.ok ? 0 : 1);
