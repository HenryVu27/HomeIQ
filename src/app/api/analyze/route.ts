import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { runFullAnalysis } from "@/lib/calc";
import { loadCityData } from "@/lib/data/loaders/city-loader";
import { buildMarketAssumptions } from "@/lib/data/loaders/assumptions-loader";
import { incomeSchema, savingsSchema, debtsSchema } from "@/lib/utils/validators";

const financialProfileSchema = incomeSchema.merge(savingsSchema).merge(debtsSchema);

const analyzeRequestSchema = z.object({
  profile: financialProfileSchema,
  cityIds: z.array(z.string().min(1)).min(1).max(5),
});

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }

  const parsed = analyzeRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { profile, cityIds } = parsed.data;

  try {
    const cities = cityIds
      .map((slug) => loadCityData(slug))
      .filter((city) => city !== null);

    if (cities.length === 0) {
      return NextResponse.json(
        { error: "No valid cities found for the provided cityIds" },
        { status: 400 }
      );
    }

    const assumptions = buildMarketAssumptions();
    const result = runFullAnalysis(profile, cities, assumptions);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("[POST /api/analyze] Unexpected error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while running analysis" },
      { status: 500 }
    );
  }
}
