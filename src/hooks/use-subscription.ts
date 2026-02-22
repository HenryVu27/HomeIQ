"use client";
import { useState, useEffect } from "react";
import { useAuth } from "./use-auth";
import { createClient } from "@/lib/supabase/client";

export type Tier = "free" | "plus" | "pro" | "lifetime";

interface Subscription {
  tier: Tier;
  isActive: boolean;
  expiresAt: string | null;
}

export function useSubscription() {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription>({
    tier: "free",
    isActive: true,
    expiresAt: null,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setSubscription({ tier: "free", isActive: true, expiresAt: null });
      return;
    }

    setIsLoading(true);
    const supabase = createClient();
    supabase
      .from("subscriptions")
      .select("*, prices(*, products(*))")
      .eq("user_id", user.id)
      .eq("status", "active")
      .single()
      .then(({ data }: any) => {
        if (data) {
          const productName =
            (data.prices as any)?.products?.name?.toLowerCase() ?? "free";
          const tier = (
            ["plus", "pro", "lifetime"].includes(productName) ? productName : "free"
          ) as Tier;
          setSubscription({
            tier,
            isActive: true,
            expiresAt: data.current_period_end,
          });
        }
        setIsLoading(false);
      });
  }, [user]);

  return { ...subscription, isLoading };
}
