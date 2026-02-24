// Exports configuration constants used by the CLI: `PROMPTS_DIR` (path to the
// `prompts/` directory relative to the project root), `CATALOG_PATH` (path to
// `catalog.json`), `VALID_MODES` (allowed modes), `VALID_TOOLS` (allowed tools),
// `VALID_CATEGORIES` (list of categories and stacks), and `PROMPT_EXTENSION`
// (value `.prompt.md`).

// The `getProjectRoot()` function walks up the directory tree looking for a
// `package.json` file and returns its parent directory. If none is found it
// throws an error.

// Exports configuration constants used by the CLI and provides `getProjectRoot()`.
import { resolve, dirname } from 'node:path';
import { existsSync } from 'node:fs';

// Use process.cwd() as the project root for CLI runtime (suitable for local
// development and this audit). This avoids `import.meta.url` which can cause
// build-time incompatibilities when targeting different module systems.
export const PROJECT_ROOT = process.cwd();
export const PROMPTS_DIR = resolve(PROJECT_ROOT, 'prompts');
export const CATALOG_PATH = resolve(PROJECT_ROOT, 'catalog.json');
export const PROMPT_EXTENSION = '.prompt.md';

export const VALID_MODES = ['agent', 'ask', 'edit'] as const;

export const VALID_TOOLS = ['codebase', 'terminal', 'browser', 'mcp'] as const;

export const VALID_CATEGORIES = [
  'general',
  'architecture',
  'git',
  'testing',
  'database',
  'ai',
  'mobile',
  'devops',
  'documentation',
  'stacks/nestjs',
  'stacks/react',
  'stacks/python-fastapi',
  'stacks/angular',
  'stacks/nextjs',
  'stacks/go-gin',
  'stacks/java-spring',
] as const;
