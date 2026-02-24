/**
 * `show` command: display a prompt's full content and metadata.
 */
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import chalk from 'chalk';
import { loadCatalog, findInCatalog } from '../utils/catalog.js';
import { formatter } from '../utils/formatter.js';
import { PROMPTS_DIR } from '../utils/config.js';
export function showCommand(name, options = {}) {
    const catalog = loadCatalog();
    const matches = findInCatalog(catalog, name);
    if (matches.length === 0) {
        console.log(formatter.error(`Prompt "${name}" not found.`));
        console.log(chalk.dim('Use "prompts search" to find prompts.'));
        process.exit(1);
    }
    const entry = matches.find((m) => m.name.toLowerCase() === name.toLowerCase()) || matches[0];
    if (matches.length > 1 &&
        !matches.find((m) => m.name.toLowerCase() === name.toLowerCase())) {
        console.log(formatter.warning('Multiple matches found:'));
        for (const m of matches) {
            console.log(`  - ${m.name} (${m.category})`);
        }
        console.log('');
        console.log(`Showing: ${entry.name}`);
        console.log('');
    }
    const filePath = resolve(PROMPTS_DIR, entry.path);
    const raw = readFileSync(filePath, 'utf-8');
    if (options.raw) {
        console.log(raw);
        return;
    }
    console.log(formatter.header(entry.name));
    console.log('');
    console.log(`${chalk.bold('Description:')} ${entry.description}`);
    console.log(`${chalk.bold('Category:')}    ${entry.category}`);
    console.log(`${chalk.bold('Mode:')}        ${formatter.modeColor(entry.mode)(entry.mode)}`);
    console.log(`${chalk.bold('Tools:')}       ${entry.tools.length > 0 ? entry.tools.join(', ') : 'none'}`);
    console.log(`${chalk.bold('Path:')}        ${chalk.dim(entry.path)}`);
    console.log('');
    console.log(chalk.dim('─'.repeat(60)));
    console.log('');
    // Extract content after frontmatter
    const contentStart = raw.indexOf('---', 3);
    const content = contentStart !== -1 ? raw.slice(raw.indexOf('\n', contentStart) + 1).trim() : raw;
    console.log(content);
}
//# sourceMappingURL=show.js.map