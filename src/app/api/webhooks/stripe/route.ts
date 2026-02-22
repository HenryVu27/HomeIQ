import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/helpers";
import { createAdminClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const rawBody = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Webhook signature verification failed:", message);
    return NextResponse.json({ error: `Webhook error: ${message}` }, { status: 400 });
  }

  const supabase = await createAdminClient();

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;

        if (!userId) {
          console.warn("checkout.session.completed: missing userId in metadata");
          break;
        }

        if (session.mode === "subscription") {
          const stripeCustomerId =
            typeof session.customer === "string"
              ? session.customer
              : session.customer?.id ?? null;

          const stripeSubscriptionId =
            typeof session.subscription === "string"
              ? session.subscription
              : session.subscription?.id ?? null;

          // Upsert customer record
          if (stripeCustomerId) {
            await supabase.from("customers").upsert(
              { user_id: userId, stripe_customer_id: stripeCustomerId },
              { onConflict: "user_id" }
            );
          }

          // Fetch full subscription to get period dates and price
          if (stripeSubscriptionId) {
            const subResponse = await stripe.subscriptions.retrieve(stripeSubscriptionId);
            // Stripe v20 SDK types differ from runtime shape; use any for period fields
            const sub = subResponse as any;
            const item = sub.items?.data?.[0];

            await supabase.from("subscriptions").insert({
              user_id: userId,
              stripe_subscription_id: stripeSubscriptionId,
              status: sub.status ?? "active",
              price_id: item?.price?.id ?? null,
              current_period_start: sub.current_period_start
                ? new Date(sub.current_period_start * 1000).toISOString()
                : new Date().toISOString(),
              current_period_end: sub.current_period_end
                ? new Date(sub.current_period_end * 1000).toISOString()
                : new Date().toISOString(),
            });
          }
        } else if (session.mode === "payment") {
          const purchaseId = session.metadata?.purchaseId ?? null;
          const stripePaymentId =
            typeof session.payment_intent === "string"
              ? session.payment_intent
              : session.payment_intent?.id ?? null;

          await supabase.from("purchases").insert({
            user_id: userId,
            stripe_payment_id: stripePaymentId,
            product_type: purchaseId,
            amount: session.amount_total ?? 0,
            status: "completed",
          });
        }

        break;
      }

      case "customer.subscription.updated": {
        const subUpdated = event.data.object as any;

        await supabase
          .from("subscriptions")
          .update({
            status: subUpdated.status,
            current_period_end: subUpdated.current_period_end
              ? new Date(subUpdated.current_period_end * 1000).toISOString()
              : new Date().toISOString(),
          })
          .eq("stripe_subscription_id", subUpdated.id);

        break;
      }

      case "customer.subscription.deleted": {
        const subDeleted = event.data.object as any;

        await supabase
          .from("subscriptions")
          .update({ status: "canceled" })
          .eq("stripe_subscription_id", subDeleted.id);

        break;
      }

      default:
        // Unhandled event types — do not fail
        console.log(`Unhandled Stripe event type: ${event.type}`);
        break;
    }
  } catch (err) {
    console.error("Error processing webhook event:", err);
    // Return 200 so Stripe does not retry on application-level errors
    return NextResponse.json({ received: true, error: "Internal processing error" }, { status: 200 });
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
