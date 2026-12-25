#!/usr/bin/env node
import { initProject, STARTER_ITEMS } from "../src/index.js";

const rawArgs = process.argv.slice(2);
const force = rawArgs.includes("--force");
const args = rawArgs.filter((arg) => arg !== "--force");

if (args.includes("--help") || args.includes("-h")) {
    const slugs = Object.values(STARTER_ITEMS).map((entry) => entry.slug).join(", ");
    console.log("Usage:");
    console.log("  json-api-builder-init [--force]");
    console.log("  json-api-builder-init all [--force]");
    console.log("  json-api-builder-init status");
    console.log("  json-api-builder-init <item> [create] [--force]");
    console.log("");
    console.log(`Items: ${slugs}`);
    process.exit(0);
}

const [item = "all", action] = args;
if (action && action !== "create") {
    console.error(JSON.stringify({ ok: false, error: `Unknown action: "${action}". Expected "create".` }, null, 2));
    process.exit(1);
}

const result = initProject({ cwd: process.cwd(), item, force });
console.log(JSON.stringify(result, null, 2));
process.exit(result.ok ? 0 : 1);
