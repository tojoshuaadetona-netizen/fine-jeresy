import { NextResponse } from "next/server";
import { LEAGUES } from "@/lib/products";

/** GET /api/leagues */
export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      count: LEAGUES.length,
      data: LEAGUES.map((l) => ({
        id: l.id,
        name: l.name,
        country: l.country,
        clubs: l.clubs,
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch leagues";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}