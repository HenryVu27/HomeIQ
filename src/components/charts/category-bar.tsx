"use client";

import { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface CategoryBarProps {
  name: string;
  score: number;
  maxScore: number;
  status: string;
}

function getStatusColor(status: string): string {
  switch (status) {
    case "excellent":
      return "bg-emerald-500";
    case "good":
      return "bg-blue-500";
    case "fair":
      return "bg-amber-400";
    case "poor":
      return "bg-red-500";
    default:
      return "bg-muted-foreground";
  }
}

function getStatusTextColor(status: string): string {
  switch (status) {
    case "excellent":
      return "text-emerald-600 dark:text-emerald-400";
    case "good":
      return "text-blue-600 dark:text-blue-400";
    case "fair":
      return "text-amber-600 dark:text-amber-400";
    case "poor":
      return "text-red-600 dark:text-red-400";
    default:
      return "text-muted-foreground";
  }
}

export function CategoryBar({ name, score, maxScore, status }: CategoryBarProps) {
  const pct = maxScore > 0 ? Math.min((score / maxScore) * 100, 100) : 0;

  const springPct = useSpring(0, {
    stiffness: 70,
    damping: 20,
    mass: 0.8,
  });

  const widthPct = useTransform(springPct, (v) => `${v}%`);

  useEffect(() => {
    springPct.set(pct);
  }, [pct, springPct]);

  const barColor = getStatusColor(status);
  const textColor = getStatusTextColor(status);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-foreground leading-none">
          {name}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className={cn("text-xs font-semibold capitalize", textColor)}>
            {status}
          </span>
          <span className="text-xs text-muted-foreground tabular-nums">
            {score}/{maxScore}
          </span>
        </div>
      </div>

      {/* Bar track */}
      <div className="relative h-2 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          className={cn("absolute inset-y-0 left-0 rounded-full", barColor)}
          style={{ width: widthPct }}
        />
      </div>
    </div>
  );
}
