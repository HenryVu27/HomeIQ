"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useWizardStore } from "@/stores/wizard-store";
import { WizardProgress } from "./wizard-progress";
import { WizardNavigation } from "./wizard-navigation";
import { Card, CardContent } from "@/components/ui/card";
import { IncomeStep } from "./steps/income-step";
import { SavingsStep } from "./steps/savings-step";
import { DebtsStep } from "./steps/debts-step";
import { CitySelectionStep } from "./steps/city-selection-step";
import { ReviewStep } from "./steps/review-step";

function StepContent({ step }: { step: number }) {
  switch (step) {
    case 1: return <IncomeStep />;
    case 2: return <SavingsStep />;
    case 3: return <DebtsStep />;
    case 4: return <CitySelectionStep />;
    case 5: return <ReviewStep />;
    default: return null;
  }
}

export function WizardShell() {
  const step = useWizardStore((s) => s.step);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Your Financial Profile</h1>
        <p className="text-muted-foreground">Tell us about your finances to get personalized housing analysis</p>
      </div>

      <WizardProgress currentStep={step} />

      <Card>
        <CardContent className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <StepContent step={step} />
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>

      <WizardNavigation />
    </div>
  );
}
