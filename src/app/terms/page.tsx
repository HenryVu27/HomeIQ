import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Terms of Service",
};

const LAST_UPDATED = "February 21, 2026";

export default function TermsPage() {
  return (
    <PageContainer className="max-w-3xl py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Terms of Service
        </h1>
        <p className="text-sm text-muted-foreground">
          Last updated: {LAST_UPDATED}
        </p>
      </div>

      <Separator className="my-8" />

      <div className="space-y-10 text-sm leading-relaxed text-foreground">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            1. Agreement to Terms
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing or using HomeIQ (&ldquo;the Service&rdquo;) at homeiq.com, you
            agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;). If you do
            not agree to these Terms, do not use the Service. These Terms apply
            to all visitors, users, and others who access or use the Service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            2. Service Description
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            HomeIQ is a financial analysis and educational tool that helps users
            understand their housing readiness, compare cities for housing
            affordability, and model buy-versus-invest scenarios. The Service
            generates estimates and projections based on data you provide and
            publicly available market data.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground font-medium">
              HomeIQ is not a financial advisor, mortgage lender, real estate
              broker, or licensed financial planner.
            </strong>{" "}
            All outputs — including readiness scores, city comparisons, and
            buy-versus-invest analyses — are informational estimates only and do
            not constitute financial, investment, tax, or legal advice. Always
            consult a qualified professional before making significant financial
            decisions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            3. User Responsibilities
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            To use the Service, you must be at least 18 years of age. You agree
            to:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-muted-foreground pl-2">
            <li>
              Provide accurate and complete financial information when using the
              analysis tools. The accuracy of all outputs depends entirely on
              the accuracy of the data you enter.
            </li>
            <li>
              Use the Service only for lawful purposes and in accordance with
              these Terms.
            </li>
            <li>
              Not attempt to reverse-engineer, scrape, or otherwise extract data
              or algorithms from the Service.
            </li>
            <li>
              Not use the Service to provide financial advice to third parties
              in any professional or commercial capacity.
            </li>
            <li>
              Maintain the confidentiality of your account credentials and
              notify us immediately of any unauthorized access.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            4. Disclaimer — Not Financial Advice
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            All calculations, scores, projections, and recommendations provided
            by HomeIQ are estimates based on general financial models and
            publicly available data. They are subject to significant uncertainty
            and may not reflect actual future outcomes.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            HomeIQ makes no representation or warranty that any analysis is
            complete, accurate, or suitable for your specific situation. Market
            conditions, interest rates, property values, and personal
            circumstances change continuously. Past performance and modeled
            outcomes are not indicative of future results.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Nothing on the Service constitutes a solicitation, recommendation,
            endorsement, or offer to buy or sell any security or financial
            product.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            5. Payment Terms
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Certain features of the Service may require a paid subscription.
            All payments are processed securely through Stripe, Inc. By
            subscribing, you authorize HomeIQ to charge your payment method on
            a recurring basis at the applicable subscription rate.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground font-medium">
              Cancellation:
            </strong>{" "}
            You may cancel your subscription at any time through your account
            settings. Cancellation takes effect at the end of the current
            billing period; you will retain access to paid features until that
            date. We do not provide prorated refunds for partial billing
            periods.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground font-medium">Refunds:</strong>{" "}
            Refund requests may be submitted within 7 days of a charge to{" "}
            <a
              href="mailto:support@homeiq.com"
              className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              support@homeiq.com
            </a>
            . Refunds are issued at our sole discretion.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            All prices are in US dollars and are exclusive of applicable taxes.
            HomeIQ reserves the right to change pricing with 30 days&apos; notice
            to subscribers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            6. Intellectual Property
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The Service and all of its original content, features, algorithms,
            scoring models, and functionality are and will remain the exclusive
            property of HomeIQ and its licensors. The HomeIQ name, logo, and
            all related marks are trademarks of HomeIQ.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            You retain ownership of any personal financial data you input into
            the Service. By using the Service, you grant HomeIQ a limited,
            non-exclusive license to process that data solely to provide the
            Service to you.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Share cards and analysis outputs generated by the Service may be
            shared for personal, non-commercial purposes with attribution to
            HomeIQ.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            7. Limitation of Liability
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            To the maximum extent permitted by applicable law, HomeIQ and its
            affiliates, officers, employees, agents, and licensors shall not be
            liable for any indirect, incidental, special, consequential, or
            punitive damages, including without limitation lost profits, lost
            data, loss of goodwill, or any financial losses arising out of or
            in connection with:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-muted-foreground pl-2">
            <li>
              Any financial decisions made in reliance on the Service&apos;s outputs.
            </li>
            <li>Inaccuracies in calculations or projections.</li>
            <li>
              Your use of or inability to use the Service for any reason.
            </li>
            <li>Unauthorized access to or alteration of your data.</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            In no event shall HomeIQ&apos;s total liability to you exceed the greater
            of (a) the amount you paid for the Service in the 12 months
            preceding the claim, or (b) $100 USD.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            8. Indemnification
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            You agree to defend, indemnify, and hold harmless HomeIQ and its
            affiliates from and against any claims, liabilities, damages,
            judgments, and expenses arising out of or related to your violation
            of these Terms or your use of the Service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            9. Termination
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            HomeIQ reserves the right to suspend or terminate your access to
            the Service at any time, with or without cause, and with or without
            notice. Upon termination, your right to use the Service ceases
            immediately. Provisions of these Terms that by their nature should
            survive termination shall survive.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            10. Changes to Terms
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We reserve the right to modify these Terms at any time. We will
            notify you of material changes by updating the &ldquo;Last updated&rdquo; date
            at the top of this page and, where appropriate, by email. Your
            continued use of the Service after changes are posted constitutes
            acceptance of the revised Terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            11. Governing Law
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            These Terms are governed by and construed in accordance with the
            laws of the State of Delaware, United States, without regard to its
            conflict of law provisions. Any disputes arising under these Terms
            shall be subject to the exclusive jurisdiction of the state and
            federal courts located in Delaware.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            12. Contact Information
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about these Terms, please contact us:
          </p>
          <address className="not-italic text-muted-foreground leading-relaxed pl-2 border-l-2 border-border">
            <p>HomeIQ</p>
            <p>
              Email:{" "}
              <a
                href="mailto:legal@homeiq.com"
                className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                legal@homeiq.com
              </a>
            </p>
            <p>Website: homeiq.com</p>
          </address>
        </section>
      </div>
    </PageContainer>
  );
}
