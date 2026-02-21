"use client";

import { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface CurrencyInputProps {
  value: number | undefined;
  onChange: (value: number) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export function CurrencyInput({ value, onChange, placeholder = "0", className, id }: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState(
    value !== undefined && value > 0 ? formatCurrency(value) : ""
  );
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    if (value !== undefined && value > 0) {
      setDisplayValue(String(value));
    }
  }, [value]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    const parsed = parseFloat(displayValue.replace(/[^0-9.]/g, ""));
    if (!isNaN(parsed) && parsed >= 0) {
      onChange(parsed);
      setDisplayValue(formatCurrency(parsed));
    } else {
      setDisplayValue("");
      onChange(0);
    }
  }, [displayValue, onChange]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setDisplayValue(e.target.value);
  }, []);

  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
      <Input
        id={id}
        type={isFocused ? "number" : "text"}
        value={displayValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={cn("pl-7", className)}
      />
    </div>
  );
}
