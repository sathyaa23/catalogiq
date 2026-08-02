"use client";

import { useEffect, useState } from "react";
import type { Product, SeoResult, OptimizeResponse } from "@/types/catalog";

interface Props {
  product: Product | null; // null = drawer closed
  onClose: () => void;
}

// This component owns the async "call the AI optimizer" workflow: loading state,
// error state, and the typed result. It fetches from our /api/optimize route.
export default function OptimizeDrawer({ product, onClose }: Props) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SeoResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Re-run whenever a new product is selected.
  useEffect(() => {
    if (!product) return;
    let cancelled = false;

    async function run() {
      setLoading(true);
      setError(null);
      setResult(null);
      try {
        const res = await fetch("/api/optimize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: product!.id }),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data: OptimizeResponse = await res.json();
        if (!cancelled) setResult(data.result);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    // cleanup guards against setting state after the drawer changed/closed
    return () => {
      cancelled = true;
    };
  }, [product]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      {/* backdrop */}
      <div className="flex-1 bg-black/30" onClick={onClose} />
      {/* panel */}
      <aside className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              AI SEO Optimization
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">{product.name}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            Close
          </button>
        </div>

        {loading && (
          <div className="mt-10 flex flex-col items-center gap-3 text-slate-500">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-800" />
            <p className="text-sm">Generating optimized SEO content...</p>
          </div>
        )}

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
        )}

        {result && (
          <div className="mt-6 space-y-5">
            <Field label={`SEO Title (${result.seoTitle.length}/60)`}>
              {result.seoTitle}
            </Field>
            <Field label={`Meta Description (${result.metaDescription.length}/160)`}>
              {result.metaDescription}
            </Field>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Keywords
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {result.keywords.map((k) => (
                  <span
                    key={k}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
            <Field label="Open Graph Title">{result.openGraph.title}</Field>
            <Field label="Open Graph Description">{result.openGraph.description}</Field>

            <div className="rounded-lg bg-green-50 p-4">
              <p className="text-sm text-green-700">
                Projected SEO score:{" "}
                <span className="font-semibold">{result.seoScore}/100</span> (was{" "}
                {product.seoScore})
              </p>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
        {children}
      </p>
    </div>
  );
}
