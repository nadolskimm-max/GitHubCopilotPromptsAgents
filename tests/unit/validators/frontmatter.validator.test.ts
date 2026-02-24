import { test, expect } from 'vitest';
import { validateFrontmatter } from '../../../src/cli/validators/frontmatter.validator.js';
import type {
  PromptFile,
  PromptMode,
  PromptTool,
} from '../../../src/cli/types/prompt.js';

test('valid frontmatter passes', () => {
  const prompt: PromptFile = {
    path: 'prompts/general/ok.prompt.md',
    name: 'Ok',
    category: 'general',
    content: ''.padEnd(200, 'x'),
    frontmatter: {
      description: 'A sufficiently long description.',
      mode: 'agent',
      tools: [],
    },
  };
  const res = validateFrontmatter(prompt);
  expect(res.valid).toBe(true);
  expect(res.errors).toHaveLength(0);
});

test('missing description and invalid mode/tools produce errors', () => {
  const prompt = {
    path: 'prompts/unknown/bad.prompt.md',
    name: 'Bad',
    category: 'unknown',
    content: 'x'.repeat(200),
    frontmatter: {
      description: '',
      mode: 'bogus' as unknown as PromptMode,
      tools: ['nope' as unknown as PromptTool],
    },
  } as PromptFile;

  const res = validateFrontmatter(prompt);
  expect(res.valid).toBe(false);
  expect(res.errors.some((e) => e.includes("Missing 'description'"))).toBe(true);
  expect(res.errors.some((e) => e.includes('Invalid mode'))).toBe(true);
  expect(res.errors.some((e) => e.includes('Invalid tool'))).toBe(true);
});

test('ask mode with tools emits a warning', () => {
  const prompt: PromptFile = {
    path: 'prompts/general/ask-with-tools.prompt.md',
    name: 'Ask',
    category: 'general',
    content: 'x'.repeat(200),
    frontmatter: {
      description: 'Good description here',
      mode: 'ask',
      tools: ['codebase'],
    },
  };
  const res = validateFrontmatter(prompt);
  expect(res.warnings.some((w) => w.includes('Mode "ask"'))).toBe(true);
});
