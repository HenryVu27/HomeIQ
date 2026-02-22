import { NextRequest, NextResponse } from "next/server";
import { AFFILIATE_LINKS } from "@/lib/affiliates/config";

// In-memory click counter for development.
// TODO: Replace with Supabase `affiliate_clicks` table in production.
// Schema: id (uuid), affiliate_id (text), user_id (uuid nullable),
//         clicked_at (timestamptz), referrer (text nullable)
const clickCounts = new Map<string, number>();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "Missing affiliate id" },
      { status: 400 }
    );
  }

  const affiliate = AFFILIATE_LINKS.find((link) => link.id === id);

  if (!affiliate) {
    return NextResponse.json(
      { error: "Affiliate not found" },
      { status: 404 }
    );
  }

  // Log the click
  // TODO: In production, insert a row into Supabase `affiliate_clicks` table:
  //   await supabase.from("affiliate_clicks").insert({ affiliate_id: id, clicked_at: new Date() })
  const current = clickCounts.get(id) ?? 0;
  clickCounts.set(id, current + 1);
  console.log(
    `[affiliate/click] id=${id} name="${affiliate.name}" total=${current + 1}`
  );

  // Redirect to placeholder URL since real affiliate URLs are not yet configured.
  // TODO: Replace with real affiliate destination URLs stored in AFFILIATE_LINKS or Supabase.
  const placeholderUrl = `/#affiliate-${id}`;

  return NextResponse.redirect(new URL(placeholderUrl, request.url), {
    status: 302,
  });
}
