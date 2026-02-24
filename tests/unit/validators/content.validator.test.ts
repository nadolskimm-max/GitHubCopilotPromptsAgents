import { test, expect } from 'vitest';
import { validateContent } from '../../../src/cli/validators/content.validator.js';
import type { PromptFile } from '../../../src/cli/types/prompt.js';

test('duplicate H2 and placeholders trigger errors/warnings', () => {
  const content = [
    '# Title',
    '## Section',
    'Content',
    '## Section',
    '',
    'TODO: fill this',
  ].join('\n');
  const p: PromptFile = {
    path: 'prompts/general/bad-content.prompt.md',
    name: 'BadContent',
    category: 'general',
    frontmatter: { description: 'desc desc desc', mode: 'agent' },
    content,
  };
  const res = validateContent(p);
  expect(res.errors.some((e) => e.includes('Duplicate H2'))).toBe(true);
  expect(res.warnings.some((w) => w.includes('placeholder'))).toBe(true);
});

test('very little non-header content fails', () => {
  const content = ['# Title', '## One', '## Two'].join('\n');
  const p: PromptFile = {
    path: 'prompts/general/little.prompt.md',
    name: 'Little',
    category: 'general',
    frontmatter: { description: 'desc desc desc', mode: 'agent' },
    content,
  };
  const res = validateContent(p);
  expect(res.valid).toBe(false);
  expect(res.errors.some((e) => e.includes('Very little content'))).toBe(true);
});
