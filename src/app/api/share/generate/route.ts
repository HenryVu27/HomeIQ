import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";

interface ShareEntry {
  cardType: "readiness" | "comparison" | "buyvsinvest";
  citySlug?: string;
  analysisData: unknown;
  createdAt: string;
}

// In-memory store for share data, shared across route handlers via the global object.
// Using globalThis ensures the same Map instance is reused across hot-reloads in dev
// and across /generate and /[slug] route handlers within the same Node.js process.
// TODO: Replace with Supabase table (e.g., `shares` with columns: slug, card_type, city_slug, data, created_at)
// so that share links persist across server restarts and deployments.
declare global {
  // eslint-disable-next-line no-var
  var __homeiqShareStore: Map<string, ShareEntry> | undefined;
}

const shareStore: Map<string, ShareEntry> =
  globalThis.__homeiqShareStore ?? (globalThis.__homeiqShareStore = new Map());

export async function POST(request: NextRequest): Promise<NextResponse> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Request body must be an object" }, { status: 400 });
  }

  const { analysisData, cardType, citySlug } = body as {
    analysisData?: unknown;
    cardType?: string;
    citySlug?: string;
  };

  if (!analysisData) {
    return NextResponse.json({ error: "analysisData is required" }, { status: 400 });
  }

  const validCardTypes = ["readiness", "comparison", "buyvsinvest"] as const;
  if (!cardType || !validCardTypes.includes(cardType as (typeof validCardTypes)[number])) {
    return NextResponse.json(
      { error: `cardType must be one of: ${validCardTypes.join(", ")}` },
      { status: 400 }
    );
  }

  const slug = nanoid(10);

  const entry: ShareEntry = {
    cardType: cardType as ShareEntry["cardType"],
    citySlug,
    analysisData,
    createdAt: new Date().toISOString(),
  };

  shareStore.set(slug, entry);

  const shareUrl = `/share/${slug}`;

  return NextResponse.json({ shareUrl, slug }, { status: 201 });
}
