/**
 * `export` command: copy selected prompts to an output directory.
 */
import { resolve, basename } from 'node:path';
import { readFileSync, writeFileSync } from 'node:fs';
import chalk from 'chalk';
import { loadCatalog } from '../utils/catalog.js';
import { PROMPTS_DIR } from '../utils/config.js';
import { ensureDir } from '../utils/fs.js';
import { formatter } from '../utils/formatter.js';

interface ExportOptions {
  output: string;
  category?: string;
  mode?: string;
  flat?: boolean;
  stripFrontmatter?: boolean;
}

export function exportCommand(options: ExportOptions): void {
  const catalog = loadCatalog();
  let prompts = catalog.prompts;

  if (options.category) {
    prompts = prompts.filter(
      (p) => p.category.toLowerCase() === options.category!.toLowerCase(),
    );
  }
  if (options.mode) {
    prompts = prompts.filter((p) => p.mode === options.mode);
  }

  if (prompts.length === 0) {
    console.log(formatter.warning('No prompts match the criteria.'));
    return;
  }

  const outDir = resolve(options.output);
  ensureDir(outDir);

  let count = 0;
  for (const entry of prompts) {
    const srcPath = resolve(PROMPTS_DIR, entry.path);
    let content = readFileSync(srcPath, 'utf-8');

    if (options.stripFrontmatter) {
      const endIdx = content.indexOf('---', 3);
      if (endIdx !== -1) {
        content = content.slice(content.indexOf('\n', endIdx) + 1).trim() + '\n';
      }
    }

    let destPath: string;
    if (options.flat) {
      destPath = resolve(outDir, basename(entry.path));
    } else {
      destPath = resolve(outDir, entry.path);
      ensureDir(resolve(destPath, '..'));
    }

    writeFileSync(destPath, content, 'utf-8');
    count++;
  }

  console.log(formatter.success(`Exported ${count} prompt(s) to ${chalk.dim(outDir)}`));
}
