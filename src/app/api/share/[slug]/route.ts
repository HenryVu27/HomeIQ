import { NextRequest, NextResponse } from "next/server";

// Re-use the same in-memory store that the generate route populates.
// NOTE: This only works in a single-process environment (local dev, single serverless instance).
// In production, both routes must share a persistent store (Supabase, Redis, etc.).
// For now we import the Map by re-exporting it from a shared module would be ideal, but since
// Next.js bundles each route independently we rely on module-level singleton behaviour within
// the same process.  A proper Supabase integration should replace this entire approach.

// Shared singleton — works in the same Node.js process across route handlers.
declare global {
  // eslint-disable-next-line no-var
  var __homeiqShareStore: Map<string, ShareEntry> | undefined;
}

interface ShareEntry {
  cardType: "readiness" | "comparison" | "buyvsinvest";
  citySlug?: string;
  analysisData: unknown;
  createdAt: string;
}

// Use a global to persist across hot-reloads in development.
const shareStore: Map<string, ShareEntry> =
  globalThis.__homeiqShareStore ?? (globalThis.__homeiqShareStore = new Map());

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext): Promise<NextResponse> {
  const { slug } = await context.params;

  if (!slug || typeof slug !== "string") {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const entry = shareStore.get(slug);

  if (!entry) {
    return NextResponse.json({ error: "Share not found" }, { status: 404 });
  }

  return NextResponse.json(entry);
}
