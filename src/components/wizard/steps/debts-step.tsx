"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useWizardStore } from "@/stores/wizard-store";
import { debtsSchema, type DebtsData } from "@/lib/utils/validators";
import { CurrencyInput } from "../shared/currency-input";
import { PercentageInput } from "../shared/percentage-input";
import { FormSection } from "../shared/form-section";
import { Separator } from "@/components/ui/separator";

export function DebtsStep() {
  const { profile, updateProfile } = useWizardStore();

  const form = useForm<DebtsData>({
    resolver: zodResolver(debtsSchema),
    defaultValues: {
      studentLoanBalance: profile.studentLoanBalance ?? 0,
      studentLoanPayment: profile.studentLoanPayment ?? 0,
      studentLoanRate: profile.studentLoanRate ?? 0,
      carLoanBalance: profile.carLoanBalance ?? 0,
      carLoanPayment: profile.carLoanPayment ?? 0,
      creditCardBalance: profile.creditCardBalance ?? 0,
      creditCardPayment: profile.creditCardPayment ?? 0,
      otherDebtPayment: profile.otherDebtPayment ?? 0,
      monthlyExpenses: profile.monthlyExpenses ?? 0,
      currentRent: profile.currentRent ?? 0,
    },
  });

  const values = form.watch();

  useEffect(() => {
    const timeout = setTimeout(() => updateProfile(values), 300);
    return () => clearTimeout(timeout);
  }, [values, updateProfile]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Debts & Expenses</h2>
        <p className="text-sm text-muted-foreground mt-1">
          No judgment — debt is normal. This helps us calculate your true buying power.
        </p>
      </div>

      <div className="space-y-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Student Loans</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <FormSection label="Balance">
            <CurrencyInput value={values.studentLoanBalance} onChange={(v) => form.setValue("studentLoanBalance", v)} placeholder="0" />
          </FormSection>
          <FormSection label="Monthly Payment">
            <CurrencyInput value={values.studentLoanPayment} onChange={(v) => form.setValue("studentLoanPayment", v)} placeholder="0" />
          </FormSection>
          <FormSection label="Interest Rate">
            <PercentageInput value={values.studentLoanRate} onChange={(v) => form.setValue("studentLoanRate", v)} max={15} />
          </FormSection>
        </div>

        <Separator />
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Car Loan</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="Balance">
            <CurrencyInput value={values.carLoanBalance} onChange={(v) => form.setValue("carLoanBalance", v)} placeholder="0" />
          </FormSection>
          <FormSection label="Monthly Payment">
            <CurrencyInput value={values.carLoanPayment} onChange={(v) => form.setValue("carLoanPayment", v)} placeholder="0" />
          </FormSection>
        </div>

        <Separator />
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Credit Cards</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="Total Balance">
            <CurrencyInput value={values.creditCardBalance} onChange={(v) => form.setValue("creditCardBalance", v)} placeholder="0" />
          </FormSection>
          <FormSection label="Monthly Payment">
            <CurrencyInput value={values.creditCardPayment} onChange={(v) => form.setValue("creditCardPayment", v)} placeholder="0" />
          </FormSection>
        </div>

        <FormSection label="Other Monthly Debt Payments" tooltip="Alimony, personal loans, etc.">
          <CurrencyInput value={values.otherDebtPayment} onChange={(v) => form.setValue("otherDebtPayment", v)} placeholder="0" />
        </FormSection>

        <Separator />
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Monthly Living Costs</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="Monthly Expenses" tooltip="Food, utilities, transportation, subscriptions — excluding rent and debt payments listed above">
            <CurrencyInput value={values.monthlyExpenses} onChange={(v) => form.setValue("monthlyExpenses", v)} placeholder="2,500" />
          </FormSection>
          <FormSection label="Current Rent" tooltip="Your current monthly rent payment">
            <CurrencyInput value={values.currentRent} onChange={(v) => form.setValue("currentRent", v)} placeholder="1,500" />
          </FormSection>
        </div>
      </div>
    </div>
  );
}
