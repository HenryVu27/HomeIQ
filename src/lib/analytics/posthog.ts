import posthog from "posthog-js";

export function initPostHog() {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;

  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    person_profiles: "identified_only",
    capture_pageview: true,
    capture_pageleave: true,
    loaded: (ph) => {
      if (process.env.NODE_ENV === "development") ph.debug();
    },
  });
}

export function trackEvent(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  posthog.capture(event, properties);
}

export function identifyUser(userId: string, traits?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  posthog.identify(userId, traits);
}

// Pre-defined event names for consistency
export const EVENTS = {
  WIZARD_STARTED: "wizard_started",
  WIZARD_STEP_COMPLETED: "wizard_step_completed",
  WIZARD_COMPLETED: "wizard_completed",
  ANALYSIS_RUN: "analysis_run",
  SHARE_CARD_GENERATED: "share_card_generated",
  SHARE_LINK_COPIED: "share_link_copied",
  AFFILIATE_CLICKED: "affiliate_clicked",
  CITY_PAGE_VIEWED: "city_page_viewed",
  QUICK_ANALYSIS_USED: "quick_analysis_used",
  CHECKOUT_STARTED: "checkout_started",
  COMPARE_CREATED: "compare_created",
} as const;
