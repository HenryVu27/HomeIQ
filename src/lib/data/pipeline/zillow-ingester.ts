// Zillow ZHVI + ZORI CSV ingestion pipeline
// Downloads from Zillow Research data page, parses CSV, upserts into housing_data table
// Run via: npx tsx src/lib/data/pipeline/zillow-ingester.ts

export async function ingestZillowData() {
  console.log("Zillow ingestion pipeline — not yet configured");
  console.log("1. Download ZHVI CSV from https://www.zillow.com/research/data/");
  console.log("2. Download ZORI CSV from the same page");
  console.log("3. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars");
  console.log("4. Run this script");
  // TODO: Implement CSV parsing and Supabase upsert
}

if (require.main === module) {
  ingestZillowData();
}
