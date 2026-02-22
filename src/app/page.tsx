"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  BarChart3,
  TrendingUp,
  Check,
  ArrowRight,
  Star,
  ChevronDown,
  Sparkles,
  Calculator,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Animation helpers
// ---------------------------------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function FadeSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeUp} transition={{ duration: 0.4, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// FAQ Item
// ---------------------------------------------------------------------------

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        aria-expanded={open}
      >
        <span>{question}</span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          open ? "max-h-48 pb-5" : "max-h-0"
        )}
      >
        <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Score ring mockup (static SVG)
// ---------------------------------------------------------------------------

function ScoreRingMockup() {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const score = 72;
  const dashOffset = circumference * (1 - score / 100);

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width="136" height="136" viewBox="0 0 136 136" className="-rotate-90">
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          className="text-muted"
        />
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="text-primary"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page data
// ---------------------------------------------------------------------------

const features = [
  {
    icon: Shield,
    title: "Housing Readiness Score",
    description:
      "Know exactly where you stand with our 6-category assessment (0–100). See what's holding you back and what to fix first.",
    color: "text-primary",
    bg: "bg-primary/8",
  },
  {
    icon: BarChart3,
    title: "City Comparison",
    description:
      "Compare up to 5 cities side-by-side on affordability, monthly costs, and long-term growth potential.",
    color: "text-accent",
    bg: "bg-accent/8",
  },
  {
    icon: TrendingUp,
    title: "Buy vs Invest Analysis",
    description:
      "See whether buying or investing your down payment wins over 20 years — modeled with real market assumptions.",
    color: "text-warning",
    bg: "bg-warning/8",
  },
];

const steps = [
  {
    number: "01",
    icon: Calculator,
    title: "Enter Your Finances",
    description: "Salary, savings, debts, investments — takes 3 minutes. No account required.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Pick Your Cities",
    description: "Choose up to 5 cities you're considering. We pull live market data automatically.",
  },
  {
    number: "03",
    icon: Clock,
    title: "Get Your Roadmap",
    description: "Instant analysis with your score, timeline, city rankings, and actionable steps.",
  },
];

const faqs = [
  {
    question: "Is this really free?",
    answer:
      "Yes. The core analysis — readiness score, timeline, and single-city buy vs invest (5-year) — is completely free, no credit card required. Optional upgrades unlock multi-city comparisons, PDF reports, and extended 20-year projections.",
  },
  {
    question: "Is my data safe?",
    answer:
      "All data is encrypted in transit and at rest. We never sell your personal information. Your financial inputs are used solely to generate your analysis and are not shared with third parties.",
  },
  {
    question: "How accurate are the calculations?",
    answer:
      "Our models use publicly available market data, historical appreciation rates, and standard mortgage amortization formulas. While no projection is guaranteed, the methodology is grounded in established real estate finance principles. Results are estimates, not predictions.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No account is needed for your first analysis. Creating a free account lets you save results, revisit them later, and receive market update alerts.",
  },
  {
    question: "Is this financial advice?",
    answer:
      "No. HomeIQ is an informational tool designed to help you think clearly about a complex decision. It is not financial, legal, or tax advice. Please consult a qualified professional before making any major financial decisions.",
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Background gradient */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.35 0.12 250 / 0.10) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 85% 60%, oklch(0.55 0.18 155 / 0.06) 0%, transparent 60%)",
          }}
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1 text-xs font-medium">
                <Sparkles className="size-3 text-accent" />
                Free housing finance analysis
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
              className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              Should you buy a home?{" "}
              <span className="text-primary">When? Where?</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.16 }}
              className="mt-6 text-lg text-muted-foreground leading-relaxed sm:text-xl"
            >
              Stop guessing. Let math guide your biggest financial decision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.24 }}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            >
              <Button size="lg" className="h-12 px-8 text-base" asChild>
                <Link href="/wizard">
                  Start Free Analysis
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base" asChild>
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Social Proof Bar ─────────────────────────────────────────────── */}
      <FadeSection className="border-y border-border bg-muted/40 py-5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-warning text-warning" />
                ))}
              </div>
              <span className="text-sm font-medium text-foreground">
                Trusted by 12,000+ homebuyers
              </span>
            </div>
            <div className="h-4 w-px bg-border hidden sm:block" aria-hidden />
            <Badge variant="secondary" className="gap-1.5 text-xs font-medium py-1">
              <Check className="size-3 text-accent" />
              No credit card required
            </Badge>
            <div className="h-4 w-px bg-border hidden sm:block" aria-hidden />
            <span className="text-xs text-muted-foreground">
              Not financial advice — informational only
            </span>
          </div>
        </div>
      </FadeSection>

      {/* ── Feature Cards ────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeSection className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Everything you need to decide with confidence
            </h2>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Three powerful tools, one streamlined analysis. Built for real people making real decisions.
            </p>
          </FadeSection>

          <StaggerSection className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description, color, bg }) => (
              <StaggerItem key={title}>
                <Card className="h-full transition-shadow duration-200 hover:shadow-md">
                  <CardHeader className="pb-3">
                    <div className={cn("mb-3 inline-flex size-11 items-center justify-center rounded-lg", bg)}>
                      <Icon className={cn("size-5", color)} />
                    </div>
                    <CardTitle className="text-base font-semibold tracking-tight">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">{description}</CardDescription>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerSection>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="border-y border-border bg-muted/30 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeSection className="mb-14 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              How it works
            </h2>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              From zero to full analysis in under 5 minutes.
            </p>
          </FadeSection>

          <StaggerSection className="grid gap-8 sm:grid-cols-3">
            {steps.map(({ number, icon: Icon, title, description }, idx) => (
              <StaggerItem key={number} className="relative">
                {/* Connector line (desktop only) */}
                {idx < steps.length - 1 && (
                  <div
                    aria-hidden
                    className="absolute left-full top-6 hidden h-px w-full -translate-x-1/2 bg-border sm:block"
                    style={{ width: "calc(100% - 3rem)" }}
                  />
                )}
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="relative">
                    <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                      <Icon className="size-6" />
                    </div>
                    <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-card border border-border text-[10px] font-bold text-primary">
                      {idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">{title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerSection>
        </div>
      </section>

      {/* ── Interactive Preview Section ──────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeSection className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              See what you'll get
            </h2>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              Real output from HomeIQ — personalized to your finances and goals.
            </p>
          </FadeSection>

          <StaggerSection className="grid gap-6 sm:grid-cols-3">
            {/* Preview 1: Score Ring */}
            <StaggerItem>
              <Card className="overflow-hidden transition-shadow duration-200 hover:shadow-md">
                <CardHeader className="pb-2">
                  <Badge variant="secondary" className="w-fit text-xs">Readiness Score</Badge>
                  <CardTitle className="text-base font-semibold tracking-tight">
                    Your housing readiness
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center py-6">
                  <div className="relative flex items-center justify-center">
                    <ScoreRingMockup />
                    <div className="absolute flex flex-col items-center">
                      <span className="text-3xl font-bold text-foreground">72</span>
                      <span className="text-xs text-muted-foreground">/ 100</span>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-1.5 w-full">
                    {[
                      { label: "Income", value: "Strong", color: "text-accent" },
                      { label: "Savings", value: "On track", color: "text-accent" },
                      { label: "Debt", value: "Needs work", color: "text-warning" },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">{label}</span>
                        <span className={cn("font-medium", color)}>{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>

            {/* Preview 2: Timeline */}
            <StaggerItem>
              <Card className="overflow-hidden transition-shadow duration-200 hover:shadow-md">
                <CardHeader className="pb-2">
                  <Badge variant="secondary" className="w-fit text-xs">Timeline</Badge>
                  <CardTitle className="text-base font-semibold tracking-tight">
                    When you'll be ready
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-primary">18</span>
                      <span className="text-lg text-muted-foreground">months</span>
                    </div>
                    <p className="text-sm text-muted-foreground text-center">
                      At your current savings rate
                    </p>
                    <div className="w-full mt-2 space-y-2">
                      {[
                        { label: "Down payment gap", value: "$12,400", progress: 68 },
                        { label: "Emergency fund", value: "$3,200", progress: 85 },
                        { label: "DTI ratio", value: "38%", progress: 55 },
                      ].map(({ label, value, progress }) => (
                        <div key={label} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">{label}</span>
                            <span className="font-medium text-foreground">{value}</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>

            {/* Preview 3: City Comparison */}
            <StaggerItem>
              <Card className="overflow-hidden transition-shadow duration-200 hover:shadow-md">
                <CardHeader className="pb-2">
                  <Badge variant="secondary" className="w-fit text-xs">City Comparison</Badge>
                  <CardTitle className="text-base font-semibold tracking-tight">
                    Best cities for you
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <div className="space-y-3">
                    {[
                      { city: "Austin, TX", score: 84, monthly: "$2,410", rank: 1 },
                      { city: "Raleigh, NC", score: 79, monthly: "$2,180", rank: 2 },
                      { city: "Nashville, TN", score: 71, monthly: "$2,650", rank: 3 },
                    ].map(({ city, score, monthly, rank }) => (
                      <div
                        key={city}
                        className={cn(
                          "flex items-center gap-3 rounded-lg p-3 transition-colors",
                          rank === 1 ? "bg-primary/8 border border-primary/20" : "bg-muted/50"
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-6 items-center justify-center rounded-full text-xs font-bold",
                            rank === 1
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted-foreground/20 text-muted-foreground"
                          )}
                        >
                          {rank}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{city}</p>
                          <p className="text-xs text-muted-foreground">{monthly}/mo</p>
                        </div>
                        <span
                          className={cn(
                            "text-sm font-semibold",
                            rank === 1 ? "text-primary" : "text-muted-foreground"
                          )}
                        >
                          {score}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          </StaggerSection>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <FadeSection className="mb-10 text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Frequently asked questions
              </h2>
            </FadeSection>

            <FadeSection delay={0.1}>
              <Card>
                <CardContent className="p-6">
                  {faqs.map((faq) => (
                    <FaqItem key={faq.question} {...faq} />
                  ))}
                </CardContent>
              </Card>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <div
              className="relative overflow-hidden rounded-2xl p-12 text-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.35 0.12 250) 0%, oklch(0.28 0.10 260) 100%)",
              }}
            >
              {/* Subtle mesh overlay */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 80%, oklch(0.55 0.18 155) 0%, transparent 50%), radial-gradient(circle at 80% 20%, oklch(0.70 0.15 85) 0%, transparent 50%)",
                }}
              />

              <div className="relative z-10">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Your future home is waiting.
                  <br />
                  Do the math first.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/70">
                  Free to start. No credit card. No account required.
                </p>
                <Button
                  size="lg"
                  className="mt-8 h-12 px-8 text-base bg-white text-primary hover:bg-white/90 active:scale-[0.98] transition-all"
                  asChild
                >
                  <Link href="/wizard">
                    Start Free Analysis
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>
    </div>
  );
}
