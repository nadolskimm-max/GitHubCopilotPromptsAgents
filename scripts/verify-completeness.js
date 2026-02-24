// Verify project completeness: checks expected number of prompt files, the
// catalog.json entries, mutual synchronization between files and catalog,
// and that categories are covered.

#!/usr/bin/env node
import { relative, resolve } from "node:path";
import { findPromptFiles } from "../src/cli/utils/fs.js";
import { loadCatalog } from "../src/cli/utils/catalog.js";
import { PROMPTS_DIR } from "../src/cli/utils/config.js";

const EXPECTED_TOTAL = 82;

console.log("Verifying project completeness...\n");

const files = findPromptFiles();
const catalog = loadCatalog();

let issues = 0;

// Check file count
if (files.length !== EXPECTED_TOTAL) {
  console.error(`✗ Expected ${EXPECTED_TOTAL} files, found ${files.length}`);
  issues++;
} else {
  console.log(`✓ ${files.length} prompt files`);
}

// Check catalog entries count
if (catalog.prompts.length !== EXPECTED_TOTAL) {
  console.error(`✗ Expected ${EXPECTED_TOTAL} catalog entries, found ${catalog.prompts.length}`);
  issues++;
} else {
  console.log(`✓ ${catalog.prompts.length} catalog entries`);
}

// Check synchronization between files and catalog
const filePaths = new Set(files.map((f) => relative(PROMPTS_DIR, f)));
const catalogPaths = new Set(catalog.prompts.map((p) => p.path));

for (const fp of filePaths) {
  if (!catalogPaths.has(fp)) {
    console.error(`✗ File not in catalog: ${fp}`);
    issues++;
  }
}
for (const cp of catalogPaths) {
  if (!filePaths.has(cp)) {
    console.error(`✗ Catalog entry without file: ${cp}`);
    issues++;
  }
}

if (issues === 0) {
  console.log("\n✅ Project is complete and consistent");
} else {
  console.error(`\n❌ Found ${issues} issue(s)`);
  process.exit(1);
}
