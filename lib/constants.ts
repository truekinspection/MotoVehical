/**
 * Report checkout price — driven by env so Stripe PaymentIntent and UI stay in sync.
 * Prefer NEXT_PUBLIC_* so client components (checkout, pricing) can read it.
 */

function parsePriceCents(raw: string | undefined, fallback = 6900): number {
  const n = Number(raw?.trim());
  if (!Number.isFinite(n) || n < 50) return fallback;
  return Math.round(n);
}

function formatPriceDisplay(cents: number, currency: string): string {
  const amount = cents / 100;
  if (currency === "usd") {
    return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
  }
  const code = currency.toUpperCase();
  return Number.isInteger(amount)
    ? `${amount} ${code}`
    : `${amount.toFixed(2)} ${code}`;
}

export const REPORT_PRICE_CENTS = parsePriceCents(
  process.env.NEXT_PUBLIC_REPORT_PRICE_CENTS ?? process.env.REPORT_PRICE_CENTS,
);

export const REPORT_CURRENCY = (
  process.env.NEXT_PUBLIC_REPORT_CURRENCY ??
  process.env.REPORT_CURRENCY ??
  "usd"
)
  .trim()
  .toLowerCase() || "usd";

export const REPORT_PRICE_DISPLAY = formatPriceDisplay(
  REPORT_PRICE_CENTS,
  REPORT_CURRENCY,
);

export const BRAND_NAME = "MotoVehical";
export const BRAND_SUPPORT_EMAIL =
  process.env.OWNER_EMAIL?.trim() || "contact.motovehicle@gmail.com";
