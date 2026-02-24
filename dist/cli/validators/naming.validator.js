// Validates filename conventions and location: extension, kebab-case, and category placement.
import { basename } from 'node:path';
import { PROMPT_EXTENSION, VALID_CATEGORIES } from '../utils/config.js';
import { extractCategoryFromPath } from '../utils/fs.js';
const KEBAB_CASE_REGEX = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
export function validateNaming(filePath) {
    const errors = [];
    const warnings = [];
    const fileName = basename(filePath);
    // Extension
    if (!fileName.endsWith(PROMPT_EXTENSION)) {
        errors.push(`File must end with "${PROMPT_EXTENSION}", got "${fileName}"`);
    }
    // Kebab-case
    const stem = fileName.replace(PROMPT_EXTENSION, '');
    if (!KEBAB_CASE_REGEX.test(stem)) {
        errors.push(`Filename "${stem}" is not valid kebab-case. Expected pattern: lowercase-words-separated-by-hyphens`);
    }
    // Category
    const category = extractCategoryFromPath(filePath);
    if (!VALID_CATEGORIES.includes(category)) {
        errors.push(`Invalid category "${category}". Must be one of: ${[...VALID_CATEGORIES].join(', ')}`);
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
//# sourceMappingURL=naming.validator.js.map