"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useWizardStore } from "@/stores/wizard-store";
import { savingsSchema, type SavingsData } from "@/lib/utils/validators";
import { CurrencyInput } from "../shared/currency-input";
import { PercentageInput } from "../shared/percentage-input";
import { FormSection } from "../shared/form-section";
import { Separator } from "@/components/ui/separator";

export function SavingsStep() {
  const { profile, updateProfile } = useWizardStore();

  const form = useForm<SavingsData>({
    resolver: zodResolver(savingsSchema),
    defaultValues: {
      savingsBalance: profile.savingsBalance ?? 0,
      savingsApy: profile.savingsApy ?? 0.045,
      rothIraBalance: profile.rothIraBalance ?? 0,
      rothIraAnnualContribution: profile.rothIraAnnualContribution ?? 0,
      four01kBalance: profile.four01kBalance ?? 0,
      four01kContributionPct: profile.four01kContributionPct ?? 0,
      employerMatchPct: profile.employerMatchPct ?? 0,
      employerMatchLimitPct: profile.employerMatchLimitPct ?? 0,
      brokerageBalance: profile.brokerageBalance ?? 0,
      brokerageMonthlyContribution: profile.brokerageMonthlyContribution ?? 0,
      cryptoBalance: profile.cryptoBalance ?? 0,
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
        <h2 className="text-xl font-semibold tracking-tight">Savings & Investments</h2>
        <p className="text-sm text-muted-foreground mt-1">
          We use this to calculate your readiness score and investment projections.
        </p>
      </div>

      <div className="space-y-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Cash Savings</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="Savings Balance" tooltip="Total in savings/checking accounts">
            <CurrencyInput value={values.savingsBalance} onChange={(v) => form.setValue("savingsBalance", v)} placeholder="20,000" />
          </FormSection>
          <FormSection label="Savings APY" tooltip="Current interest rate on your savings">
            <PercentageInput value={values.savingsApy} onChange={(v) => form.setValue("savingsApy", v)} max={10} />
          </FormSection>
        </div>

        <Separator />
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Retirement Accounts</p>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="Roth IRA Balance" tooltip="Tax-free growth retirement account">
            <CurrencyInput value={values.rothIraBalance} onChange={(v) => form.setValue("rothIraBalance", v)} placeholder="0" />
          </FormSection>
          <FormSection label="Roth IRA Annual Contribution" tooltip="2026 limit is $7,500">
            <CurrencyInput value={values.rothIraAnnualContribution} onChange={(v) => form.setValue("rothIraAnnualContribution", v)} placeholder="0" />
          </FormSection>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="401(k) Balance" tooltip="Employer-sponsored retirement account">
            <CurrencyInput value={values.four01kBalance} onChange={(v) => form.setValue("four01kBalance", v)} placeholder="0" />
          </FormSection>
          <FormSection label="401(k) Contribution %" tooltip="Percentage of salary you contribute">
            <PercentageInput value={values.four01kContributionPct} onChange={(v) => form.setValue("four01kContributionPct", v)} showSlider max={25} />
          </FormSection>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="Employer Match %" tooltip="How much your employer matches (e.g. 50% = they add $0.50 per $1 you contribute)">
            <PercentageInput value={values.employerMatchPct} onChange={(v) => form.setValue("employerMatchPct", v)} max={100} />
          </FormSection>
          <FormSection label="Match Limit %" tooltip="They match up to this % of your salary">
            <PercentageInput value={values.employerMatchLimitPct} onChange={(v) => form.setValue("employerMatchLimitPct", v)} max={25} />
          </FormSection>
        </div>

        <Separator />
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Taxable Investments</p>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormSection label="Brokerage Balance" tooltip="Stocks, ETFs, mutual funds in taxable accounts">
            <CurrencyInput value={values.brokerageBalance} onChange={(v) => form.setValue("brokerageBalance", v)} placeholder="0" />
          </FormSection>
          <FormSection label="Monthly Brokerage Contribution">
            <CurrencyInput value={values.brokerageMonthlyContribution} onChange={(v) => form.setValue("brokerageMonthlyContribution", v)} placeholder="0" />
          </FormSection>
        </div>

        <FormSection label="Crypto Balance" tooltip="Bitcoin, Ethereum, etc. (volatile — we include it but note the risk)">
          <CurrencyInput value={values.cryptoBalance} onChange={(v) => form.setValue("cryptoBalance", v)} placeholder="0" />
        </FormSection>
      </div>
    </div>
  );
}
