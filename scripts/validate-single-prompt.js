#!/usr/bin/env node
// Validate a single prompt file provided as an argument. Intended for use with
// `lint-staged` in pre-commit hooks.
import { readPromptFile } from "../src/cli/utils/fs.js";
import { validateAll } from "../src/cli/validators/index.js";

    const filePath = process.argv[2];
    if (!filePath) {
      console.error("Usage: validate-single-prompt.js <file>");
      process.exit(1);
    }

    try {
      const prompt = readPromptFile(filePath);
      const result = validateAll(prompt, filePath);

      if (!result.valid) {
        console.error(`✗ ${filePath}`);
        for (const err of result.errors) console.error(`  ${err}`);
        process.exit(1);
      }

      for (const warn of result.warnings) {
        console.warn(`⚠ ${warn}`);
      }

      console.log(`✓ ${filePath}`);
    } catch (error) {
      console.error(`✗ ${filePath}: ${error.message}`);
      process.exit(1);
    }
