import { NextResponse } from "next/server";

/** Placeholder — real Stripe webhook wiring is out of scope for the UI demo. */
export async function POST() {
  return NextResponse.json(
    { ok: false, message: "Stripe webhook not configured in this demo phase." },
    { status: 501 },
  );
}
