import { NextRequest, NextResponse } from "next/server";
import { getCountryProducts, COUNTRIES } from "@/lib/products";

/** GET /api/products/countries?country=Nigeria */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const country = searchParams.get("country") || undefined;
    const data = getCountryProducts(country);

    return NextResponse.json({
      success: true,
      countries: [...COUNTRIES],
      count: data.length,
      data,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch country products";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}