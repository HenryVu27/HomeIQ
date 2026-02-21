import cityList from "./city-list.json";

// Seed script — run with: npx tsx src/lib/data/seeds/cities-seed.ts
// Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars

async function seedCities() {
  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  console.log(`Seeding ${cityList.length} cities...`);

  for (const city of cityList) {
    const { error } = await supabase.from("cities").upsert(
      {
        slug: city.slug,
        name: city.name,
        state: city.state,
        state_full: city.state_full,
        metro_area: city.metro_area,
        latitude: city.latitude,
        longitude: city.longitude,
        population: city.population,
      },
      { onConflict: "slug" }
    );

    if (error) {
      console.error(`Error seeding ${city.name}:`, error.message);
    }

    // Also seed cost of living data
    const { data: cityRow } = await supabase
      .from("cities")
      .select("id")
      .eq("slug", city.slug)
      .single();

    if (cityRow) {
      await supabase.from("city_cost_of_living").upsert(
        {
          city_id: cityRow.id,
          year: 2026,
          cost_of_living_index: city.cost_of_living_index,
          property_tax_rate: city.property_tax_rate,
          state_income_tax_rate: city.state_income_tax_rate,
          insurance_rate: city.insurance_rate,
          home_appreciation_rate: city.home_appreciation_rate,
          rent_inflation_rate: city.rent_inflation_rate,
        },
        { onConflict: "city_id,year" }
      );
    }
  }

  console.log("Done seeding cities.");
}

seedCities().catch(console.error);
