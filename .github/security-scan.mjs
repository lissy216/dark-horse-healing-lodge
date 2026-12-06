// Reads `npm audit --json` output and opens or updates a GitHub issue when a
// high or critical advisory is found that has not been knowingly accepted.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

// Accepted on purpose (see the 2026-12-06 security sweep): a ReDoS in the
// "effect" package pulled in by the Prisma CLI. npm's only suggested fix is a
// downgrade, and it is not reachable from site visitors.
const ACCEPTED = new Set([1248071]);

const audit = JSON.parse(readFileSync(process.argv[2], "utf8") || "{}");
const found = new Map();
for (const v of Object.values(audit.vulnerabilities ?? {})) {
  for (const via of v.via ?? []) {
    if (typeof via !== "object") continue;
    if (!["high", "critical"].includes(via.severity)) continue;
    if (ACCEPTED.has(via.source)) continue;
    found.set(via.source, via);
  }
}

const month = new Date().toISOString().slice(0, 7);
if (found.size === 0) {
  console.log(`No new high or critical advisories (${month}).`);
  process.exit(0);
}

const lines = [...found.values()]
  .sort((a, b) => (a.severity === "critical" ? -1 : 1))
  .map((a) => `- **${a.severity.toUpperCase()}** \`${a.name}\` (${a.range}): ${a.title}\n  ${a.url}`);
const body = [
  `The monthly security scan for ${month} found ${found.size} serious known flaw(s) in this site's packages:`,
  "",
  ...lines,
  "",
  "Ask Claude: \"Fix the security-scan issue on this site.\" It will update the packages, check the site still builds, and deploy.",
].join("\n");

const gh = (...args) => execFileSync("gh", args, { encoding: "utf8" }).trim();
try { gh("label", "create", "security-scan", "--color", "B60205", "--description", "Monthly security scan findings"); } catch {}
const open = gh("issue", "list", "--label", "security-scan", "--state", "open", "--json", "number", "--jq", ".[0].number");
if (open) {
  gh("issue", "comment", open, "--body", body);
  console.log(`Updated issue #${open}`);
} else {
  console.log(gh("issue", "create", "--title", `Security scan: ${found.size} serious flaw(s) found (${month})`, "--label", "security-scan", "--body", body));
}
process.exit(1); // mark the run red so it is visible in the Actions tab too
