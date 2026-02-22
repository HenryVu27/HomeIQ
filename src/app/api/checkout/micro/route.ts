import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe/helpers";
import { MICRO_PURCHASES, type MicroPurchaseId } from "@/lib/stripe/config";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { purchaseId, userId } = body as { purchaseId: MicroPurchaseId; userId: string };

    if (!purchaseId || !userId) {
      return NextResponse.json(
        { error: "purchaseId and userId are required" },
        { status: 400 }
      );
    }

    const product = MICRO_PURCHASES[purchaseId];
    if (!product) {
      return NextResponse.json(
        { error: `Invalid purchaseId: "${purchaseId}"` },
        { status: 400 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: product.price,
            product_data: {
              name: product.name,
              description: product.description,
            },
          },
        },
      ],
      metadata: {
        purchaseId,
        userId,
      },
      success_url: `${baseUrl}/dashboard?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/pricing?checkout=canceled`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Micro-purchase checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
