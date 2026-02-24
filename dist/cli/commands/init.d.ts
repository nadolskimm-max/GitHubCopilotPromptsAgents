import type { PromptMode } from '../types/index.js';
interface InitOptions {
    category?: string;
    mode?: PromptMode;
    tools?: string;
    noCatalog?: boolean;
}
export declare function initCommand(name: string, options?: InitOptions): void;
export {};
//# sourceMappingURL=init.d.ts.map