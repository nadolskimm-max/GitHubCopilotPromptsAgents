import type { PromptFrontmatter } from '../types/index.js';
export declare class FrontmatterParseError extends Error {
    readonly filePath?: string | undefined;
    constructor(message: string, filePath?: string | undefined);
}
export declare function parseFrontmatter(raw: string, filePath?: string): {
    frontmatter: PromptFrontmatter;
    content: string;
};
export declare function serializeFrontmatter(frontmatter: PromptFrontmatter, content: string): string;
//# sourceMappingURL=frontmatter.d.ts.map