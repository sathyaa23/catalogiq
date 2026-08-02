"use client";

import { useMemo, useState } from "react";
import type { Product, OptimizationStatus } from "@/types/catalog";

const STATUS_STYLES: Record<OptimizationStatus, string> = {
  optimized: "bg-green-100 text-green-700",
  needs_work: "bg-amber-100 text-amber-700",
  unoptimized: "bg-red-100 text-red-700",
};

const STATUS_LABEL: Record<OptimizationStatus, string> = {
  optimized: "Optimized",
  needs_work: "Needs work",
  unoptimized: "Unoptimized",
};

interface Props {
  products: Product[];
  onOptimize: (product: Product) => void;
}

export default function ProductTable({ products, onOptimize }: Props) {
  const [query, setQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  // useMemo recomputes the filtered/sorted list only when its inputs change,
  // instead of on every render. Good habit once lists get large.
  const rows = useMemo(() => {
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    );
    return [...filtered].sort((a, b) =>
      sortAsc ? a.seoScore - b.seoScore : b.seoScore - a.seoScore
    );
  }, [products, query, sortAsc]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-4">
        <h2 className="text-sm font-semibold text-slate-700">Product Catalog</h2>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products or category..."
          className="w-64 rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-slate-400"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th
                className="cursor-pointer select-none px-4 py-3"
                onClick={() => setSortAsc((s) => !s)}
              >
                SEO Score {sortAsc ? "\u2191" : "\u2193"}
              </th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-800">{p.name}</td>
                <td className="px-4 py-3 text-slate-500">{p.category}</td>
                <td className="px-4 py-3 text-slate-500">${p.price.toFixed(2)}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">{p.seoScore}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[p.status]}`}
                  >
                    {STATUS_LABEL[p.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onOptimize(p)}
                    className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                  >
                    Optimize
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                  No products match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
