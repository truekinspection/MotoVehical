import { NextResponse } from "next/server";
import { BRAND_NAME } from "@/lib/constants";
import {
  getStripeServer,
  REPORT_CURRENCY,
  REPORT_PRICE_CENTS,
} from "@/lib/stripe-server";
import { paymentIntentBodySchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = paymentIntentBodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Missing required fields.",
        },
        { status: 400 },
      );
    }

    const { firstName, lastName, email, vin, phone } = parsed.data;

    if (!process.env.STRIPE_SECRET_KEY?.trim()) {
      return NextResponse.json(
        { success: false, message: "Stripe is not configured." },
        { status: 500 },
      );
    }

    const stripe = getStripeServer();

    const paymentIntent = await stripe.paymentIntents.create({
      amount: REPORT_PRICE_CENTS,
      currency: REPORT_CURRENCY,
      // API 2026-11-18.endive: payment_method_types is rejected; use Dashboard + Element wallets.
      automatic_payment_methods: { enabled: true },
      receipt_email: email,
      description: `${BRAND_NAME} — Full vehicle history report`,
      metadata: {
        vin,
        firstName,
        lastName,
        email,
        phone: phone ?? "",
      },
    });

    if (!paymentIntent.client_secret) {
      return NextResponse.json(
        { success: false, message: "Could not create payment intent." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error: unknown) {
    console.error("[create-payment-intent]", error);
    const message =
      error instanceof Error && error.message.trim()
        ? error.message
        : "Could not create payment intent.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
