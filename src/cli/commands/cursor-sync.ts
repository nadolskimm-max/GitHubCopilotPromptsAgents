/**
 * `cursor-sync` command: syncs prompts into a target directory (e.g. `.cursor/prompts`).
 * Supports `--target`, `--all`, `--category`, and `--watch` options.
 */
import { resolve, relative, basename } from 'node:path';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import chalk from 'chalk';
import { loadCatalog } from '../utils/catalog.js';
import { PROMPTS_DIR } from '../utils/config.js';
import { ensureDir } from '../utils/fs.js';
import { formatter } from '../utils/formatter.js';

interface CursorSyncOptions {
  target?: string;
  all?: boolean;
  category?: string;
  watch?: boolean;
}

export async function cursorSyncCommand(options: CursorSyncOptions = {}): Promise<void> {
  const targetDir = resolve(options.target || '.cursor/prompts');

  const catalog = loadCatalog();
  let prompts = catalog.prompts;

  if (options.category) {
    prompts = prompts.filter(
      (p) => p.category.toLowerCase() === options.category!.toLowerCase(),
    );
  }

  if (!options.all && !options.category) {
    console.log(
      formatter.warning(
        'Use --all to sync all prompts, or --category to pick a category.',
      ),
    );
    return;
  }

  ensureDir(targetDir);
  let count = 0;

  for (const entry of prompts) {
    const srcPath = resolve(PROMPTS_DIR, entry.path);
    if (!existsSync(srcPath)) continue;

    const content = readFileSync(srcPath, 'utf-8');
    const destPath = resolve(targetDir, basename(entry.path));

    writeFileSync(destPath, content, 'utf-8');
    count++;
  }

  console.log(formatter.success(`Synced ${count} prompt(s) to ${chalk.dim(targetDir)}`));

  if (options.watch) {
    console.log(chalk.dim('Watching for changes... (Ctrl+C to stop)'));
    const { watch } = await import('chokidar');
    const watcher = watch(resolve(PROMPTS_DIR, '**/*.prompt.md'), {
      ignoreInitial: true,
    });

    watcher.on('change', (filePath: string) => {
      const content = readFileSync(filePath, 'utf-8');
      const destPath = resolve(targetDir, basename(filePath));
      writeFileSync(destPath, content, 'utf-8');
      console.log(formatter.success(`Updated: ${basename(filePath)}`));
    });

    watcher.on('add', (filePath: string) => {
      const content = readFileSync(filePath, 'utf-8');
      const destPath = resolve(targetDir, basename(filePath));
      writeFileSync(destPath, content, 'utf-8');
      console.log(formatter.success(`Added: ${basename(filePath)}`));
    });
  }
}
