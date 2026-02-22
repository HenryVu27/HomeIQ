import { NextRequest, NextResponse } from "next/server";
import { compareStore } from "../create/route";
import type { FullAnalysisResult } from "@/lib/calc/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, analysisData } = body as {
      code: string;
      analysisData: FullAnalysisResult;
    };

    if (!code || typeof code !== "string") {
      return NextResponse.json(
        { error: "code is required" },
        { status: 400 }
      );
    }

    if (!analysisData) {
      return NextResponse.json(
        { error: "analysisData is required" },
        { status: 400 }
      );
    }

    const normalizedCode = code.trim().toUpperCase();
    const entry = compareStore.get(normalizedCode);

    if (!entry) {
      return NextResponse.json(
        { error: "Comparison not found" },
        { status: 404 }
      );
    }

    if (entry.joinerAnalysis !== null) {
      return NextResponse.json(
        { error: "Comparison already has two participants" },
        { status: 409 }
      );
    }

    // Store the joiner's analysis
    // TODO: In production, update the Supabase `comparisons` row where code = normalizedCode,
    //       setting joiner_analysis = analysisData
    entry.joinerAnalysis = analysisData;
    compareStore.set(normalizedCode, entry);

    return NextResponse.json({
      success: true,
      compareUrl: `/compare/${normalizedCode}`,
    });
  } catch (error) {
    console.error("[compare/join] Error:", error);
    return NextResponse.json(
      { error: "Failed to join comparison" },
      { status: 500 }
    );
  }
}
