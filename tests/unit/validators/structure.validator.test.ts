import { test, expect } from 'vitest';
import { validateStructure } from '../../../src/cli/validators/structure.validator.js';
import type { PromptFile } from '../../../src/cli/types/prompt.js';

test('short content fails structure checks', () => {
  const p: PromptFile = {
    path: 'prompts/general/short.prompt.md',
    name: 'Short',
    category: 'general',
    frontmatter: { description: 'desc', mode: 'agent' },
    content: 'Too short',
  };
  const res = validateStructure(p);
  expect(res.valid).toBe(false);
  expect(res.errors.some((e) => e.includes('Content too short'))).toBe(true);
  expect(res.errors.some((e) => e.includes('Missing H1'))).toBe(true);
});

test('well-structured content passes with possible warnings', () => {
  const content = [
    '# Title',
    '',
    'Intro paragraph.'.repeat(10),
    '## Role',
    'role text',
    '## Task',
    'task text',
  ].join('\n\n');
  const p: PromptFile = {
    path: 'prompts/general/well.prompt.md',
    name: 'Well',
    category: 'general',
    frontmatter: { description: 'A good description long enough', mode: 'agent' },
    content: content.padEnd(200, 'x'),
  };
  const res = validateStructure(p);
  expect(res.valid).toBe(true);
});
