// File operations specific to the prompt library: finding, reading, and writing prompt files.
// Provides helpers to locate `*.prompt.md`, parse frontmatter, and extract metadata from paths.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { relative, dirname, basename } from 'node:path';
import { globSync } from 'glob';
import { PROMPTS_DIR, PROMPT_EXTENSION } from './config.js';
import { parseFrontmatter } from './frontmatter.js';
export function findPromptFiles() {
    // Use forward-slash glob pattern so `glob` matches correctly on Windows
    const pattern = `${PROMPTS_DIR.replace(/\\/g, '/')}/**/*${PROMPT_EXTENSION}`;
    return globSync(pattern, { nodir: true }).sort();
}
export function readPromptFile(filePath) {
    const raw = readFileSync(filePath, 'utf-8');
    const { frontmatter, content } = parseFrontmatter(raw, filePath);
    const relPath = relative(PROMPTS_DIR, filePath);
    const parts = relPath.split(/[\\/]/);
    let category;
    let stack;
    if (parts[0] === 'stacks' && parts.length >= 3) {
        category = `stacks/${parts[1]}`;
        stack = parts[1];
    }
    else {
        category = parts[0];
    }
    const name = extractNameFromFilename(basename(filePath));
    return { path: filePath, name, category, frontmatter, content, stack };
}
export function extractNameFromFilename(filename) {
    return filename
        .replace(PROMPT_EXTENSION, '')
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}
export function extractCategoryFromPath(filePath) {
    const relPath = relative(PROMPTS_DIR, filePath);
    const parts = relPath.split(/[\\/]/);
    if (parts[0] === 'stacks' && parts.length >= 3) {
        return `stacks/${parts[1]}`;
    }
    return parts[0];
}
export function ensureDir(dirPath) {
    if (!existsSync(dirPath)) {
        mkdirSync(dirPath, { recursive: true });
    }
}
export function writePromptFile(filePath, content) {
    ensureDir(dirname(filePath));
    writeFileSync(filePath, content, 'utf-8');
}
//# sourceMappingURL=fs.js.map