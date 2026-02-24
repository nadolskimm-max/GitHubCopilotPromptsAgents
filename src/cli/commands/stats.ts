// Shows library statistics: totals and distributions by category, mode, and tool.
// Option `--json` outputs raw JSON. Uses catalog utilities and formats a human-friendly table.
import chalk from 'chalk';
import { loadCatalog, getCatalogStats } from '../utils/catalog.js';
import { formatter } from '../utils/formatter.js';

interface StatsOptions {
  json?: boolean;
}

export function statsCommand(options: StatsOptions = {}): void {
  const catalog = loadCatalog();
  const stats = getCatalogStats(catalog);

  if (options.json) {
    console.log(JSON.stringify(stats, null, 2));
    return;
  }

  console.log(formatter.header('Library Statistics'));
  console.log('');
  console.log(chalk.bold(`Total prompts: ${stats.total}`));

  console.log('');
  console.log(chalk.bold.underline('By Category:'));
  const maxCatCount = Math.max(...Object.values(stats.byCategory));
  for (const [cat, count] of Object.entries(stats.byCategory).sort(
    (a, b) => b[1] - a[1],
  )) {
    const bar = '█'.repeat(Math.round((count / maxCatCount) * 20));
    const pct = ((count / stats.total) * 100).toFixed(1);
    console.log(
      `  ${cat.padEnd(22)} ${String(count).padStart(3)} ${chalk.cyan(bar)} ${chalk.dim(`${pct}%`)}`,
    );
  }

  console.log('');
  console.log(chalk.bold.underline('By Mode:'));
  for (const [modeKey, count] of Object.entries(stats.byMode).sort(
    (a, b) => b[1] - a[1],
  )) {
    const mode = modeKey as import('../types/index.js').PromptMode;
    const bar = '█'.repeat(Math.round((count / stats.total) * 30));
    console.log(
      `  ${formatter.modeColor(mode)(mode.padEnd(10))} ${String(count).padStart(3)} ${chalk.cyan(bar)}`,
    );
  }

  console.log('');
  console.log(chalk.bold.underline('By Tool:'));
  for (const [tool, count] of Object.entries(stats.byTool).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${tool.padEnd(15)} ${count}`);
  }
}
