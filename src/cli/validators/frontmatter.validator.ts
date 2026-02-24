// Validates YAML frontmatter for a prompt: description, mode, and tools.
import { VALID_MODES, VALID_TOOLS } from '../utils/config.js';
import type { PromptFile, ValidationResult } from '../types/index.js';

export function validateFrontmatter(prompt: PromptFile): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const fm = prompt.frontmatter;

  // description
  if (!fm.description) {
    errors.push("Missing 'description' in frontmatter");
  } else if (fm.description.length < 10) {
    errors.push(`Description too short (${fm.description.length} chars, min 10)`);
  } else if (fm.description.length > 200) {
    warnings.push(
      `Description is long (${fm.description.length} chars, recommended max 200)`,
    );
  }

  // mode
  if (!fm.mode) {
    errors.push("Missing 'mode' in frontmatter");
  } else if (!(VALID_MODES as readonly string[]).includes(fm.mode)) {
    errors.push(`Invalid mode "${fm.mode}". Must be one of: ${VALID_MODES.join(', ')}`);
  }

  // tools
  if (fm.tools && fm.tools.length > 0) {
    for (const tool of fm.tools) {
      if (!(VALID_TOOLS as readonly string[]).includes(tool)) {
        errors.push(`Invalid tool "${tool}". Must be one of: ${VALID_TOOLS.join(', ')}`);
      }
    }
  }

  // mode-specific warnings
  if (fm.mode === 'ask' && fm.tools && fm.tools.length > 0) {
    warnings.push(
      'Mode "ask" typically has no tools. Consider removing tools or using "agent" mode.',
    );
  }

  return { valid: errors.length === 0, errors, warnings };
}
