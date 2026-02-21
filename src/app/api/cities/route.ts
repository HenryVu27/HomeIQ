import { NextRequest, NextResponse } from "next/server";
import { loadAllCities, searchCities } from "@/lib/data/loaders/city-loader";
import type { CityData } from "@/lib/calc/types";

type CitySummary = Pick<
  CityData,
  "slug" | "name" | "state" | "medianHomePrice" | "medianRent" | "costOfLivingIndex"
>;

function toSummary(city: CityData): CitySummary {
  return {
    slug: city.slug,
    name: city.name,
    state: city.state,
    medianHomePrice: city.medianHomePrice,
    medianRent: city.medianRent,
    costOfLivingIndex: city.costOfLivingIndex,
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const q = searchParams.get("q");

    const cities = q ? searchCities(q) : loadAllCities();
    const summaries = cities.map(toSummary);

    return NextResponse.json(summaries, { status: 200 });
  } catch (error) {
    console.error("[GET /api/cities] Unexpected error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while loading cities" },
      { status: 500 }
    );
  }
}
