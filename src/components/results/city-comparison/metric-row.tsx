import React from "react";
import { cn } from "@/lib/utils";

interface MetricRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
  className?: string;
}

export function MetricRow({ icon, label, value, subValue, className }: MetricRowProps) {
  return (
    <div className={cn("flex items-center gap-3 py-2", className)}>
      <span className="text-muted-foreground shrink-0 size-4 flex items-center justify-center">
        {icon}
      </span>
      <span className="flex-1 text-sm text-muted-foreground leading-snug truncate">
        {label}
      </span>
      <div className="text-right shrink-0">
        <span className="text-sm font-medium text-foreground tabular-nums">
          {value}
        </span>
        {subValue && (
          <p className="text-xs text-muted-foreground leading-tight tabular-nums">
            {subValue}
          </p>
        )}
      </div>
    </div>
  );
}
