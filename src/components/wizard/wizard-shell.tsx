"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useWizardStore, WIZARD_STEPS } from "@/stores/wizard-store";
import { WizardProgress } from "./wizard-progress";
import { WizardNavigation } from "./wizard-navigation";
import { Card, CardContent } from "@/components/ui/card";

// Placeholder step components — will be replaced by real ones
function StepPlaceholder({ step }: { step: number }) {
  const info = WIZARD_STEPS[step - 1];
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h2 className="text-2xl font-semibold tracking-tight">{info.label}</h2>
      <p className="mt-2 text-muted-foreground">{info.description}</p>
      <p className="mt-4 text-sm text-muted-foreground">Step {step} of 5 — form coming soon</p>
    </div>
  );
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
              <StepPlaceholder step={step} />
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>

      <WizardNavigation />
    </div>
  );
}
