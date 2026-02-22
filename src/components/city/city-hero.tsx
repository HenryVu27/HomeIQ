import { MapPin, Home, DollarSign, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { CityData } from "@/lib/calc/types";

interface CityHeroProps {
  city: CityData;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatCOL(index: number): string {
  return index.toFixed(1);
}

export function CityHero({ city }: CityHeroProps) {
  const stats = [
    {
      icon: Home,
      label: "Median Home Price",
      value: formatCurrency(city.medianHomePrice),
      sub: `${(city.homeAppreciationRate * 100).toFixed(1)}% annual appreciation`,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: DollarSign,
      label: "Median Rent",
      value: formatCurrency(city.medianRent),
      sub: "per month",
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      icon: BarChart3,
      label: "Cost of Living Index",
      value: formatCOL(city.costOfLivingIndex),
      sub: "vs. 100 national avg",
      color: "text-warning",
      bg: "bg-warning/10",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 border-b border-border">
      {/* Subtle dot pattern overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Location badge */}
        <div className="mb-4 flex items-center gap-1.5">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">
            {city.state}
          </span>
          <Badge variant="secondary" className="ml-1 text-xs">
            Housing Market
          </Badge>
        </div>

        {/* City name heading */}
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {city.name},{" "}
          <span className="text-muted-foreground font-normal">{city.state}</span>
        </h1>

        <p className="mt-3 max-w-xl text-sm text-muted-foreground leading-relaxed">
          Explore the housing market in {city.name}. See how your salary measures
          up against local home prices and get a personalized affordability estimate
          in seconds.
        </p>

        {/* Key stats row */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-start gap-3 rounded-xl bg-card border border-border p-4 shadow-sm transition-shadow duration-200 hover:shadow"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${stat.bg}`}
                >
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xl font-semibold tracking-tight text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
