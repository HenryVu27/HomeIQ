"use client";

import { useState } from "react";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface EmailCaptureProps {
  citySlug?: string;
  variant?: "inline" | "card";
}

type SubmitState = "idle" | "loading" | "success" | "error";

export function EmailCapture({ citySlug, variant = "inline" }: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) return;

    setState("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/subscribe/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          cityInterests: citySlug ? [citySlug] : [],
        }),
      });

      const data = (await res.json()) as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        setState("error");
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setState("success");
    } catch {
      setState("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  const formContent = (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      {state === "success" ? (
        <div className="flex items-center gap-2 text-sm text-foreground">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" aria-hidden="true" />
          <span>You&apos;re in! We&apos;ll keep you posted.</span>
        </div>
      ) : (
        <div className="space-y-2">
          <div
            className={cn(
              "flex gap-2",
              variant === "card" && "flex-col sm:flex-row"
            )}
          >
            <Input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={state === "loading"}
              required
              aria-label="Email address"
              aria-describedby={state === "error" ? "email-error" : undefined}
              className={cn(
                "min-w-0 flex-1 transition-colors duration-150",
                state === "error" && "border-destructive focus-visible:ring-destructive"
              )}
            />
            <Button
              type="submit"
              disabled={state === "loading" || !email.trim()}
              className="shrink-0 transition-colors duration-150 active:scale-[0.98]"
            >
              {state === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Subscribing...
                </>
              ) : (
                <>
                  <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                  Get Updates
                </>
              )}
            </Button>
          </div>

          {state === "error" && errorMessage && (
            <p
              id="email-error"
              role="alert"
              className="text-xs text-destructive leading-relaxed"
            >
              {errorMessage}
            </p>
          )}

          <p className="text-xs text-muted-foreground">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      )}
    </form>
  );

  if (variant === "card") {
    return (
      <Card className="transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-base">Stay in the loop</CardTitle>
          <CardDescription>
            Get notified when we add new cities, market updates, and housing
            insights — straight to your inbox.
          </CardDescription>
        </CardHeader>
        <CardContent>{formContent}</CardContent>
      </Card>
    );
  }

  // inline variant
  return (
    <div className="w-full">
      {formContent}
    </div>
  );
}
