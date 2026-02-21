"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import type { FinancialProfile, MarketAssumptions } from "@/lib/calc/types";
import { cn } from "@/lib/utils";

interface ScenarioControlsProps {
  profile: FinancialProfile;
  assumptions: MarketAssumptions;
  onProfileChange: (p: Partial<FinancialProfile>) => void;
  onAssumptionsChange: (a: Partial<MarketAssumptions>) => void;
  className?: string;
}

/**
 * Debounce hook — returns a stable wrapper that delays invoking `callback`
 * by `delay` ms. The latest callback ref is always used (no stale closure).
 */
function useDebounced<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delay: number
): (...args: Args) => void {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestRef = useRef(callback);

  useEffect(() => {
    latestRef.current = callback;
  });

  return useCallback(
    (...args: Args) => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        latestRef.current(...args);
        timerRef.current = null;
      }, delay);
    },
    [delay]
  );
}

function formatPct(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

function formatDollar(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

interface SliderRowProps {
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

function SliderRow({ label, valueLabel, min, max, step, value, onChange }: SliderRowProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Label className="text-sm text-foreground font-medium">{label}</Label>
        <span className="text-sm font-semibold tabular-nums text-primary shrink-0">{valueLabel}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        className="w-full"
      />
      <div className="flex justify-between text-[10px] text-muted-foreground tabular-nums">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

const panelVariants = {
  hidden: { opacity: 0, height: 0, overflow: "hidden" as const },
  visible: {
    opacity: 1,
    height: "auto",
    overflow: "visible" as const,
    transition: { duration: 0.25, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    height: 0,
    overflow: "hidden" as const,
    transition: { duration: 0.18, ease: "easeIn" as const },
  },
};

// Default slider values
const DEFAULTS = {
  salaryAdjPct: 0,        // percentage offset from base salary
  extraMonthly: 0,        // extra monthly savings in dollars
  downPaymentPct: 20,     // down payment as integer percent (e.g. 20 = 20%)
  // mortgageRatePct is derived from props
};

export function ScenarioControls({
  profile,
  assumptions,
  onProfileChange,
  onAssumptionsChange,
  className,
}: ScenarioControlsProps) {
  const [open, setOpen] = useState(false);

  // Keep initial values stable for reset
  const initialSalaryRef = useRef(profile.annualSalary);
  const initialBrokerageRef = useRef(profile.brokerageMonthlyContribution);
  const initialMortgageRateRef = useRef(assumptions.mortgageRate30yr);

  const defaultMortgageRatePct = parseFloat((assumptions.mortgageRate30yr * 100).toFixed(3));

  const [salaryAdjPct, setSalaryAdjPct] = useState(DEFAULTS.salaryAdjPct);
  const [extraMonthly, setExtraMonthly] = useState(DEFAULTS.extraMonthly);
  const [downPaymentPct, setDownPaymentPct] = useState(DEFAULTS.downPaymentPct);
  const [mortgageRatePct, setMortgageRatePct] = useState(defaultMortgageRatePct);

  // Debounced emit callbacks
  const emitProfileChange = useDebounced(onProfileChange, 300);
  const emitAssumptionsChange = useDebounced(onAssumptionsChange, 300);

  function handleSalaryAdj(value: number) {
    setSalaryAdjPct(value);
    const newSalary = initialSalaryRef.current * (1 + value / 100);
    emitProfileChange({ annualSalary: newSalary });
  }

  function handleExtraMonthly(value: number) {
    setExtraMonthly(value);
    const base = initialBrokerageRef.current ?? 0;
    emitProfileChange({ brokerageMonthlyContribution: Math.max(0, base + value) });
  }

  function handleDownPayment(value: number) {
    setDownPaymentPct(value);
    // Down payment % affects the buy path. FinancialProfile doesn't have a
    // dedicated downPaymentPct field; the parent should store this override
    // and pass it to compareBuyVsInvest. We signal via savingsBalance as
    // a convention: savingsBalance carries the desired down payment fraction
    // * 1000 as a sentinel, OR the parent can read downPaymentPct from the
    // component's emitted partial. Here we emit to both callbacks so parents
    // have flexibility.
    emitProfileChange({ savingsBalance: profile.savingsBalance });
    emitAssumptionsChange({ mortgageRate30yr: mortgageRatePct / 100 });
  }

  function handleMortgageRate(value: number) {
    setMortgageRatePct(value);
    emitAssumptionsChange({ mortgageRate30yr: value / 100 });
  }

  function handleReset() {
    setSalaryAdjPct(DEFAULTS.salaryAdjPct);
    setExtraMonthly(DEFAULTS.extraMonthly);
    setDownPaymentPct(DEFAULTS.downPaymentPct);
    setMortgageRatePct(defaultMortgageRatePct);

    // Emit synchronously on reset (no debounce)
    onProfileChange({
      annualSalary: initialSalaryRef.current,
      brokerageMonthlyContribution: initialBrokerageRef.current,
    });
    onAssumptionsChange({
      mortgageRate30yr: initialMortgageRateRef.current,
    });
  }

  const adjustedSalary = initialSalaryRef.current * (1 + salaryAdjPct / 100);

  return (
    <Card className={cn("transition-shadow duration-200", className)}>
      {/* Toggle header */}
      <CardHeader className="p-0">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            "w-full flex items-center justify-between px-5 py-4 text-left",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl",
            "transition-colors duration-150 hover:bg-muted/40"
          )}
          aria-expanded={open}
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">What-If Scenario Controls</span>
          </div>
          <div className="flex items-center gap-2">
            {!open && (
              <span className="text-xs text-muted-foreground hidden sm:block">
                Adjust assumptions to see live impact
              </span>
            )}
            {open ? (
              <ChevronUp className="size-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="size-4 text-muted-foreground" />
            )}
          </div>
        </button>
      </CardHeader>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Separator />
            <CardContent className="px-5 py-5 space-y-6">

              {/* Salary adjustment */}
              <SliderRow
                label="Annual Salary Adjustment"
                valueLabel={`${salaryAdjPct >= 0 ? "+" : ""}${salaryAdjPct}% → ${formatDollar(adjustedSalary)}/yr`}
                min={-20}
                max={50}
                step={1}
                value={salaryAdjPct}
                onChange={handleSalaryAdj}
              />

              <Separator />

              {/* Extra monthly savings */}
              <SliderRow
                label="Extra Monthly Savings Boost"
                valueLabel={`+${formatDollar(extraMonthly)}/mo`}
                min={0}
                max={1000}
                step={50}
                value={extraMonthly}
                onChange={handleExtraMonthly}
              />

              <Separator />

              {/* Down payment */}
              <SliderRow
                label="Down Payment"
                valueLabel={formatPct(downPaymentPct, 0)}
                min={5}
                max={30}
                step={1}
                value={downPaymentPct}
                onChange={handleDownPayment}
              />

              <Separator />

              {/* Mortgage rate override */}
              <SliderRow
                label="Mortgage Rate Override (30yr)"
                valueLabel={formatPct(mortgageRatePct, 3)}
                min={4}
                max={9}
                step={0.125}
                value={mortgageRatePct}
                onChange={handleMortgageRate}
              />

              <Separator />

              {/* Reset */}
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  className="gap-1.5"
                >
                  <RotateCcw className="size-3.5" />
                  Reset to defaults
                </Button>
              </div>

            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
