import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, BarChart2, MapPin } from "lucide-react";

interface CtaWizardProps {
  cityName: string;
  citySlug: string;
}

const ANALYSIS_FEATURES = [
  {
    icon: BarChart2,
    text: "Personalized buy vs. invest projection over 10 years",
  },
  {
    icon: CheckCircle2,
    text: "Full affordability timeline with salary raise modeling",
  },
  {
    icon: MapPin,
    text: "Side-by-side comparison across multiple cities",
  },
];

export function CtaWizard({ cityName }: CtaWizardProps) {
  return (
    <section className="rounded-2xl bg-gradient-to-br from-primary/8 via-primary/4 to-accent/8 border border-primary/15 p-6 sm:p-8">
      <div className="max-w-xl">
        {/* Heading */}
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Ready to see if{" "}
          <span className="text-primary">{cityName}</span> is right for you?
        </h2>

        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Connect your full financial picture — salary, savings, debt, and
          investments — to get a personalized HomeIQ analysis in minutes.
          No account required.
        </p>

        {/* Feature list */}
        <ul className="mt-5 space-y-3">
          {ANALYSIS_FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center mt-0.5">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm text-foreground leading-relaxed">{text}</span>
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            size="lg"
            className="font-semibold transition-all duration-150 active:scale-[0.98] shadow-sm"
          >
            <Link href="/wizard">
              Get Your Free Analysis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <p className="text-xs text-muted-foreground">
            Free forever — takes about 3 minutes
          </p>
        </div>
      </div>
    </section>
  );
}
