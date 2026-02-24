#!/usr/bin/env node
// Measure performance of various CLI operations: catalog loading, validating
// all prompts, and simple searches. Prints results in milliseconds.
import { performance } from "node:perf_hooks";
import { loadCatalog, findInCatalog } from "../src/cli/utils/catalog.js";
import { findPromptFiles, readPromptFile } from "../src/cli/utils/fs.js";
import { validateAll } from "../src/cli/validators/index.js";

    function measure(name, fn) {
      const start = performance.now();
      const result = fn();
      const end = performance.now();
      console.log(`${name}: ${(end - start).toFixed(2)}ms`);
      return result;
    }

    console.log("Prompt Library Benchmark\n");

    const catalog = measure("Load catalog", () => loadCatalog());

    measure("Search (simple)", () => findInCatalog(catalog, "review"));
    measure("Search (no results)", () => findInCatalog(catalog, "xyzabc123"));

    const files = measure("Find all files", () => findPromptFiles());
    console.log(`  Found ${files.length} files`);

    measure("Read all prompts", () => files.map(readPromptFile));

    measure("Validate all prompts", () => {
      let errors = 0;
      for (const f of files) {
        try {
          const p = readPromptFile(f);
          const r = validateAll(p, f);
          if (!r.valid) errors++;
        } catch { errors++; }
      }
      return errors;
    });

    console.log("\nDone.");