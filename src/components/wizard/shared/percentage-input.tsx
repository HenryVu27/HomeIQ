"use client";

import { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface PercentageInputProps {
  value: number | undefined; // stored as decimal: 0.03 = 3%
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showSlider?: boolean;
  className?: string;
  id?: string;
}

export function PercentageInput({
  value = 0,
  onChange,
  min = 0,
  max = 100,
  step = 0.5,
  showSlider = false,
  className,
  id,
}: PercentageInputProps) {
  const displayPct = (value * 100).toFixed(1);
  const [inputValue, setInputValue] = useState(displayPct);
  const [isFocused, setIsFocused] = useState(false);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    const parsed = parseFloat(inputValue);
    if (!isNaN(parsed) && parsed >= min && parsed <= max) {
      onChange(parsed / 100);
      setInputValue((parsed).toFixed(1));
    } else {
      setInputValue(displayPct);
    }
  }, [inputValue, min, max, onChange, displayPct]);

  return (
    <div className={cn("space-y-2", className)}>
      <div className="relative">
        <Input
          id={id}
          type={isFocused ? "number" : "text"}
          value={isFocused ? inputValue : `${displayPct}%`}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => { setIsFocused(true); setInputValue(displayPct); }}
          onBlur={handleBlur}
          className="pr-2"
        />
      </div>
      {showSlider && (
        <Slider
          value={[value * 100]}
          onValueChange={([v]) => {
            onChange(v / 100);
            setInputValue(v.toFixed(1));
          }}
          min={min}
          max={max}
          step={step}
          className="py-1"
        />
      )}
    </div>
  );
}
