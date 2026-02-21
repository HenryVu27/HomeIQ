import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FinancialProfile } from "@/lib/calc/types";

export const WIZARD_STEPS = [
  { id: 1, label: "Income", description: "Your earnings" },
  { id: 2, label: "Savings", description: "Assets & investments" },
  { id: 3, label: "Debts", description: "Obligations & expenses" },
  { id: 4, label: "Cities", description: "Where to compare" },
  { id: 5, label: "Review", description: "Confirm & analyze" },
] as const;

interface WizardState {
  step: number;
  profile: Partial<FinancialProfile>;
  selectedCityIds: string[];
  isAnalyzing: boolean;
  analysisId: string | null;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateProfile: (data: Partial<FinancialProfile>) => void;
  addCity: (cityId: string) => void;
  removeCity: (cityId: string) => void;
  setAnalyzing: (v: boolean) => void;
  setAnalysisId: (id: string | null) => void;
  reset: () => void;
}

const initialState = {
  step: 1,
  profile: {},
  selectedCityIds: [] as string[],
  isAnalyzing: false,
  analysisId: null as string | null,
};

export const useWizardStore = create<WizardState>()(
  persist(
    (set) => ({
      ...initialState,
      setStep: (step) => set({ step }),
      nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 5) })),
      prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) })),
      updateProfile: (data) =>
        set((s) => ({ profile: { ...s.profile, ...data } })),
      addCity: (cityId) =>
        set((s) => ({
          selectedCityIds: s.selectedCityIds.includes(cityId)
            ? s.selectedCityIds
            : [...s.selectedCityIds, cityId].slice(0, 5),
        })),
      removeCity: (cityId) =>
        set((s) => ({
          selectedCityIds: s.selectedCityIds.filter((id) => id !== cityId),
        })),
      setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
      setAnalysisId: (analysisId) => set({ analysisId }),
      reset: () => set(initialState),
    }),
    { name: "homeiq-wizard" }
  )
);
