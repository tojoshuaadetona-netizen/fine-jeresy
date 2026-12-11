import { NextRequest, NextResponse } from "next/server";
import { getClubProducts, LEAGUES } from "@/lib/products";

/** GET /api/products/clubs?league=premier-league&club=Liverpool */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const league = searchParams.get("league") || undefined;
    const club = searchParams.get("club") || undefined;
    const data = getClubProducts({ league, club });

    return NextResponse.json({
      success: true,
      leagues: LEAGUES.map((l) => ({
        id: l.id,
        name: l.name,
        country: l.country,
        clubs: l.clubs,
      })),
      count: data.length,
      data,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch club products";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}