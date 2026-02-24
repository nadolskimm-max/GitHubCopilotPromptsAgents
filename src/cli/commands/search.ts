/**
 * `search` command: search the catalog by query across name, description, category and tags.
 */
import { loadCatalog, findInCatalog } from '../utils/catalog.js';
import { formatter } from '../utils/formatter.js';

interface SearchOptions {
  json?: boolean;
  limit?: number;
}

export function searchCommand(query: string, options: SearchOptions = {}): void {
  const catalog = loadCatalog();
  const results = findInCatalog(catalog, query);
  const limit = options.limit || 20;
  const limited = results.slice(0, limit);

  if (options.json) {
    console.log(JSON.stringify(limited, null, 2));
    return;
  }

  if (results.length === 0) {
    console.log(formatter.warning(`No prompts found for "${query}".`));
    return;
  }

  console.log(formatter.header(`Search: "${query}"`));
  console.log('');

  for (const prompt of limited) {
    console.log(formatter.promptRow(prompt));
  }

  console.log('');

  if (results.length > limit) {
    console.log(
      formatter.warning(
        `Showing ${limit} of ${results.length} results. Use --limit to see more.`,
      ),
    );
  } else {
    console.log(formatter.success(`${results.length} result(s)`));
  }
}
