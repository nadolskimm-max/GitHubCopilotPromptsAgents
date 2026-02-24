import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

const CLI = resolve(__dirname, '../../src/cli/index.ts');
const TSX_CLI = resolve(__dirname, '../../node_modules/tsx/dist/cli.mjs');

const run = (args: string[]) =>
  execFileSync(process.execPath, [TSX_CLI, CLI, ...args], {
    encoding: 'utf-8',
    timeout: 60000,
    cwd: resolve(__dirname, '../..'),
    env: { ...process.env, NO_COLOR: '1' },
  });

describe('CLI E2E', () => {
  it('list command should output prompts', () => {
    const output = run(['list']);
    expect(output).toContain('Prompt Library');
    expect(output.length).toBeGreaterThan(100);
  });

  it('list --json should return valid JSON', () => {
    const output = run(['list', '--json']);
    const parsed = JSON.parse(output);
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed.length).toBeGreaterThan(0);
  });

  it('search should find matching prompts', () => {
    const output = run(['search', 'review']);
    expect(output.toLowerCase()).toContain('review');
  });

  it('search with no matches should show warning', () => {
    const output = run(['search', 'xyznonexistent123']);
    expect(output).toContain('No prompts found');
  });

  it('validate should pass for all prompts', () => {
    const output = run(['validate']);
    expect(output).toContain('valid');
  });

  it('stats should show total count', () => {
    const output = run(['stats']);
    expect(output).toContain('Total prompts');
  });

  it('stats --json should return structured data', () => {
    const output = run(['stats', '--json']);
    const parsed = JSON.parse(output);
    expect(parsed).toHaveProperty('total');
    expect(parsed).toHaveProperty('byCategory');
    expect(parsed).toHaveProperty('byMode');
    expect(parsed.total).toBeGreaterThan(0);
  });
});
