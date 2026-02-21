"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const YEAR_OPTIONS = [5, 10, 15, 20] as const;

interface YearSelectorProps {
  selected: number;
  onChange: (years: number) => void;
  className?: string;
}

export function YearSelector({ selected, onChange, className }: YearSelectorProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {YEAR_OPTIONS.map((year) => (
        <Button
          key={year}
          variant={selected === year ? "default" : "outline"}
          size="xs"
          onClick={() => onChange(year)}
          className="tabular-nums"
        >
          {year}yr
        </Button>
      ))}
    </div>
  );
}
