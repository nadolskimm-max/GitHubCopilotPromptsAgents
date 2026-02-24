// Validates filename conventions and location: extension, kebab-case, and category placement.
import { basename, relative } from 'node:path';
import { PROMPTS_DIR, PROMPT_EXTENSION, VALID_CATEGORIES } from '../utils/config.js';
import { extractCategoryFromPath } from '../utils/fs.js';
import type { ValidationResult } from '../types/index.js';

const KEBAB_CASE_REGEX = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

export function validateNaming(filePath: string): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const fileName = basename(filePath);

  // Extension
  if (!fileName.endsWith(PROMPT_EXTENSION)) {
    errors.push(`File must end with "${PROMPT_EXTENSION}", got "${fileName}"`);
  }

  // Kebab-case
  const stem = fileName.replace(PROMPT_EXTENSION, '');
  if (!KEBAB_CASE_REGEX.test(stem)) {
    errors.push(
      `Filename "${stem}" is not valid kebab-case. Expected pattern: lowercase-words-separated-by-hyphens`,
    );
  }

  // Category
  const category = extractCategoryFromPath(filePath);
  if (!(VALID_CATEGORIES as readonly string[]).includes(category)) {
    errors.push(
      `Invalid category "${category}". Must be one of: ${[...VALID_CATEGORIES].join(', ')}`,
    );
  }

  // Name length
  if (stem.length > 50) {
    warnings.push(`Filename is long (${stem.length} chars). Consider shortening.`);
  }

  if (stem.length < 3) {
    warnings.push('Filename is very short. Consider a more descriptive name.');
  }

  return { valid: errors.length === 0, errors, warnings };
}
