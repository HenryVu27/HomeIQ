import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Accelerator } from "@/lib/calc/types";

interface AcceleratorListProps {
  accelerators: Accelerator[];
}

export function AcceleratorList({ accelerators }: AcceleratorListProps) {
  if (!accelerators.length) {
    return (
      <p className="text-sm text-muted-foreground">
        No additional accelerators identified.
      </p>
    );
  }

  // Already sorted descending by monthsSaved per spec, but ensure it.
  const sorted = [...accelerators].sort((a, b) => b.monthsSaved - a.monthsSaved);

  return (
    <div className="flex flex-col gap-2">
      {sorted.map((acc, i) => (
        <div
          key={i}
          className={cn(
            "flex items-start gap-3 rounded-lg border bg-card px-4 py-3",
            "transition-colors duration-150 hover:bg-muted/40"
          )}
        >
          {/* Icon */}
          <div className="shrink-0 mt-0.5 flex size-7 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30">
            <Zap className="size-3.5 text-amber-600 dark:text-amber-400" />
          </div>

          {/* Text content */}
          <div className="flex flex-1 flex-col gap-0.5 min-w-0">
            <p className="text-sm font-medium text-foreground leading-snug">
              {acc.description}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {acc.action}
            </p>
          </div>

          {/* Months saved badge */}
          <Badge
            className={cn(
              "shrink-0 ml-1 mt-0.5",
              "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 border-0"
            )}
          >
            -{acc.monthsSaved} mo
          </Badge>
        </div>
      ))}
    </div>
  );
}
