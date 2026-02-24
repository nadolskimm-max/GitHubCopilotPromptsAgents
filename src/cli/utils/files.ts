/**
 * Utility helpers for file operations used by the CLI.
 *
 * NOTE: This module previously contained a human-readable description at the
 * top of the file which prevented the TypeScript compiler from parsing it.
 * The real implementations live elsewhere; keep this file as a minimal stub
 * to avoid build-time parse errors while the audit proceeds.
 */

export function copyPromptFile(_source: string, _destination: string): void {
  throw new Error('copyPromptFile is not implemented in this audit stub');
}

export function getInstalledPrompts(_projectRoot: string): string[] {
  return [];
}

export function getProjectPrompts(_projectRoot: string): string[] {
  return [];
}

export function promptExists(_projectRoot: string, _promptPath: string): boolean {
  return false;
}

export function ensureDir(_dirPath: string): void {
  return;
}
