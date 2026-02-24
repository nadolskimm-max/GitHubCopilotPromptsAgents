import { test, expect } from 'vitest';
import path from 'node:path';
import { validateNaming } from '../../../src/cli/validators/naming.validator.js';

test('valid filename passes', () => {
  const p = path.resolve(process.cwd(), 'prompts', 'general', 'some-prompt.prompt.md');
  const res = validateNaming(p);
  expect(res.valid).toBe(true);
});

test('invalid extension and kebab-case detected', () => {
  const p = path.resolve(process.cwd(), 'prompts', 'general', 'BadName.md');
  const res = validateNaming(p);
  expect(res.valid).toBe(false);
  expect(res.errors.some((e) => e.includes('must end with'))).toBe(true);
  expect(res.errors.some((e) => e.includes('not valid kebab-case'))).toBe(true);
});

test('unknown category produces error', () => {
  const p = path.resolve(process.cwd(), 'prompts', 'unknown-cat', 'ok-name.prompt.md');
  const res = validateNaming(p);
  expect(res.valid).toBe(false);
  expect(res.errors.some((e) => e.includes('Invalid category'))).toBe(true);
});
