#!/usr/bin/env node
// Synchronize catalog.json with files on disk. For each `.prompt.md` file
// ensure there is a corresponding catalog entry. Missing entries are added;
// orphaned entries are reported. Use `--fix` to update catalog.json automatically.
import { readFileSync, writeFileSync } from "node:fs";
import { relative, resolve } from "node:path";
import { findPromptFiles, readPromptFile } from "../src/cli/utils/fs.js";
import { loadCatalog, saveCatalog } from "../src/cli/utils/catalog.js";
import { PROMPTS_DIR } from "../src/cli/utils/config.js";

const fix = process.argv.includes("--fix");
const catalog = loadCatalog();
const files = findPromptFiles();

const catalogPaths = new Set(catalog.prompts.map((p) => p.path));
const filePaths = new Set(
  files.map((f) => relative(PROMPTS_DIR, f))
);

let issues = 0;

// Files missing from the catalog
for (const fp of filePaths) {
  if (!catalogPaths.has(fp)) {
    console.log(`Missing in catalog: ${fp}`);
    issues++;

    if (fix) {
      const prompt = readPromptFile(resolve(PROMPTS_DIR, fp));
      catalog.prompts.push({
        name: prompt.name,
        description: prompt.frontmatter.description,
        category: prompt.category,
        path: fp,
        mode: prompt.frontmatter.mode,
        tools: prompt.frontmatter.tools || [],
        ...(prompt.stack ? { stack: prompt.stack } : {}),
      });
    }
  }
}

// Catalog entries without a matching file
for (const cp of catalogPaths) {
  if (!filePaths.has(cp)) {
    console.log(`Orphaned catalog entry: ${cp}`);
    issues++;

    if (fix) {
      catalog.prompts = catalog.prompts.filter((p) => p.path !== cp);
    }
  }
}

if (fix && issues > 0) {
  catalog.prompts.sort((a, b) => a.path.localeCompare(b.path));
  if (catalog.meta) {
    catalog.meta.totalPrompts = catalog.prompts.length;
    catalog.meta.lastUpdated = new Date().toISOString();
  }
  saveCatalog(catalog);
  console.log(`\n✅ Fixed ${issues} issue(s)`);
} else if (issues > 0) {
  console.log(`\n❌ Found ${issues} issue(s). Run with --fix to resolve.`);
  process.exit(1);
} else {
  console.log("✅ Catalog is in sync");
}
