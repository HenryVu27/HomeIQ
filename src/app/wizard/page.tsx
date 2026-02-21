import { WizardShell } from "@/components/wizard/wizard-shell";
import { PageContainer } from "@/components/layout/page-container";

export const metadata = {
  title: "Financial Wizard",
  description: "Enter your financial details to get personalized housing analysis",
};

export default function WizardPage() {
  return (
    <PageContainer className="py-6 sm:py-10">
      <WizardShell />
    </PageContainer>
  );
}
