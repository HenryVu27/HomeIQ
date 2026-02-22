import type { Metadata } from "next";
import Link from "next/link";
import { Check, X, Zap, Star, ArrowRight, ChevronDown } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { PRODUCTS, MICRO_PURCHASES } from "@/lib/stripe/config";

export const metadata: Metadata = {
  title: "Pricing | HomeIQ",
  description:
    "Start free. Upgrade when you're ready. Simple, transparent pricing for housing finance analysis.",
};

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type FeatureItem = { label: string; included: boolean };

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const freeTierFeatures: FeatureItem[] = [
  { label: "1 city analysis", included: true },
  { label: "Housing readiness score (0–100)", included: true },
  { label: "Basic timeline to buy-readiness", included: true },
  { label: "Buy vs invest (5-year)", included: true },
  { label: "No account required", included: true },
  { label: "PDF report export", included: false },
  { label: "Up to 5 cities comparison", included: false },
  { label: "20-year projections", included: false },
  { label: "Email market alerts", included: false },
];

const plusTierFeatures: FeatureItem[] = [
  { label: "Everything in Free", included: true },
  { label: "Up to 5 cities comparison", included: true },
  { label: "PDF report export", included: true },
  { label: "Extended timeline projections", included: true },
  { label: "Buy vs invest (20-year)", included: true },
  { label: "Email market alerts", included: true },
  { label: "Unlimited scenarios", included: false },
  { label: "Friend comparison sharing", included: false },
  { label: "Advanced sensitivity analysis", included: false },
];

const proTierFeatures: FeatureItem[] = [
  { label: "Everything in Plus", included: true },
  { label: "Unlimited what-if scenarios", included: true },
  { label: "Friend comparison sharing", included: true },
  { label: "Priority market data refresh", included: true },
  { label: "Advanced sensitivity analysis", included: true },
  { label: "Early access to new features", included: true },
];

const billingFaqs = [
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Cancel your Plus or Pro subscription at any time from your account settings. You'll retain access through the end of the billing period with no cancellation fees.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a 7-day money-back guarantee on all subscriptions. For one-time purchases (Lifetime, micro-purchases), contact support within 14 days if you're unsatisfied.",
  },
  {
    question: "What happens to my data if I downgrade?",
    answer:
      "Your analysis history is preserved when you downgrade. You'll lose access to premium features, but your saved data remains intact.",
  },
  {
    question: "Is the Lifetime plan truly one-time?",
    answer:
      "Yes. Pay once, access all Pro features forever — including future feature additions that fall under the Pro tier. No recurring charges.",
  },
  {
    question: "Are micro-purchases per-analysis or permanent?",
    answer:
      "Micro-purchases are permanent additions to that specific analysis session. Extra Cities packs apply to your current analysis. PDF reports are generated on demand.",
  },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function FeatureRow({ label, included }: FeatureItem) {
  return (
    <li className="flex items-start gap-3">
      {included ? (
        <Check className="mt-0.5 size-4 shrink-0 text-accent" />
      ) : (
        <X className="mt-0.5 size-4 shrink-0 text-muted-foreground/40" />
      )}
      <span
        className={cn(
          "text-sm leading-relaxed",
          included ? "text-foreground" : "text-muted-foreground/60"
        )}
      >
        {label}
      </span>
    </li>
  );
}

function BillingFaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-b border-border last:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none">
        <span>{question}</span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <p className="pb-5 text-sm text-muted-foreground leading-relaxed">{answer}</p>
    </details>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function PricingPage() {
  const plusMonthly = (PRODUCTS.plus.priceMonthly / 100).toFixed(2);
  const proMonthly = (PRODUCTS.pro.priceMonthly / 100).toFixed(2);
  const lifetimePrice = (PRODUCTS.lifetime.priceOnetime / 100).toFixed(2);

  return (
    <div className="flex flex-col">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Simple, transparent pricing
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Start free. Upgrade when you're ready.
            </p>
          </div>
        </div>
      </section>

      {/* ── Tier Cards ─────────────────────────────────────────────────── */}
      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">

            {/* Free */}
            <Card className="flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold tracking-tight">Free</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  Everything you need to start your analysis.
                </CardDescription>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">$0</span>
                  <span className="text-sm text-muted-foreground">/ forever</span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pb-6">
                <ul className="space-y-3">
                  {freeTierFeatures.map((f) => (
                    <FeatureRow key={f.label} {...f} />
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-0">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/wizard">
                    Get Started Free
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Plus — Most Popular */}
            <Card className="flex flex-col border-primary shadow-md relative">
              {/* Popular badge */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <Badge className="gap-1.5 bg-primary text-primary-foreground shadow-sm px-3 py-1">
                  <Star className="size-3 fill-current" />
                  Most Popular
                </Badge>
              </div>

              <CardHeader className="pb-4 pt-8">
                <CardTitle className="text-lg font-semibold tracking-tight">
                  {PRODUCTS.plus.name}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {PRODUCTS.plus.description}
                </CardDescription>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">${plusMonthly}</span>
                  <span className="text-sm text-muted-foreground">/ month</span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pb-6">
                <ul className="space-y-3">
                  {plusTierFeatures.map((f) => (
                    <FeatureRow key={f.label} {...f} />
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-0">
                <Button className="w-full" asChild>
                  <Link href="/wizard?plan=plus">
                    Start Plus
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Pro */}
            <Card className="flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold tracking-tight">
                  {PRODUCTS.pro.name}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {PRODUCTS.pro.description}
                </CardDescription>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">${proMonthly}</span>
                  <span className="text-sm text-muted-foreground">/ month</span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pb-6">
                <ul className="space-y-3">
                  {proTierFeatures.map((f) => (
                    <FeatureRow key={f.label} {...f} />
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-0">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/wizard?plan=pro">
                    Start Pro
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* ── Lifetime Card ─────────────────────────────────────────── */}
          <div className="mt-8">
            <Card
              className="overflow-hidden border-0"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.35 0.12 250) 0%, oklch(0.28 0.10 260) 100%)",
              }}
            >
              <CardContent className="p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Zap className="size-5 text-warning" />
                      <span className="text-lg font-semibold text-white">
                        {PRODUCTS.lifetime.name} Access
                      </span>
                      <Badge
                        variant="secondary"
                        className="bg-white/15 text-white border-white/20 text-xs"
                      >
                        Best Value
                      </Badge>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed max-w-lg">
                      All Pro features, forever. No recurring charges, no price hikes, no
                      subscriptions. Pay once, use HomeIQ for life.
                    </p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-1.5 mt-1">
                      {[
                        "Unlimited scenarios",
                        "All Pro features",
                        "Future updates included",
                        "Priority support",
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-1.5 text-xs text-white/80">
                          <Check className="size-3 text-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-start gap-3 sm:items-end shrink-0">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">${lifetimePrice}</span>
                      <span className="text-sm text-white/60">one-time</span>
                    </div>
                    <Button
                      className="h-11 px-6 bg-white text-primary hover:bg-white/90 active:scale-[0.98] transition-all"
                      asChild
                    >
                      <Link href="/wizard?plan=lifetime">
                        Get Lifetime Access
                        <ArrowRight className="ml-2 size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── Micro-Purchases ────────────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Or buy exactly what you need
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              One-time add-ons for your analysis. No subscription required.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(
              Object.entries(MICRO_PURCHASES) as [
                keyof typeof MICRO_PURCHASES,
                (typeof MICRO_PURCHASES)[keyof typeof MICRO_PURCHASES]
              ][]
            ).map(([, purchase]) => (
              <Card
                key={purchase.name}
                className="flex flex-col transition-shadow duration-200 hover:shadow-md"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold tracking-tight">
                      {purchase.name}
                    </CardTitle>
                    <span className="text-base font-bold text-primary">
                      ${(purchase.price / 100).toFixed(2)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {purchase.description}
                  </p>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    Add to Analysis
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison Table ───────────────────────────────────────────── */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Full feature comparison
            </h2>
          </div>

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-6 py-4 text-left font-medium text-foreground">Feature</th>
                    <th className="px-4 py-4 text-center font-medium text-muted-foreground">Free</th>
                    <th className="px-4 py-4 text-center font-medium text-primary">Plus</th>
                    <th className="px-4 py-4 text-center font-medium text-foreground">Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Readiness score", free: true, plus: true, pro: true },
                    { feature: "Cities analyzed", free: "1", plus: "5", pro: "5" },
                    { feature: "Buy vs invest projection", free: "5-year", plus: "20-year", pro: "20-year" },
                    { feature: "Timeline to readiness", free: true, plus: true, pro: true },
                    { feature: "PDF report", free: false, plus: true, pro: true },
                    { feature: "Email market alerts", free: false, plus: true, pro: true },
                    { feature: "Unlimited scenarios", free: false, plus: false, pro: true },
                    { feature: "Friend comparison", free: false, plus: false, pro: true },
                    { feature: "Sensitivity analysis", free: false, plus: false, pro: true },
                    { feature: "Priority data refresh", free: false, plus: false, pro: true },
                  ].map(({ feature, free, plus, pro }, idx) => (
                    <tr
                      key={feature}
                      className={cn(
                        "border-b border-border last:border-0",
                        idx % 2 === 0 ? "bg-background" : "bg-muted/20"
                      )}
                    >
                      <td className="px-6 py-3.5 text-foreground font-medium">{feature}</td>
                      {[free, plus, pro].map((val, colIdx) => (
                        <td key={colIdx} className="px-4 py-3.5 text-center">
                          {typeof val === "boolean" ? (
                            val ? (
                              <Check className="mx-auto size-4 text-accent" />
                            ) : (
                              <X className="mx-auto size-4 text-muted-foreground/40" />
                            )
                          ) : (
                            <span className="text-sm text-foreground font-medium">{val}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* ── Billing FAQ ────────────────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Billing questions
            </h2>
          </div>

          <Card>
            <CardContent className="p-6">
              {billingFaqs.map((faq) => (
                <BillingFaqItem key={faq.question} {...faq} />
              ))}
            </CardContent>
          </Card>

          <p className="mt-6 text-center text-xs text-muted-foreground leading-relaxed">
            Questions not answered here?{" "}
            <a
              href="mailto:support@homeiq.app"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              Contact support
            </a>
            . We typically respond within 24 hours.
          </p>
        </div>
      </section>

      {/* ── Bottom CTA ─────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Ready to find out if you're ready to buy?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              No credit card. No account. Just answers.
            </p>
            <Button size="lg" className="mt-6 h-12 px-8" asChild>
              <Link href="/wizard">
                Start Free Analysis
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
