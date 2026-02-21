"use client";

import { Button } from "@/components/ui/button";
import { useWizardStore } from "@/stores/wizard-store";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

export function WizardNavigation() {
  const { step, nextStep, prevStep, isAnalyzing } = useWizardStore();
  const isFirstStep = step === 1;
  const isLastStep = step === 5;

  return (
    <div className="flex justify-between">
      <Button
        variant="outline"
        onClick={prevStep}
        disabled={isFirstStep}
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {isLastStep ? (
        <Button
          onClick={() => {
            // Will trigger analysis — placeholder for now
            console.log("Run analysis");
          }}
          disabled={isAnalyzing}
          className="gap-2"
        >
          <Sparkles className="h-4 w-4" />
          {isAnalyzing ? "Analyzing..." : "Run My Analysis"}
        </Button>
      ) : (
        <Button onClick={nextStep} className="gap-2">
          Next
          <ArrowRight className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
