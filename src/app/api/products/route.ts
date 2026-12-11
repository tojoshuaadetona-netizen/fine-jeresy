import { NextRequest, NextResponse } from "next/server";
import { getAllProducts, searchProducts } from "@/lib/products";

/** GET /api/products?type=country|club&q=&category=men|women */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const q = searchParams.get("q");
    const category = searchParams.get("category");

    let products = q ? searchProducts(q) : getAllProducts();

    if (type === "country" || type === "club") {
      products = products.filter((p) => p.type === type);
    }
    if (category === "men" || category === "women") {
      products = products.filter((p) => p.category === category);
    }

    return NextResponse.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch products";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}