#!/usr/bin/env node
/**
 * Main executable entry point for the `prompts` CLI.
 * Configures commands, options and starts the CLI process.
 */
import { Command } from 'commander';
import { listCommand } from './commands/list.js';
import { searchCommand } from './commands/search.js';
import { showCommand } from './commands/show.js';
import { copyCommand } from './commands/copy.js';
import { validateCommand } from './commands/validate.js';
import { initCommand } from './commands/init.js';
import { statsCommand } from './commands/stats.js';
import { interactiveCommand } from './commands/interactive.js';
import { exportCommand } from './commands/export.js';
import { cursorSyncCommand } from './commands/cursor-sync.js';
import { diffCommand } from './commands/diff.js';
const program = new Command();
program
    .name('prompts')
    .version('1.0.0')
    .description('Curated library of 82 AI-assisted development prompts');
program
    .command('list')
    .description('List all prompts')
    .option('-c, --category <category>', 'Filter by category')
    .option('-m, --mode <mode>', 'Filter by mode')
    .option('--json', 'Output as JSON')
    .action(listCommand);
program
    .command('search <query>')
    .description('Search prompts by keyword')
    .option('--json', 'Output as JSON')
    .option('-l, --limit <number>', 'Max results', '20')
    .action(searchCommand);
program
    .command('show <name>')
    .description('Show full prompt content')
    .option('--raw', 'Show raw file including frontmatter')
    .action(showCommand);
program
    .command('copy <name>')
    .description('Copy prompt to clipboard or file')
    .option('-o, --output <path>', 'Save to file instead of clipboard')
    .option('--raw', 'Include frontmatter')
    .action(copyCommand);
program
    .command('validate')
    .description('Validate all prompts')
    .option('--fix', 'Auto-fix simple issues')
    .option('-v, --verbose', 'Show all results including valid')
    .action(validateCommand);
program
    .command('init <name>')
    .description('Create new prompt from template')
    .option('-c, --category <category>', 'Category', 'general')
    .option('-m, --mode <mode>', 'Mode', 'agent')
    .option('-t, --tools <tools>', 'Comma-separated tools')
    .option('--no-catalog', 'Skip catalog.json update')
    .action(initCommand);
program
    .command('stats')
    .description('Show library statistics')
    .option('--json', 'Output as JSON')
    .action(statsCommand);
program
    .command('interactive')
    .alias('i')
    .description('Interactive TUI mode')
    .action(interactiveCommand);
program
    .command('export')
    .description('Export prompts to directory')
    .requiredOption('-o, --output <path>', 'Output directory')
    .option('-c, --category <category>', 'Filter by category')
    .option('-m, --mode <mode>', 'Filter by mode')
    .option('--flat', 'Flat directory structure')
    .option('--strip-frontmatter', 'Remove YAML frontmatter')
    .action(exportCommand);
program
    .command('cursor-sync')
    .description('Sync prompts to .cursor/prompts/')
    .option('-t, --target <path>', 'Target directory', '.cursor/prompts')
    .option('--all', 'Sync all prompts')
    .option('-c, --category <category>', 'Sync specific category')
    .option('-w, --watch', 'Watch for changes')
    .action(cursorSyncCommand);
program
    .command('diff')
    .description('Show git changes in prompts')
    .option('-r, --ref <ref>', 'Git ref to compare', 'HEAD')
    .option('-s, --stat', 'Show stats only')
    .action(diffCommand);
program.parse();
//# sourceMappingURL=index.js.map