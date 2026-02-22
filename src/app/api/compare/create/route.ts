import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import type { FullAnalysisResult } from "@/lib/calc/types";

interface ComparisonEntry {
  code: string;
  creatorAnalysis: FullAnalysisResult;
  joinerAnalysis: FullAnalysisResult | null;
  createdAt: Date;
}

// In-memory store for development.
// TODO: Replace with Supabase `comparisons` table in production.
// Schema: id (uuid), code (text unique), creator_analysis (jsonb),
//         joiner_analysis (jsonb nullable), created_at (timestamptz)
export const compareStore = new Map<string, ComparisonEntry>();

function generateCode(): string {
  // nanoid uses URL-safe characters by default; we want uppercase alphanumeric only.
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length: 6 }, () =>
    alphabet[Math.floor(Math.random() * alphabet.length)]
  ).join("");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { analysisId, userId } = body as {
      analysisId?: string;
      userId?: string;
      analysisData: FullAnalysisResult;
    };

    // analysisData is required to create a comparison
    const { analysisData } = body as { analysisData: FullAnalysisResult };

    if (!analysisData) {
      return NextResponse.json(
        { error: "analysisData is required" },
        { status: 400 }
      );
    }

    // Generate a unique 6-character code, retrying on collision (extremely rare)
    let code = generateCode();
    let attempts = 0;
    while (compareStore.has(code) && attempts < 10) {
      code = generateCode();
      attempts++;
    }

    const entry: ComparisonEntry = {
      code,
      creatorAnalysis: analysisData,
      joinerAnalysis: null,
      createdAt: new Date(),
    };

    compareStore.set(code, entry);

    // Optionally log which user/analysis created it (for future Supabase linkage)
    if (analysisId || userId) {
      // TODO: Store analysisId and userId alongside the comparison in Supabase
      void analysisId;
      void userId;
    }

    return NextResponse.json({
      code,
      compareUrl: `/compare/${code}`,
    });
  } catch (error) {
    console.error("[compare/create] Error:", error);
    return NextResponse.json(
      { error: "Failed to create comparison" },
      { status: 500 }
    );
  }
}
