import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { loadCityData, loadAllCities } from "@/lib/data/loaders/city-loader";
import { CityHero } from "@/components/city/city-hero";
import { MarketSnapshot } from "@/components/city/market-snapshot";
import { PriceHistoryChart } from "@/components/city/price-history-chart";
import { InteractiveSalaryEntry } from "@/components/city/interactive-salary-entry";
import { CtaWizard } from "@/components/city/cta-wizard";

// ---------------------------------------------------------------------------
// Static generation
// ---------------------------------------------------------------------------

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const cities = loadAllCities();
  return cities.map((city) => ({ slug: city.slug }));
}

// ---------------------------------------------------------------------------
// Dynamic metadata
// ---------------------------------------------------------------------------

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = loadCityData(slug);

  if (!city) {
    return {
      title: "City Not Found | HomeIQ",
    };
  }

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(city.medianHomePrice);

  return {
    title: `Buy a Home in ${city.name}, ${city.state} | HomeIQ`,
    description:
      `Explore the ${city.name} housing market. Median home price ${formattedPrice}. ` +
      `See how your salary stacks up and get a free personalized affordability analysis.`,
    openGraph: {
      title: `Buy a Home in ${city.name}, ${city.state} | HomeIQ`,
      description:
        `Median home price ${formattedPrice} in ${city.name}. ` +
        `Get your free housing affordability analysis from HomeIQ.`,
      type: "website",
    },
    alternates: {
      canonical: `/city/${city.slug}`,
    },
  };
}

// ---------------------------------------------------------------------------
// Page component (Server Component)
// ---------------------------------------------------------------------------

export default async function CityPage({ params }: PageProps) {
  const { slug } = await params;
  const city = loadCityData(slug);

  if (!city) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <CityHero city={city} />

      {/* Main content */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-10">
        {/* Market stats grid */}
        <MarketSnapshot city={city} />

        {/* Two-column layout: chart + interactive salary widget */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          {/* Price history */}
          <PriceHistoryChart city={city} />

          {/* Salary widget — key conversion funnel */}
          <InteractiveSalaryEntry city={city} />
        </div>

        {/* CTA */}
        <CtaWizard cityName={city.name} citySlug={city.slug} />
      </div>
    </div>
  );
}
