"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useWizardStore } from "@/stores/wizard-store";
import { incomeSchema, type IncomeData } from "@/lib/utils/validators";
import { CurrencyInput } from "../shared/currency-input";
import { PercentageInput } from "../shared/percentage-input";
import { FormSection } from "../shared/form-section";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function IncomeStep() {
  const { profile, updateProfile } = useWizardStore();

  const form = useForm<IncomeData>({
    resolver: zodResolver(incomeSchema),
    defaultValues: {
      annualSalary: profile.annualSalary ?? 0,
      sideIncome: profile.sideIncome ?? 0,
      expectedRaisePct: profile.expectedRaisePct ?? 0.03,
      filingStatus: profile.filingStatus ?? "single",
    },
  });

  const values = form.watch();

  useEffect(() => {
    const timeout = setTimeout(() => {
      updateProfile(values);
    }, 300);
    return () => clearTimeout(timeout);
  }, [values, updateProfile]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Income</h2>
        <p className="text-sm text-muted-foreground mt-1">
          The average US salary is ~$63K. Be honest — this stays private.
        </p>
      </div>

      <div className="grid gap-5">
        <FormSection label="Annual Salary (pre-tax)" htmlFor="annualSalary" tooltip="Your gross annual salary before taxes and deductions">
          <CurrencyInput
            id="annualSalary"
            value={values.annualSalary}
            onChange={(v) => form.setValue("annualSalary", v)}
            placeholder="85,000"
          />
        </FormSection>

        <FormSection label="Side Income (annual)" htmlFor="sideIncome" tooltip="Freelance, rental income, dividends, etc.">
          <CurrencyInput
            id="sideIncome"
            value={values.sideIncome}
            onChange={(v) => form.setValue("sideIncome", v)}
            placeholder="0"
          />
        </FormSection>

        <FormSection label="Expected Annual Raise" htmlFor="expectedRaisePct" tooltip="Typical raises are 3-5% per year">
          <PercentageInput
            id="expectedRaisePct"
            value={values.expectedRaisePct}
            onChange={(v) => form.setValue("expectedRaisePct", v)}
            showSlider
            max={20}
          />
        </FormSection>

        <FormSection label="Filing Status" htmlFor="filingStatus" tooltip="Your tax filing status affects take-home pay calculations">
          <Select
            value={values.filingStatus}
            onValueChange={(v) => form.setValue("filingStatus", v as IncomeData["filingStatus"])}
          >
            <SelectTrigger id="filingStatus">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">Single</SelectItem>
              <SelectItem value="married_joint">Married Filing Jointly</SelectItem>
              <SelectItem value="married_separate">Married Filing Separately</SelectItem>
              <SelectItem value="head_of_household">Head of Household</SelectItem>
            </SelectContent>
          </Select>
        </FormSection>
      </div>
    </div>
  );
}
