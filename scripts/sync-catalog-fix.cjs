#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PROMPTS_DIR = path.resolve(ROOT, 'prompts');
const CATALOG_PATH = path.resolve(ROOT, 'catalog.json');

function walk(dir) {
  const results = [];
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) results.push(...walk(p));
    else if (stat.isFile() && p.endsWith('.prompt.md')) results.push(p);
  }
  return results;
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---/);
  const fm = { description: '', mode: '', tools: [] };
  if (!m) return { frontmatter: fm };
  const yaml = m[1];
  const desc = yaml.match(/description:\s*["']([\s\S]*?)["']/);
  if (desc) fm.description = desc[1].trim();
  const mode = yaml.match(/mode:\s*["']?(\w+)["']?/);
  if (mode) fm.mode = mode[1].trim();
  const tools = yaml.match(/tools:\s*\[([^\]]*)\]/m);
  if (tools) {
    fm.tools = tools[1]
      .split(',')
      .map((s) => s.replace(/[\'"\s]/g, '').trim())
      .filter(Boolean);
  }
  return { frontmatter: fm };
}

function nameFromFilename(filename) {
  const stem = path.basename(filename).replace('.prompt.md', '');
  return stem
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function categoryFromRel(rel) {
  const parts = rel.split(/\\|\//);
  if (parts[0] === 'stacks' && parts.length >= 2) return `stacks/${parts[1]}`;
  return parts[0] || 'general';
}

function relFromAbs(abs) {
  return path.relative(PROMPTS_DIR, abs).replace(/\\/g, '/');
}

function loadCatalog() {
  if (!fs.existsSync(CATALOG_PATH)) return { prompts: [], meta: {} };
  return JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
}

function saveCatalog(catalog) {
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
}

const files = walk(PROMPTS_DIR).sort();
const relFiles = new Set(files.map(relFromAbs));

const catalog = loadCatalog();
catalog.prompts = catalog.prompts || [];
const catalogPaths = new Set(catalog.prompts.map((p) => p.path));

let issues = 0;

for (const abs of files) {
  const rel = relFromAbs(abs);
  if (!catalogPaths.has(rel)) {
    console.log(`Missing in catalog: ${rel}`);
    issues++;
    const raw = fs.readFileSync(abs, 'utf8');
    const { frontmatter } = parseFrontmatter(raw);
    const entry = {
      name: nameFromFilename(rel),
      description: frontmatter.description || '',
      category: categoryFromRel(rel),
      path: rel,
      mode: frontmatter.mode || 'agent',
      tools: frontmatter.tools || [],
    };
    catalog.prompts.push(entry);
  }
}

for (const p of [...catalog.prompts]) {
  if (!relFiles.has(p.path)) {
    console.log(`Orphaned catalog entry: ${p.path}`);
    issues++;
    // leave removal to --fix
  }
}

const fix = process.argv.includes('--fix');
if (fix) {
  // Remove orphaned entries
  catalog.prompts = catalog.prompts.filter((p) => relFiles.has(p.path));
  catalog.prompts.sort((a, b) => a.path.localeCompare(b.path));
  catalog.meta = catalog.meta || {};
  catalog.meta.totalPrompts = catalog.prompts.length;
  catalog.meta.lastUpdated = new Date().toISOString();
  saveCatalog(catalog);
  console.log(`\n✅ Fixed ${issues} issue(s)`);
  process.exit(0);
} else {
  if (issues > 0) {
    console.log(`\n❌ Found ${issues} issue(s). Run with --fix to resolve.`);
    process.exit(1);
  } else {
    console.log('✅ Catalog is in sync');
    process.exit(0);
  }
}
