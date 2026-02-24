/**
 * Utility helpers for file operations used by the CLI.
 *
 * NOTE: This module previously contained a human-readable description at the
 * top of the file which prevented the TypeScript compiler from parsing it.
 * The real implementations live elsewhere; keep this file as a minimal stub
 * to avoid build-time parse errors while the audit proceeds.
 */
export declare function copyPromptFile(_source: string, _destination: string): void;
export declare function getInstalledPrompts(_projectRoot: string): string[];
export declare function getProjectPrompts(_projectRoot: string): string[];
export declare function promptExists(_projectRoot: string, _promptPath: string): boolean;
export declare function ensureDir(_dirPath: string): void;
//# sourceMappingURL=files.d.ts.map