/**
 * `diff` command: show git changes in prompt files relative to a ref (default: HEAD).
 */
import { execSync } from 'node:child_process';
import chalk from 'chalk';
import { formatter } from '../utils/formatter.js';
import { PROJECT_ROOT } from '../utils/config.js';

interface DiffOptions {
  ref?: string;
  stat?: boolean;
}

export function diffCommand(options: DiffOptions = {}): void {
  const ref = options.ref || 'HEAD';
  const statFlag = options.stat ? '--stat' : '';

  try {
    const cmd = `git diff ${ref} ${statFlag} -- prompts/`;
    const output = execSync(cmd, {
      cwd: PROJECT_ROOT,
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024,
    });

    if (!output.trim()) {
      console.log(formatter.success('No changes in prompts.'));
      return;
    }

    console.log(formatter.header(`Prompt changes vs ${ref}`));
    console.log('');
    console.log(output);
  } catch (error) {
    const err = error as Error & { status?: number };
    if (err.status === 129) {
      console.log(formatter.error('Not a git repository.'));
    } else {
      console.log(formatter.error(`Git error: ${err.message}`));
    }
    process.exit(1);
  }
}
