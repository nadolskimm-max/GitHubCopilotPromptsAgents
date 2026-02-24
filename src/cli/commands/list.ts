import { loadCatalog } from '../utils/catalog.js';
import { formatter } from '../utils/formatter.js';
import type { CatalogEntry } from '../types/index.js';

interface ListOptions {
  category?: string;
  mode?: string;
  json?: boolean;
}

export function listCommand(options: ListOptions = {}): void {
  const catalog = loadCatalog();
  let prompts = catalog.prompts;

  if (options.category) {
    const cat = options.category.toLowerCase();
    prompts = prompts.filter((p) => p.category.toLowerCase() === cat);
  }

  if (options.mode) {
    prompts = prompts.filter((p) => p.mode === options.mode);
  }

  if (options.json) {
    console.log(JSON.stringify(prompts, null, 2));
    return;
  }

  if (prompts.length === 0) {
    console.log(formatter.warning('No prompts found matching the criteria.'));
    return;
  }

  console.log(formatter.header('Prompt Library'));
  console.log('');

  for (const prompt of prompts) {
    console.log(formatter.promptRow(prompt));
  }

  console.log('');
  console.log(formatter.success(`${prompts.length} prompt(s) found`));
}
