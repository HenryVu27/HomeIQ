import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

const LAST_UPDATED = "February 21, 2026";

export default function PrivacyPage() {
  return (
    <PageContainer className="max-w-3xl py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          Last updated: {LAST_UPDATED}
        </p>
      </div>

      <Separator className="my-8" />

      <div className="space-y-10 text-sm leading-relaxed text-foreground">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            1. Introduction
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            HomeIQ (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting
            your privacy. This Privacy Policy explains how we collect, use,
            disclose, and safeguard your information when you use our website
            and services at homeiq.com (the &ldquo;Service&rdquo;). Please read this
            policy carefully. If you disagree with its terms, please discontinue
            use of the Service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            2. Information We Collect
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We collect information in the following ways:
          </p>

          <div className="space-y-4 pl-2">
            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                Financial Profile Data
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                When you use our analysis wizard, you may provide financial
                information including household income, savings, existing debts,
                target home price ranges, and investment preferences. This data
                is used solely to generate your personalized analysis.
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                Account &amp; Contact Information
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                If you create an account or subscribe to our email list, we
                collect your email address. For paid subscriptions, billing
                information is collected and processed directly by Stripe — we
                do not store your full payment card details.
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                Usage &amp; Analytics Data
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We automatically collect information about how you interact with
                the Service, including pages visited, features used, time spent,
                clicks, and wizard step completions. This is collected via
                PostHog, our analytics provider.
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                Technical Data
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We collect standard log data including your IP address, browser
                type, operating system, referring URLs, and device identifiers.
                This information is used for security, debugging, and improving
                the Service.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            3. How We Use Your Information
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We use the information we collect to:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-muted-foreground pl-2">
            <li>
              Provide, operate, and maintain the Service, including generating
              your housing readiness score, city comparisons, and buy-versus-invest analyses.
            </li>
            <li>
              Personalize your experience and remember your inputs across
              sessions.
            </li>
            <li>
              Send transactional emails (account confirmation, billing receipts)
              and, with your consent, product updates and newsletters.
            </li>
            <li>
              Analyze usage patterns to improve the Service, fix bugs, and
              develop new features.
            </li>
            <li>
              Detect and prevent fraudulent or unauthorized use of the Service.
            </li>
            <li>
              Comply with legal obligations and enforce our Terms of Service.
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            We do not sell, rent, or trade your personal information to third
            parties for their marketing purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            4. Data Storage &amp; Security
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Your data is stored in Supabase, a secure managed database platform.
            All data is encrypted at rest using AES-256 encryption and
            transmitted in transit over TLS. Supabase infrastructure is hosted
            on AWS and is SOC 2 Type II certified.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We implement appropriate technical and organizational measures to
            protect your information against unauthorized access, alteration,
            disclosure, or destruction. However, no method of transmission over
            the Internet or electronic storage is 100% secure. We cannot
            guarantee absolute security.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Financial profile data entered into the wizard is associated with
            your session or account. Anonymous session data may be retained for
            up to 90 days for analysis improvement purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            5. Third-Party Services
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We use the following third-party services, each with their own
            privacy policies:
          </p>

          <div className="space-y-4 pl-2">
            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                Stripe (Payment Processing)
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Stripe processes all subscription payments. When you pay, you
                interact directly with Stripe&apos;s PCI-DSS-compliant payment
                infrastructure. HomeIQ receives only a payment confirmation and
                a customer reference token — never your full card details.
                Stripe Privacy Policy:{" "}
                <a
                  href="https://stripe.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  stripe.com/privacy
                </a>
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                PostHog (Product Analytics)
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We use PostHog to understand how users interact with the
                Service. PostHog collects anonymized usage events and page
                views. We configure PostHog to only create user profiles for
                authenticated users (&ldquo;identified_only&rdquo; mode). You can opt out
                of analytics tracking by enabling Do Not Track in your browser.
                PostHog Privacy Policy:{" "}
                <a
                  href="https://posthog.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  posthog.com/privacy
                </a>
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                Supabase (Database &amp; Authentication)
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Supabase provides our backend database and authentication
                infrastructure. Your account and financial profile data is
                stored in Supabase&apos;s managed PostgreSQL database. Supabase
                Privacy Policy:{" "}
                <a
                  href="https://supabase.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  supabase.com/privacy
                </a>
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">
                Vercel (Hosting)
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                The Service is hosted on Vercel&apos;s edge network. Vercel may
                collect access logs and performance metrics as part of normal
                hosting operations. Vercel Privacy Policy:{" "}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  vercel.com/legal/privacy-policy
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            6. Cookies &amp; Tracking Technologies
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We use cookies and similar tracking technologies to operate the
            Service. Specifically:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-muted-foreground pl-2">
            <li>
              <strong className="text-foreground font-medium">
                Strictly necessary cookies:
              </strong>{" "}
              Session tokens required for authentication and maintaining your
              login state. These cannot be disabled without breaking the
              Service.
            </li>
            <li>
              <strong className="text-foreground font-medium">
                Analytics cookies:
              </strong>{" "}
              PostHog sets cookies to distinguish unique visitors and track
              sessions across page views. These are used only for aggregate
              analysis.
            </li>
            <li>
              <strong className="text-foreground font-medium">
                Preference cookies:
              </strong>{" "}
              We may store your wizard inputs and UI preferences (such as dark
              mode) in localStorage to improve your experience.
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            You can control cookie preferences through your browser settings.
            Note that disabling certain cookies may affect the functionality of
            the Service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            7. Your Rights &amp; Choices
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Depending on your location, you may have the following rights
            regarding your personal data:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-muted-foreground pl-2">
            <li>
              <strong className="text-foreground font-medium">Access:</strong>{" "}
              Request a copy of the personal data we hold about you.
            </li>
            <li>
              <strong className="text-foreground font-medium">
                Correction:
              </strong>{" "}
              Request that we correct inaccurate or incomplete data.
            </li>
            <li>
              <strong className="text-foreground font-medium">Deletion:</strong>{" "}
              Request that we delete your account and associated personal data.
              Note that some data may be retained to comply with legal
              obligations or resolve disputes.
            </li>
            <li>
              <strong className="text-foreground font-medium">Export:</strong>{" "}
              Request a machine-readable export of your financial profile data.
            </li>
            <li>
              <strong className="text-foreground font-medium">
                Opt-out of marketing:
              </strong>{" "}
              Unsubscribe from marketing emails at any time using the
              unsubscribe link in any email or by contacting us.
            </li>
            <li>
              <strong className="text-foreground font-medium">
                Analytics opt-out:
              </strong>{" "}
              Enable Do Not Track in your browser or use an ad blocker to
              prevent PostHog from collecting analytics data.
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            To exercise any of these rights, email us at{" "}
            <a
              href="mailto:privacy@homeiq.com"
              className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              privacy@homeiq.com
            </a>
            . We will respond to verified requests within 30 days.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            8. Data Retention
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We retain your personal data for as long as your account is active
            or as needed to provide the Service. If you close your account, we
            will delete your personal data within 90 days, except where
            retention is required by law (for example, billing records which
            may be retained for up to 7 years for tax compliance purposes).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            9. Children&apos;s Privacy
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The Service is not directed to individuals under the age of 18. We
            do not knowingly collect personal information from children under
            18. If you believe we have inadvertently collected information from
            a minor, please contact us immediately at{" "}
            <a
              href="mailto:privacy@homeiq.com"
              className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              privacy@homeiq.com
            </a>{" "}
            and we will take steps to delete it promptly.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            10. International Data Transfers
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            HomeIQ is based in the United States. If you access the Service
            from outside the US, your information may be transferred to and
            processed in the United States, where data protection laws may
            differ from those in your jurisdiction. By using the Service, you
            consent to this transfer.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            11. Changes to This Policy
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify
            you of significant changes by updating the &ldquo;Last updated&rdquo; date at
            the top of this page and, for material changes, by sending an email
            to registered users. We encourage you to review this Policy
            periodically. Your continued use of the Service after changes are
            posted constitutes your acceptance of the updated Policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            12. Contact Us
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions, concerns, or requests regarding this Privacy
            Policy or our data practices, please contact us:
          </p>
          <address className="not-italic text-muted-foreground leading-relaxed pl-2 border-l-2 border-border">
            <p>HomeIQ — Privacy Team</p>
            <p>
              Email:{" "}
              <a
                href="mailto:privacy@homeiq.com"
                className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                privacy@homeiq.com
              </a>
            </p>
            <p>Website: homeiq.com</p>
          </address>
        </section>
      </div>
    </PageContainer>
  );
}
