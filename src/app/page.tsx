"use client";

import { useEffect, useState } from "react";
import type { Product, ProductsResponse } from "@/types/catalog";
import KpiCards from "@/components/KpiCards";
import ScoreChart from "@/components/ScoreChart";
import ProductTable from "@/components/ProductTable";
import OptimizeDrawer from "@/components/OptimizeDrawer";

// The dashboard page. It fetches the catalog once on mount, then composes the
// KPI cards, chart, table, and the optimize drawer. This "container that owns
// data + state, passing typed props down to presentational children" is the
// core React pattern the whole app is built on.
export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/products");
        const data: ProductsResponse = await res.json();
        setProducts(data.products);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold text-slate-900">CatalogIQ</h1>
          <p className="text-sm text-slate-500">
            AI-powered SEO optimization for e-commerce product catalogs
          </p>
        </header>

        {loading ? (
          <p className="text-slate-400">Loading catalog...</p>
        ) : (
          <>
            <KpiCards products={products} />
            <ScoreChart products={products} />
            <ProductTable products={products} onOptimize={setSelected} />
          </>
        )}
      </div>

      <OptimizeDrawer product={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
