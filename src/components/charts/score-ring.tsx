"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

function getScoreColor(score: number): string {
  if (score >= 80) return "hsl(142, 76%, 36%)";
  if (score >= 60) return "hsl(221, 83%, 53%)";
  if (score >= 40) return "hsl(48, 96%, 53%)";
  return "hsl(0, 84%, 60%)";
}

export function ScoreRing({
  score,
  size = 160,
  strokeWidth = 12,
  label,
}: ScoreRingProps) {
  const clampedScore = Math.max(0, Math.min(100, score));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;
  const color = getScoreColor(clampedScore);

  // Spring-animated progress value (0 → score)
  const springProgress = useSpring(0, {
    stiffness: 60,
    damping: 18,
    mass: 1,
  });

  const dashOffset = useTransform(
    springProgress,
    (v) => circumference - (v / 100) * circumference
  );

  const displayScore = useTransform(springProgress, (v) =>
    Math.round(v).toString()
  );

  useEffect(() => {
    springProgress.set(clampedScore);
  }, [clampedScore, springProgress]);

  return (
    <div
      className="relative inline-flex flex-col items-center justify-center"
      style={{ width: size, height: size }}
      aria-label={`Score: ${clampedScore} out of 100`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        className="-rotate-90"
        aria-hidden
      >
        {/* Background track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted"
          fill="none"
          strokeLinecap="round"
        />
        {/* Animated foreground arc */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-4xl font-bold leading-none tracking-tight"
          style={{ color }}
        >
          {displayScore}
        </motion.span>
        {label && (
          <span className="mt-1 text-xs font-medium text-muted-foreground text-center leading-tight px-2">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
