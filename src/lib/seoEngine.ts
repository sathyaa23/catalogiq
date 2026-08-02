import type { Product, SeoResult } from "@/types/catalog";

// ---------------------------------------------------------------------------
// SEO OPTIMIZATION ENGINE
// ---------------------------------------------------------------------------
// This runs on the SERVER (called from the /api/optimize route), never in the
// browser. Right now it's a deterministic, rule-based generator so the app runs
// with zero API keys. It is written to mirror what a real LLM SEO tool produces:
// an SEO title, a meta description, keywords, and Open Graph content.
//
// TO MAKE IT "REAL AI": replace the body of generateSeo() with a call to an LLM
// (Google Vertex AI, Anthropic, OpenAI). The function signature and the SeoResult
// type stay identical, so nothing else in the app has to change. That clean seam
// is the point — the rest of the app doesn't care whether SEO comes from rules or
// a model.
// ---------------------------------------------------------------------------

const STOP_WORDS = new Set(["the", "a", "an", "and", "or", "with", "for", "of"]);

function titleCase(s: string): string {
  return s
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function truncate(s: string, max: number): string {
  if (s.length <= max) return s;
  return s.slice(0, max - 1).trimEnd() + "\u2026"; // add ellipsis
}

function extractKeywords(product: Product): string[] {
  const pool = [
    product.category,
    ...product.name.split(" "),
    ...product.features.flatMap((f) => f.split(" ")),
  ]
    .map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""))
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));

  // de-duplicate while preserving order
  const seen = new Set<string>();
  const unique = pool.filter((w) => (seen.has(w) ? false : (seen.add(w), true)));
  return unique.slice(0, 6);
}

// Score reflects real SEO signals: title length, description length, keyword
// presence, and whether Open Graph exists. Same idea a real audit tool uses.
export function scoreSeo(input: {
  title: string;
  description: string;
  keywords: string[];
  hasOpenGraph: boolean;
}): number {
  let score = 0;
  if (input.title.length >= 30 && input.title.length <= 60) score += 30;
  else if (input.title.length > 0) score += 15;

  if (input.description.length >= 120 && input.description.length <= 160) score += 30;
  else if (input.description.length > 0) score += 15;

  score += Math.min(input.keywords.length, 5) * 4; // up to 20
  if (input.hasOpenGraph) score += 20;

  return Math.min(score, 100);
}

export function generateSeo(product: Product): SeoResult {
  const keywords = extractKeywords(product);
  const brandCategory = titleCase(product.category);

  const seoTitle = truncate(
    `${titleCase(product.name)} | ${brandCategory} | Free Shipping`,
    60
  );

  const featureBlurb = product.features.slice(0, 2).join(", ");
  const metaDescription = truncate(
    `Shop ${product.name.toLowerCase()} in ${product.category.toLowerCase()}. ` +
      `${featureBlurb ? featureBlurb + ". " : ""}` +
      `Best price, fast delivery, and easy returns.`,
    160
  );

  const openGraph = {
    title: truncate(`${titleCase(product.name)} \u2014 ${brandCategory}`, 60),
    description: truncate(
      `Discover ${product.name.toLowerCase()}. ${featureBlurb}.`,
      120
    ),
  };

  const seoScore = scoreSeo({
    title: seoTitle,
    description: metaDescription,
    keywords,
    hasOpenGraph: true,
  });

  return { seoTitle, metaDescription, keywords, openGraph, seoScore };
}
