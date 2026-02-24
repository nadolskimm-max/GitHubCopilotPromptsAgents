#!/usr/bin/env node
import { findPromptFiles, readPromptFile } from "../src/cli/utils/fs.js";
import { validateAll } from "../src/cli/validators/index.js";

const files = findPromptFiles();
let hasErrors = false;

console.log(`Validating ${files.length} prompt files...\n`);

for (const filePath of files) {
  try {
    const prompt = readPromptFile(filePath);
    const result = validateAll(prompt, filePath);

    if (!result.valid) {
      hasErrors = true;
      console.error(`✗ ${filePath}`);
      for (const err of result.errors) {
        console.error(`    ${err}`);
      }
    }

    for (const warn of result.warnings) {
      console.warn(`  ⚠ ${filePath}: ${warn}`);
    }
  } catch (error) {
    hasErrors = true;
    console.error(`✗ ${filePath}: ${error.message}`);
  }
}

if (hasErrors) {
  console.error("\n❌ Validation failed");
  process.exit(1);
} else {
  console.log(`\n✅ All ${files.length} prompts valid`);
}
