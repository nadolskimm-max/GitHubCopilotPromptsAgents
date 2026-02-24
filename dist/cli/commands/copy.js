// The `copy` command copies a prompt's content to the system clipboard or to a file.
// It accepts a prompt name and an optional `--output` path (destination file).
// If `--output` is not provided, the command uses `clipboardy` to copy the
// content to the system clipboard and prints a success message. If `--output`
// is provided, it writes the file to disk.
// Copies a prompt's content to clipboard or to a file; supports --output and --raw options.
import { resolve } from 'node:path';
import { readFileSync, writeFileSync } from 'node:fs';
import chalk from 'chalk';
import { loadCatalog, findInCatalog } from '../utils/catalog.js';
import { formatter } from '../utils/formatter.js';
import { PROMPTS_DIR } from '../utils/config.js';
import { ensureDir } from '../utils/fs.js';
export async function copyCommand(name, options = {}) {
    const catalog = loadCatalog();
    const matches = findInCatalog(catalog, name);
    if (matches.length === 0) {
        console.log(formatter.error(`Prompt "${name}" not found.`));
        process.exit(1);
    }
    const entry = matches.find((m) => m.name.toLowerCase() === name.toLowerCase()) || matches[0];
    const filePath = resolve(PROMPTS_DIR, entry.path);
    const raw = readFileSync(filePath, 'utf-8');
    // Extract content without frontmatter when not using --raw
    let content = raw;
    if (!options.raw) {
        const endOfFrontmatter = raw.indexOf('---', 3);
        if (endOfFrontmatter !== -1) {
            content = raw.slice(raw.indexOf('\n', endOfFrontmatter) + 1).trim();
        }
    }
    if (options.output) {
        const outPath = resolve(options.output);
        ensureDir(resolve(outPath, '..'));
        writeFileSync(outPath, content, 'utf-8');
        console.log(formatter.success(`Saved "${entry.name}" to ${chalk.dim(outPath)}`));
    }
    else {
        const { default: clipboardy } = await import('clipboardy');
        await clipboardy.write(content);
        console.log(formatter.success(`"${entry.name}" copied to clipboard`));
    }
}
//# sourceMappingURL=copy.js.map