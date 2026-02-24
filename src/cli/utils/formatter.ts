// - `promptRow(entry)` — formats a table row: name (bold white), category
//   (dim), and mode (colored: `agent`=green, `ask`=blue, `edit`=yellow).
// - `error(message)` — red prefix `✗` plus the message.
// - `success(message)` — green prefix `✓` plus the message.
// - `warning(message)` — yellow prefix `⚠` plus the message.
// - `table(headers, rows)` — simple tabular formatter that aligns columns by
//   computing max widths per column.
// - `modeColor(mode)` — returns a `chalk` color function appropriate for a mode.
// - `badge(text, color)` — renders `text` inside square brackets with the
//   specified color.
//
// Implementation:

// Formatter utilities for colored CLI output: header, rows, badges, and mode colors.
import chalk from 'chalk';
import type { CatalogEntry, PromptMode } from '../types/index.js';

const MODE_COLORS: Record<PromptMode, typeof chalk.green> = {
  agent: chalk.green,
  ask: chalk.blue,
  edit: chalk.yellow,
};

export const formatter = {
  header(text: string): string {
    const line = '═'.repeat(Math.max(text.length + 4, 50));
    return `${chalk.cyan(line)}\n${chalk.bold.cyan(`  ${text}`)}\n${chalk.cyan(line)}`;
  },

  promptRow(entry: CatalogEntry): string {
    const mode = MODE_COLORS[entry.mode](`[${entry.mode}]`);
    const name = chalk.bold.white(entry.name.padEnd(35));
    const cat = chalk.dim(entry.category.padEnd(20));
    return `  ${name} ${cat} ${mode}`;
  },

  error(message: string): string {
    return `${chalk.red('✗')} ${message}`;
  },

  success(message: string): string {
    return `${chalk.green('✓')} ${message}`;
  },

  warning(message: string): string {
    return `${chalk.yellow('⚠')} ${message}`;
  },

  table(headers: string[], rows: string[][]): string {
    const colWidths = headers.map((h, i) =>
      Math.max(h.length, ...rows.map((r) => (r[i] || '').length)),
    );
    const headerLine = headers
      .map((h, i) => chalk.bold(h.padEnd(colWidths[i])))
      .join('  ');
    const separator = colWidths.map((w) => '─'.repeat(w)).join('──');
    const bodyLines = rows.map((row) =>
      row.map((cell, i) => cell.padEnd(colWidths[i])).join('  '),
    );
    return [headerLine, separator, ...bodyLines].join('\n');
  },

  modeColor(mode: PromptMode) {
    return MODE_COLORS[mode] || chalk.white;
  },

  badge(text: string, color: 'green' | 'red' | 'yellow' | 'blue'): string {
    return chalk[color](`[${text}]`);
  },
};
