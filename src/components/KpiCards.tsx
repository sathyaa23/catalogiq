import type { Product } from "@/types/catalog";

// A pure presentational component: it takes typed data via props and renders.
// No state, no side effects — easy to reason about and reuse.
function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">{value}</p>
      {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
    </div>
  );
}

export default function KpiCards({ products }: { products: Product[] }) {
  const total = products.length;
  const optimized = products.filter((p) => p.status === "optimized").length;
  const avgScore = total
    ? Math.round(products.reduce((sum, p) => sum + p.seoScore, 0) / total)
    : 0;
  const coverage = total ? Math.round((optimized / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Products" value={String(total)} />
      <StatCard label="Optimized" value={String(optimized)} sub={`${coverage}% coverage`} />
      <StatCard label="Avg SEO Score" value={`${avgScore}/100`} />
      <StatCard
        label="Needs Attention"
        value={String(products.filter((p) => p.status !== "optimized").length)}
        sub="unoptimized or needs work"
      />
    </div>
  );
}
