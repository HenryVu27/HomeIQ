import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageContainer } from "@/components/layout/page-container";

export default function Home() {
  return (
    <PageContainer className="flex min-h-screen flex-col items-center justify-center gap-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          HomeIQ
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
          Housing Finance Intelligence — Should you buy? When? Where?
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 w-full max-w-2xl">
        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardContent className="p-6 text-center space-y-2">
            <div className="text-2xl font-bold text-primary">Score</div>
            <p className="text-sm text-muted-foreground">Readiness check</p>
          </CardContent>
        </Card>
        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardContent className="p-6 text-center space-y-2">
            <div className="text-2xl font-bold text-accent">Compare</div>
            <p className="text-sm text-muted-foreground">City rankings</p>
          </CardContent>
        </Card>
        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardContent className="p-6 text-center space-y-2">
            <div className="text-2xl font-bold text-success">Analyze</div>
            <p className="text-sm text-muted-foreground">Buy vs invest</p>
          </CardContent>
        </Card>
      </div>

      <Button size="lg" className="mt-4">
        Get Started
      </Button>
    </PageContainer>
  );
}
