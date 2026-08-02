"use client";
// "use client" tells Next.js this component runs in the browser. Recharts draws
// to the DOM, so it must be a client component. Studio 1119 lists Recharts by
// name in their stack — this is the same charting library.

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { Product } from "@/types/catalog";

function scoreColor(score: number): string {
  if (score >= 70) return "#16a34a"; // green
  if (score >= 40) return "#f59e0b"; // amber
  return "#dc2626"; // red
}

export default function ScoreChart({ products }: { products: Product[] }) {
  // Shape the data for the chart. Short labels keep the axis readable.
  const data = products.map((p) => ({
    name: p.name.split(" ").slice(0, 2).join(" "),
    score: p.seoScore,
  }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-semibold text-slate-700">
        SEO Score by Product
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 4, left: -16 }}>
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#64748b" }}
            interval={0}
            angle={-20}
            textAnchor="end"
            height={60}
          />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
          <Tooltip cursor={{ fill: "rgba(148,163,184,0.1)" }} />
          <Bar dataKey="score" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={scoreColor(entry.score)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
