import type { PromptFile } from '../types/index.js';
export declare function findPromptFiles(): string[];
export declare function readPromptFile(filePath: string): PromptFile;
export declare function extractNameFromFilename(filename: string): string;
export declare function extractCategoryFromPath(filePath: string): string;
export declare function ensureDir(dirPath: string): void;
export declare function writePromptFile(filePath: string, content: string): void;
//# sourceMappingURL=fs.d.ts.map