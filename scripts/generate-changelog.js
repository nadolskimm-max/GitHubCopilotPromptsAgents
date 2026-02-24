#!/usr/bin/env node
// Generate a changelog from recent commits that affect prompts.
// Uses `git log` filtered to the `prompts/` directory, parses conventional commits
// and groups entries by type (feat, fix, docs, refactor).
import { execSync } from "node:child_process";

const since = process.argv[2] || "1 month ago";
const cmd = `git log --since="${since}" --oneline --no-merges -- prompts/`;

try {
  const output = execSync(cmd, { encoding: "utf-8" }).trim();

  if (!output) {
    console.log("No prompt changes in the specified period.");
    process.exit(0);
  }

  const lines = output.split("\n");
  const groups = { feat: [], fix: [], docs: [], refactor: [], other: [] };

  for (const line of lines) {
    const match = line.match(/^[a-f0-9]+ (\w+)(?:\(.+?\))?:\s*(.+)$/);
    if (match) {
      const [, type, msg] = match;
      const group = groups[type] || groups.other;
      group.push(msg);
    } else {
      groups.other.push(line.replace(/^[a-f0-9]+ /, ""));
    }
  }

  console.log("# Prompt Library Changelog\n");

  for (const [type, items] of Object.entries(groups)) {
    if (items.length === 0) continue;
    const label = {
      feat: "New Features",
      fix: "Fixes",
      docs: "Documentation",
      refactor: "Refactoring",
      other: "Other Changes",
    }[type];
    console.log(`## ${label}\n`);
    for (const item of items) {
      console.log(`- ${item}`);
    }
    console.log("");
  }
} catch (error) {
  console.error("Error generating changelog:", error.message);
  process.exit(1);
}
