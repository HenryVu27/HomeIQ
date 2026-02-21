import { NextRequest, NextResponse } from "next/server";
import { loadCityData } from "@/lib/data/loaders/city-loader";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const city = loadCityData(slug);

    if (!city) {
      return NextResponse.json(
        { error: "City not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(city, { status: 200 });
  } catch (error) {
    console.error("[GET /api/cities/[slug]] Unexpected error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while loading city data" },
      { status: 500 }
    );
  }
}
