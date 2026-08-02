import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/mockData";
import type { ProductsResponse } from "@/types/catalog";

// GET /api/products
// A Next.js API route = server-side backend code. It never ships to the browser.
// This is the same "Next.js API routes" backend pattern Studio 1119 uses.
export async function GET() {
  const body: ProductsResponse = { products: PRODUCTS };
  return NextResponse.json(body);
}
