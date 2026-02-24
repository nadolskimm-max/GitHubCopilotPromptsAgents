import type { CatalogEntry, PromptMode } from '../types/index.js';
export declare const formatter: {
    header(text: string): string;
    promptRow(entry: CatalogEntry): string;
    error(message: string): string;
    success(message: string): string;
    warning(message: string): string;
    table(headers: string[], rows: string[][]): string;
    modeColor(mode: PromptMode): import("chalk").ChalkInstance;
    badge(text: string, color: "green" | "red" | "yellow" | "blue"): string;
};
//# sourceMappingURL=formatter.d.ts.map