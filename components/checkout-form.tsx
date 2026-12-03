"use client";

import { FormEvent, useState } from "react";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { REPORT_PRICE_DISPLAY } from "@/lib/constants";

type CheckoutFormProps = {
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  onSuccess: (paymentIntentId: string) => void | Promise<void>;
};

function checkoutErrorMessage(error: unknown, fallback: string): string {
  if (!error) return fallback;
  if (typeof error === "string" && error.trim()) return error.trim();
  if (typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message.trim();
  }
  return fallback;
}

export function CheckoutForm({
  customerName,
  customerEmail,
  customerPhone,
  onSuccess,
}: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: "if_required",
        confirmParams: {
          receipt_email: customerEmail || undefined,
          return_url:
            typeof window !== "undefined"
              ? `${window.location.origin}/#get-report`
              : undefined,
        },
      });

      if (error) {
        setErrorMessage(
          checkoutErrorMessage(
            error,
            "Payment could not be completed. Please try again.",
          ),
        );
        return;
      }

      if (paymentIntent?.status === "succeeded" && paymentIntent.id) {
        await onSuccess(paymentIntent.id);
        return;
      }

      const status =
        paymentIntent && "status" in paymentIntent
          ? String(paymentIntent.status)
          : null;
      setErrorMessage(
        status
          ? `Payment did not complete (status: ${status}). Please try again or use a different card.`
          : "Payment did not complete. Please try again or use a different card.",
      );
    } catch (e) {
      console.error("[CheckoutForm]", e);
      setErrorMessage(
        checkoutErrorMessage(
          e,
          "An unexpected error occurred. Please try again.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement
        options={{
          layout: "tabs",
          // Let Stripe show Link + billing fields (name/email/phone/ZIP).
          // Hiding fields with "never" without passing them on confirm breaks endive.
          defaultValues: {
            billingDetails: {
              name: customerName,
              email: customerEmail,
              phone: customerPhone,
              address: { country: "US" },
            },
          },
        }}
      />
      {errorMessage ? (
        <p className="text-sm text-destructive" role="alert">
          {errorMessage}
        </p>
      ) : null}
      <Button
        type="submit"
        disabled={!stripe || !elements || submitting}
        className="h-12 w-full rounded-full text-base font-bold"
      >
        {submitting ? (
          <>
            <Loader2 className="animate-spin" />
            Processing…
          </>
        ) : (
          `Pay ${REPORT_PRICE_DISPLAY}`
        )}
      </Button>
    </form>
  );
}
