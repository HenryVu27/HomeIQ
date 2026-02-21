"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, DollarSign, Home, Zap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { TimelineChart } from "./timeline-chart";
import { AcceleratorList } from "./accelerator-list";
import { MetricRow } from "../city-comparison/metric-row";
import type { AffordabilityResult } from "@/lib/calc/types";

interface ReadinessTimelineViewProps {
  timelines: Record<string, AffordabilityResult>;
  cityNames: Record<string, string>;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ReadinessTimelineView({
  timelines,
  cityNames,
}: ReadinessTimelineViewProps) {
  const cityIds = Object.keys(timelines);

  const [selectedCity, setSelectedCity] = useState<string>(cityIds[0] ?? "");

  if (!cityIds.length) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Affordability Timeline
        </h2>
        <p className="text-sm text-muted-foreground">
          No timeline data available.
        </p>
      </section>
    );
  }

  const activeTimeline = timelines[selectedCity];

  const monthsToAfford = activeTimeline?.monthsToAfford ?? 0;
  const yearsToAfford = (monthsToAfford / 12).toFixed(1);

  return (
    <section className="flex flex-col gap-6">
      {/* Section header */}
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold tracking-tight">
          Affordability Timeline
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Month-by-month savings projection to reach your down payment and
          closing cost target for each city.
        </p>
      </div>

      {/* City selector tabs */}
      <Tabs
        value={selectedCity}
        onValueChange={setSelectedCity}
      >
        <TabsList className="flex-wrap h-auto">
          {cityIds.map((id) => (
            <TabsTrigger key={id} value={id} className="text-xs">
              {cityNames[id] ?? id}
            </TabsTrigger>
          ))}
        </TabsList>

        {cityIds.map((id) => (
          <TabsContent key={id} value={id} className="mt-6">
            <AnimatePresence mode="wait">
              {selectedCity === id && activeTimeline && (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex flex-col gap-6"
                >
                  {/* Chart card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">
                        Savings Progress — {cityNames[id] ?? id}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <TimelineChart timeline={activeTimeline.monthlyTimeline} />
                    </CardContent>
                  </Card>

                  {/* Key stats + Accelerators */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Key stats */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Key Stats</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex flex-col">
                          <MetricRow
                            icon={<Clock className="size-3.5" />}
                            label="Time to Afford"
                            value={`${yearsToAfford} yrs`}
                            subValue={`${monthsToAfford} months`}
                          />
                          <Separator />
                          <MetricRow
                            icon={<Home className="size-3.5" />}
                            label="Target Down Payment"
                            value={formatCurrency(activeTimeline.targetDownPayment)}
                          />
                          <Separator />
                          <MetricRow
                            icon={<DollarSign className="size-3.5" />}
                            label="Target Closing Costs"
                            value={formatCurrency(activeTimeline.targetClosingCosts)}
                          />
                          <Separator />
                          <MetricRow
                            icon={<DollarSign className="size-3.5" />}
                            label="Total Needed"
                            value={formatCurrency(
                              activeTimeline.targetDownPayment +
                                activeTimeline.targetClosingCosts
                            )}
                          />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Accelerators */}
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Zap className="size-4 text-amber-500" />
                          <CardTitle className="text-base">
                            Accelerators
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        {activeTimeline.accelerators.length > 0 ? (
                          <AcceleratorList
                            accelerators={activeTimeline.accelerators}
                          />
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            No accelerators identified for this city.
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
