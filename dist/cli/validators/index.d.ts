export { validateFrontmatter } from './frontmatter.validator.js';
export { validateStructure } from './structure.validator.js';
export { validateNaming } from './naming.validator.js';
export { validateContent } from './content.validator.js';
import type { PromptFile, ValidationResult } from '../types/index.js';
export declare function validateAll(prompt: PromptFile, filePath: string): ValidationResult;
//# sourceMappingURL=index.d.ts.map