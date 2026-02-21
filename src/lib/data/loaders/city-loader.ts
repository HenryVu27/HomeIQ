import type { CityData } from "@/lib/calc/types";
import cityListJson from "../seeds/city-list.json";

// For now, load from static JSON. Will switch to Supabase queries later.
const cityList = cityListJson as Array<{
  slug: string;
  name: string;
  state: string;
  median_home_price: number;
  median_rent: number;
  property_tax_rate: number;
  state_income_tax_rate: number;
  home_appreciation_rate: number;
  rent_inflation_rate: number;
  cost_of_living_index: number;
  insurance_rate: number;
}>;

export function loadCityData(slug: string): CityData | null {
  const city = cityList.find((c) => c.slug === slug);
  if (!city) return null;
  return mapToCityData(city);
}

export function loadAllCities(): CityData[] {
  return cityList.map(mapToCityData);
}

export function searchCities(query: string): CityData[] {
  const q = query.toLowerCase();
  return cityList
    .filter((c) => c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q) || c.slug.includes(q))
    .map(mapToCityData);
}

function mapToCityData(city: typeof cityList[number]): CityData {
  return {
    id: city.slug,
    slug: city.slug,
    name: city.name,
    state: city.state,
    medianHomePrice: city.median_home_price,
    medianRent: city.median_rent,
    propertyTaxRate: city.property_tax_rate,
    stateIncomeTaxRate: city.state_income_tax_rate,
    homeAppreciationRate: city.home_appreciation_rate,
    rentInflationRate: city.rent_inflation_rate,
    costOfLivingIndex: city.cost_of_living_index,
    insuranceRate: city.insurance_rate,
  };
}
