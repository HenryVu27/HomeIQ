import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe/helpers";

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  try {
    const body = await req.json();
    const { priceId, userId } = body as { priceId: string; userId: string };

    if (!priceId || !userId) {
      return NextResponse.json(
        { error: "priceId and userId are required" },
        { status: 400 }
      );
    }

    // Retrieve the price to determine if it's recurring or one-time
    let price: import("stripe").Stripe.Price;
    try {
      const priceResponse = await stripe.prices.retrieve(priceId);
      price = priceResponse as unknown as import("stripe").Stripe.Price;
    } catch {
      return NextResponse.json(
        { error: "Invalid priceId" },
        { status: 400 }
      );
    }

    const isSubscription = price.type === "recurring";
    const mode = isSubscription ? "subscription" : "payment";

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      metadata: {
        userId,
      },
      success_url: `${baseUrl}/dashboard?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/pricing?checkout=canceled`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout session error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
