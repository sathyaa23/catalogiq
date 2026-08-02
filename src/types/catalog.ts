// Shared TypeScript types. Every component and API route imports from here,
// so the data shape is defined ONCE and the compiler enforces it everywhere.
// (This single-source-of-truth typing is a big part of why TypeScript is worth it.)

export type OptimizationStatus = "optimized" | "needs_work" | "unoptimized";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  features: string[];
  description: string;
  seoScore: number;          // 0-100
  status: OptimizationStatus;
  updatedAt: string;         // ISO date
}

// What the AI optimizer returns for a single product.
export interface SeoResult {
  seoTitle: string;          // <= 60 chars (Google truncation limit)
  metaDescription: string;   // <= 160 chars
  keywords: string[];
  openGraph: {
    title: string;
    description: string;
  };
  seoScore: number;          // recomputed after optimization
}

// Typed API response wrappers — the client knows exactly what it will receive.
export interface ProductsResponse {
  products: Product[];
}

export interface OptimizeResponse {
  productId: string;
  result: SeoResult;
}
