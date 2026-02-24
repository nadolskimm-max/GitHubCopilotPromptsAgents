// Validates prompt content quality: empty sections, duplicate H2s, placeholder text, and length checks.
import type { PromptFile, ValidationResult } from '../types/index.js';

export function validateContent(prompt: PromptFile): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const content = prompt.content;
  const lines = content.split('\n');

  // Empty sections: H2 immediately followed by H2
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i].startsWith('## ') && lines[i + 1].startsWith('## ')) {
      warnings.push(
        `Empty section: "${lines[i].slice(3)}" has no content before next section`,
      );
    }
  }

  // Duplicate H2 headers
  const h2Titles = lines
    .filter((l) => l.startsWith('## '))
    .map((l) => l.slice(3).trim().toLowerCase());
  const seen = new Set<string>();
  for (const title of h2Titles) {
    if (seen.has(title)) {
      errors.push(`Duplicate H2 section: "${title}"`);
    }
    seen.add(title);
  }

  // Placeholder text
  const placeholders = ['TODO:', 'FIXME:', 'PLACEHOLDER', 'Lorem ipsum'];
  for (const ph of placeholders) {
    if (content.includes(ph)) {
      warnings.push(`Contains placeholder text: "${ph}"`);
    }
  }

  // Very long prompt
  if (lines.length > 500) {
    warnings.push(`Very long prompt (${lines.length} lines). Consider splitting.`);
  }

  // Little content besides headings
  const nonHeaderLines = lines.filter((l) => l.trim() !== '' && !l.startsWith('#'));
  if (nonHeaderLines.length < 5) {
    errors.push('Very little content besides headings. Add descriptive text.');
  }

  return { valid: errors.length === 0, errors, warnings };
}
