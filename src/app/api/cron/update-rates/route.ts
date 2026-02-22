import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  // Verify cron secret
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Fetch latest rates from FRED/Freddie Mac and update Supabase
  console.log("Cron: update-rates triggered at", new Date().toISOString());

  return NextResponse.json({ success: true, message: "Rate update scheduled" });
}
