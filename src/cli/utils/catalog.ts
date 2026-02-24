// Utilities for loading and saving the `catalog.json` file, searching catalog
// entries, and computing library statistics.

// `loadCatalog()` reads `catalog.json` synchronously and returns the parsed
// `CatalogData` object. If the file does not exist it returns an empty catalog
// with `prompts: []`.

// `saveCatalog(data)` writes the `CatalogData` object to disk using 2-space
// JSON formatting.

// `findInCatalog(catalog, query)` performs a case-insensitive partial match on
// `name`, `description`, and `category`, returning matching `CatalogEntry`s.

// `getCatalogStats(catalog)` returns counts grouped by category, mode, and tool.

// Load and save catalog.json, search catalog entries, and compute statistics.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { CATALOG_PATH } from './config.js';
import type { CatalogData, CatalogEntry } from '../types/index.js';

export function loadCatalog(): CatalogData {
  if (!existsSync(CATALOG_PATH)) {
    return { prompts: [] };
  }
  const raw = readFileSync(CATALOG_PATH, 'utf-8');
  return JSON.parse(raw) as CatalogData;
}

export function saveCatalog(data: CatalogData): void {
  writeFileSync(CATALOG_PATH, JSON.stringify(data, null, 2) + '\n', 'utf-8');
}

export function findInCatalog(catalog: CatalogData, query: string): CatalogEntry[] {
  const q = query.toLowerCase();
  return catalog.prompts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q),
  );
}

export function getCatalogStats(catalog: CatalogData) {
  const byCategory: Record<string, number> = {};
  const byMode: Record<string, number> = {};
  const byTool: Record<string, number> = {};

  for (const p of catalog.prompts) {
    byCategory[p.category] = (byCategory[p.category] || 0) + 1;
    byMode[p.mode] = (byMode[p.mode] || 0) + 1;
    for (const tool of p.tools) {
      byTool[tool] = (byTool[tool] || 0) + 1;
    }
  }

  return {
    total: catalog.prompts.length,
    byCategory,
    byMode,
    byTool,
  };
}
