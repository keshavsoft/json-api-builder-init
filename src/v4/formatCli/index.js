const useColor = process.stdout.isTTY !== false && !process.env.NO_COLOR;

const c = {
    reset: useColor ? "\x1b[0m" : "",
    bold: useColor ? "\x1b[1m" : "",
    dim: useColor ? "\x1b[2m" : "",
    green: useColor ? "\x1b[32m" : "",
    yellow: useColor ? "\x1b[33m" : "",
    red: useColor ? "\x1b[31m" : "",
    cyan: useColor ? "\x1b[36m" : ""
};

function formatItemLine(entry) {
    if (entry.status === "created") {
        return `  ${c.green}✔ created${c.reset}  ${entry.path}`;
    }
    if (entry.status === "exists") {
        return `  ${c.dim}• exists   ${entry.path}${c.reset}`;
    }
    return `  ${c.red}✖ failed   ${entry.path}${c.reset}${entry.error ? ` ${c.dim}(${entry.error})${c.reset}` : ""}`;
}

export function formatCli(report) {
    const lines = [];
    const versionTag = report.inputVersion ? ` ${c.dim}(input ${report.inputVersion})${c.reset}` : "";
    lines.push("");
    lines.push(`${c.bold}${c.cyan}json-api-builder-init${c.reset}${versionTag}`);
    lines.push(`${c.dim}Target: ${report.cwd}${c.reset}`);
    lines.push("");

    if (!report.ok && report.error) {
        lines.push(`  ${c.red}✖ ${report.error}${c.reset}`);
        lines.push("");
        return lines.join("\n");
    }

    if (report.action === "status") {
        for (const entry of report.items) {
            const badge = entry.exists
                ? `${c.green}✔ present${c.reset}`
                : `${c.yellow}○ missing${c.reset}`;
            lines.push(`  ${badge}  ${entry.label}`);
        }
        const presentCount = report.items.filter((i) => i.exists).length;
        lines.push("");
        lines.push(`${c.dim}${presentCount}/${report.items.length} starter items present.${c.reset}`);
        lines.push("");
        return lines.join("\n");
    }

    const entries = report.action === "all" ? report.results : [report.result];
    for (const entry of entries) {
        lines.push(formatItemLine(entry));
    }

    const createdCount = entries.filter((e) => e.status === "created").length;
    const existsCount = entries.filter((e) => e.status === "exists").length;

    lines.push("");
    if (createdCount > 0) {
        lines.push(`${c.green}Done!${c.reset} Created ${createdCount} item(s)${existsCount ? `, ${existsCount} already existed` : ""}.`);
        lines.push(`${c.dim}Next: npx json-api-builder-templates-app-crud | npx json-api-builder-templates-public${c.reset}`);
    } else {
        lines.push(`${c.dim}Nothing to create — all ${existsCount} item(s) already exist. Use --force to overwrite.${c.reset}`);
    }
    lines.push("");

    return lines.join("\n");
}
