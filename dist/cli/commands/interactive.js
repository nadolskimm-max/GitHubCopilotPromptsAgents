/**
 * `interactive` command: launch an interactive TUI (uses `inquirer`).
 */
import inquirer from 'inquirer';
import chalk from 'chalk';
import { loadCatalog, findInCatalog, getCatalogStats } from '../utils/catalog.js';
import { formatter } from '../utils/formatter.js';
import { showCommand } from './show.js';
import { VALID_CATEGORIES, VALID_MODES } from '../utils/config.js';
export async function interactiveCommand() {
    console.log(formatter.header('Prompt Library — Interactive Mode'));
    let running = true;
    while (running) {
        const { action } = await inquirer.prompt([
            {
                type: 'list',
                name: 'action',
                message: 'What would you like to do?',
                choices: [
                    { name: '📋 Browse all prompts', value: 'browse' },
                    { name: '🔍 Search prompts', value: 'search' },
                    { name: '📂 Filter by category', value: 'category' },
                    { name: '🎯 Filter by mode', value: 'mode' },
                    { name: '📊 View statistics', value: 'stats' },
                    new inquirer.Separator(),
                    { name: '🚪 Quit', value: 'quit' },
                ],
            },
        ]);
        switch (action) {
            case 'browse':
                await browsePrompts();
                break;
            case 'search':
                await searchInteractive();
                break;
            case 'category':
                await filterByCategory();
                break;
            case 'mode':
                await filterByMode();
                break;
            case 'stats':
                showStats();
                break;
            case 'quit':
                running = false;
                console.log(chalk.dim('Goodbye!'));
                break;
        }
    }
}
async function browsePrompts() {
    const catalog = loadCatalog();
    const choices = catalog.prompts.map((p) => ({
        name: `${p.name.padEnd(35)} ${chalk.dim(p.category.padEnd(20))} ${formatter.modeColor(p.mode)(`[${p.mode}]`)}`,
        value: p.name,
    }));
    const { selected } = await inquirer.prompt([
        {
            type: 'list',
            name: 'selected',
            message: 'Select a prompt to view:',
            choices,
            pageSize: 20,
        },
    ]);
    showCommand(selected);
}
async function searchInteractive() {
    const { query } = await inquirer.prompt([
        { type: 'input', name: 'query', message: 'Search query:' },
    ]);
    const catalog = loadCatalog();
    const results = findInCatalog(catalog, query);
    if (results.length === 0) {
        console.log(formatter.warning('No results found.'));
        return;
    }
    const { selected } = await inquirer.prompt([
        {
            type: 'list',
            name: 'selected',
            message: `Found ${results.length} results:`,
            choices: results.map((r) => ({
                name: `${r.name} (${r.category})`,
                value: r.name,
            })),
        },
    ]);
    showCommand(selected);
}
async function filterByCategory() {
    const { category } = await inquirer.prompt([
        {
            type: 'list',
            name: 'category',
            message: 'Select category:',
            choices: [...VALID_CATEGORIES],
            pageSize: 20,
        },
    ]);
    const catalog = loadCatalog();
    const filtered = catalog.prompts.filter((p) => p.category === category);
    console.log('');
    for (const p of filtered) {
        console.log(formatter.promptRow(p));
    }
    console.log(`\n${formatter.success(`${filtered.length} prompt(s)`)}`);
}
async function filterByMode() {
    const { mode } = await inquirer.prompt([
        {
            type: 'list',
            name: 'mode',
            message: 'Select mode:',
            choices: [...VALID_MODES],
        },
    ]);
    const catalog = loadCatalog();
    const filtered = catalog.prompts.filter((p) => p.mode === mode);
    console.log('');
    for (const p of filtered) {
        console.log(formatter.promptRow(p));
    }
    console.log(`\n${formatter.success(`${filtered.length} prompt(s)`)}`);
}
function showStats() {
    const catalog = loadCatalog();
    const stats = getCatalogStats(catalog);
    console.log('');
    console.log(chalk.bold(`Total: ${stats.total} prompts`));
    console.log('');
    for (const [cat, count] of Object.entries(stats.byCategory).sort((a, b) => b[1] - a[1])) {
        const bar = '█'.repeat(count);
        console.log(`  ${cat.padEnd(22)} ${String(count).padStart(2)} ${chalk.cyan(bar)}`);
    }
}
//# sourceMappingURL=interactive.js.map