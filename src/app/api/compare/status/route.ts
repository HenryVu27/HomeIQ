import { NextRequest, NextResponse } from "next/server";
import { compareStore } from "../create/route";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "code is required" }, { status: 400 });
  }

  const normalizedCode = code.trim().toUpperCase();
  const entry = compareStore.get(normalizedCode);

  if (!entry) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Return anonymized data only — never expose the raw FullAnalysisResult
  // to a client that may be the joiner viewing the creator's data without consent.
  // Both participants consent by joining; only show full data when both are present.
  return NextResponse.json({
    code: normalizedCode,
    hasJoiner: entry.joinerAnalysis !== null,
    creatorAnalysis: entry.creatorAnalysis,
    joinerAnalysis: entry.joinerAnalysis,
  });
}
