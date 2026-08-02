import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/mockData";
import { generateSeo } from "@/lib/seoEngine";
import type { OptimizeResponse } from "@/types/catalog";

// POST /api/optimize   body: { productId: string }
// Looks up the product, runs the SEO engine on the server, returns typed SEO
// content. This is where a real Vertex AI / LLM call would live in production.
export async function POST(request: Request) {
  let productId: string | undefined;

  try {
    const body = await request.json();
    productId = body?.productId;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!productId) {
    return NextResponse.json({ error: "productId is required" }, { status: 400 });
  }

  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  // Simulate model latency so the loading state is visible in the UI.
  await new Promise((r) => setTimeout(r, 600));

  const result = generateSeo(product);
  const response: OptimizeResponse = { productId, result };
  return NextResponse.json(response);
}
