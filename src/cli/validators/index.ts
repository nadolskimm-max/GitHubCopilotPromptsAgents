// Validator barrel: re-exports all validators and provides `validateAll` which
// runs each validator for a `PromptFile` and merges their results into a single `ValidationResult`.

export { validateFrontmatter } from './frontmatter.validator.js';
export { validateStructure } from './structure.validator.js';
export { validateNaming } from './naming.validator.js';
export { validateContent } from './content.validator.js';

import { validateFrontmatter } from './frontmatter.validator.js';
import { validateStructure } from './structure.validator.js';
import { validateNaming } from './naming.validator.js';
import { validateContent } from './content.validator.js';
import type { PromptFile, ValidationResult } from '../types/index.js';

export function validateAll(prompt: PromptFile, filePath: string): ValidationResult {
  const results = [
    validateFrontmatter(prompt),
    validateStructure(prompt),
    validateNaming(filePath),
    validateContent(prompt),
  ];

  return {
    valid: results.every((r) => r.valid),
    errors: results.flatMap((r) => r.errors),
    warnings: results.flatMap((r) => r.warnings),
  };
}
