import { resolve } from 'node:path';
import chalk from 'chalk';
import { PROMPTS_DIR } from '../utils/config.js';
import { serializeFrontmatter } from '../utils/frontmatter.js';
import { writePromptFile } from '../utils/fs.js';
import { loadCatalog, saveCatalog } from '../utils/catalog.js';
import { formatter } from '../utils/formatter.js';
import type { PromptMode, PromptTool } from '../types/index.js';

interface InitOptions {
  category?: string;
  mode?: PromptMode;
  tools?: string;
  noCatalog?: boolean;
}

export function initCommand(name: string, options: InitOptions = {}): void {
  const category = options.category || 'general';
  const mode = options.mode || 'agent';
  const tools: PromptTool[] = options.tools
    ? (options.tools.split(',').map((t) => t.trim()) as PromptTool[])
    : [];

  const slug = name.toLowerCase().replace(/\s+/g, '-');
  const fileName = `${slug}.prompt.md`;
  const filePath = resolve(PROMPTS_DIR, category, fileName);

  const displayName = name
    .split(/[-\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const content = serializeFrontmatter(
    { description: `TODO: Add description for ${displayName}`, mode, tools },
    `# ${displayName}

## Role
Describe the AI role for this prompt.

## Task
Describe the specific task to perform.

## Rules
- Rule 1
- Rule 2
- Rule 3

## Response format
Describe the expected response format.`,
  );

  writePromptFile(filePath, content);
  console.log(
    formatter.success(`Created ${chalk.bold(displayName)} at ${chalk.dim(filePath)}`),
  );

  if (!options.noCatalog) {
    const catalog = loadCatalog();
    const relPath = `${category}/${fileName}`;

    if (!catalog.prompts.find((p) => p.path === relPath)) {
      catalog.prompts.push({
        name: displayName,
        description: `TODO: Add description for ${displayName}`,
        category,
        path: relPath,
        mode,
        tools,
      });
      saveCatalog(catalog);
      console.log(formatter.success('Added to catalog.json'));
    }
  }
}
