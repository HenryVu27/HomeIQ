import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  // Verify cron secret
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Fetch latest housing data (median prices, inventory, days on market)
  // from Zillow Research, Redfin Data Center, or similar source and update Supabase
  console.log("Cron: update-housing triggered at", new Date().toISOString());

  return NextResponse.json({ success: true, message: "Housing data update scheduled" });
}
