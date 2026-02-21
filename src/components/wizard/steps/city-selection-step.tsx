"use client";

import { useState, useMemo } from "react";
import { useWizardStore } from "@/stores/wizard-store";
import { searchCities, loadAllCities } from "@/lib/data/loaders/city-loader";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormSection } from "../shared/form-section";
import { Search, X, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function CitySelectionStep() {
  const { selectedCityIds, addCity, removeCity } = useWizardStore();
  const [query, setQuery] = useState("");

  const allCities = useMemo(() => loadAllCities(), []);
  const results = useMemo(() => {
    if (query.length < 1) return allCities.slice(0, 12);
    return searchCities(query);
  }, [query, allCities]);

  const selectedCities = allCities.filter((c) => selectedCityIds.includes(c.slug));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Pick Your Cities</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Choose 1-5 cities to compare. We'll analyze each one against your financial profile.
        </p>
      </div>

      {selectedCities.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedCities.map((city) => (
            <Badge
              key={city.slug}
              variant="secondary"
              className="gap-1.5 py-1.5 px-3 text-sm"
            >
              <MapPin className="h-3 w-3" />
              {city.name}, {city.state}
              <button
                onClick={() => removeCity(city.slug)}
                className="ml-1 hover:text-destructive transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <span className="text-xs text-muted-foreground self-center">
            {selectedCities.length}/5 selected
          </span>
        </div>
      )}

      <FormSection label="Search Cities">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a city or state..."
            className="pl-9"
          />
        </div>
      </FormSection>

      <div className="grid gap-2 sm:grid-cols-2 max-h-64 overflow-y-auto pr-1">
        {results.map((city) => {
          const isSelected = selectedCityIds.includes(city.slug);
          const isMaxed = selectedCityIds.length >= 5 && !isSelected;

          return (
            <Button
              key={city.slug}
              variant={isSelected ? "default" : "outline"}
              size="sm"
              disabled={isMaxed}
              onClick={() => isSelected ? removeCity(city.slug) : addCity(city.slug)}
              className={cn(
                "justify-start gap-2 h-auto py-2.5 px-3",
                isSelected && "bg-primary text-primary-foreground"
              )}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{city.name}</span>
              <Badge variant="outline" className={cn("ml-auto text-[10px] px-1.5", isSelected && "border-primary-foreground/30 text-primary-foreground")}>
                {city.state}
              </Badge>
            </Button>
          );
        })}
      </div>

      {results.length === 0 && query.length > 0 && (
        <p className="text-sm text-muted-foreground text-center py-4">
          No cities found matching "{query}"
        </p>
      )}
    </div>
  );
}
