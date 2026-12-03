"use client";

import { useEffect, useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { Loader2 } from "lucide-react";
import { CheckoutForm } from "@/components/checkout-form";
import { stripePromise } from "@/lib/stripe";

type PaymentWrapperProps = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  vin: string;
  enabled: boolean;
  onSuccess: (paymentIntentId: string) => void | Promise<void>;
};

export function PaymentWrapper({
  firstName,
  lastName,
  email,
  phone,
  vin,
  enabled,
  onSuccess,
}: PaymentWrapperProps) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setClientSecret(null);
      setLoadError(null);
      setLoading(false);
      return;
    }

    const fn = firstName.trim();
    const ln = lastName.trim();
    const em = email.trim();
    const v = vin.trim();

    if (!fn || !em || !v) {
      setClientSecret(null);
      setLoadError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setLoadError(null);

    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const res = await fetch("/api/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              firstName: fn,
              lastName: ln || "Customer",
              email: em,
              vin: v,
              phone: phone?.trim() || undefined,
            }),
          });
          const json = (await res.json()) as {
            success?: boolean;
            clientSecret?: string;
            message?: string;
          };
          if (cancelled) return;
          if (!res.ok || !json.clientSecret) {
            setClientSecret(null);
            setLoadError(
              typeof json.message === "string"
                ? json.message
                : "Could not start checkout.",
            );
            return;
          }
          setClientSecret(json.clientSecret);
        } catch (e) {
          console.error("[PaymentWrapper]", e);
          if (!cancelled) {
            setClientSecret(null);
            setLoadError(
              e instanceof Error && e.message.trim()
                ? e.message
                : "Could not start checkout. Please try again.",
            );
          }
        } finally {
          if (!cancelled) setLoading(false);
        }
      })();
    }, 400);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [enabled, firstName, lastName, email, phone, vin]);

  if (!enabled) return null;

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
        <Loader2 className="size-5 animate-spin text-accent" />
        Preparing secure checkout…
      </div>
    );
  }

  if (loadError) {
    return (
      <p className="pt-2 text-sm text-destructive" role="alert">
        {loadError}
      </p>
    );
  }

  if (!clientSecret) return null;

  if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
    return (
      <p className="text-sm text-destructive">
        Stripe is not configured. Please contact support.
      </p>
    );
  }

  return (
    <Elements
      key={clientSecret}
      stripe={stripePromise}
      options={{
        clientSecret,
        appearance: { theme: "stripe" },
      }}
    >
      <CheckoutForm
        customerName={`${firstName.trim()} ${lastName.trim()}`.trim()}
        customerEmail={email.trim()}
        customerPhone={phone?.trim() || undefined}
        onSuccess={onSuccess}
      />
    </Elements>
  );
}
