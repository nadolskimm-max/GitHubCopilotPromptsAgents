export type PromptMode = 'agent' | 'ask' | 'edit';
export type PromptTool = 'codebase' | 'terminal' | 'browser' | 'mcp';
export interface PromptFrontmatter {
    description: string;
    mode: PromptMode;
    tools?: PromptTool[];
}
export interface PromptFile {
    path: string;
    name: string;
    category: string;
    frontmatter: PromptFrontmatter;
    content: string;
    stack?: string;
}
export interface ValidationResult {
    valid: boolean;
    errors: string[];
    warnings: string[];
}
export interface CatalogEntry {
    name: string;
    description: string;
    category: string;
    path: string;
    mode: PromptMode;
    tools: PromptTool[];
    stack?: string;
}
export interface CatalogData {
    prompts: CatalogEntry[];
    meta?: {
        version?: string;
        totalPrompts?: number;
        lastUpdated?: string;
    };
}
//# sourceMappingURL=prompt.d.ts.map