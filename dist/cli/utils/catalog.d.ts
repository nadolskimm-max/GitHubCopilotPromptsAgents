import type { CatalogData, CatalogEntry } from '../types/index.js';
export declare function loadCatalog(): CatalogData;
export declare function saveCatalog(data: CatalogData): void;
export declare function findInCatalog(catalog: CatalogData, query: string): CatalogEntry[];
export declare function getCatalogStats(catalog: CatalogData): {
    total: number;
    byCategory: Record<string, number>;
    byMode: Record<string, number>;
    byTool: Record<string, number>;
};
//# sourceMappingURL=catalog.d.ts.map