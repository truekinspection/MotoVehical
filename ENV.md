# Motov environment variables

Copy into `.env` / Vercel project settings. Never commit secrets.

## App

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_URL` | Public site origin (trailing slash OK) |
| `NEXT_PUBLIC_APP_URL` | Preferred origin for email report links |
| `DATABASE_URL` | Neon / Postgres connection string |

## Email (Resend)

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `RESEND_EMAIL` | From address (e.g. `noreply@yourdomain.com`) |
| `OWNER_EMAIL` | Ops inbox for contact + purchase notifications |

## Stripe

| Variable | Purpose |
|---|---|
| `STRIPE_SECRET_KEY` | Server-only secret (`sk_test_…` / `sk_live_…`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Client publishable key (`pk_test_…` / `pk_live_…`) |
| `NEXT_PUBLIC_REPORT_PRICE_CENTS` | Report price in cents (default `6900` = $69). Used by UI + PaymentIntent. |
| `NEXT_PUBLIC_REPORT_CURRENCY` | ISO currency code (default `usd`) |

Example: set `NEXT_PUBLIC_REPORT_PRICE_CENTS=4900` for **$49**. Restart `next dev` after changing.

## ClearVIN

| Variable | Purpose |
|---|---|
| `CLEARVIN_ENV` | `test` or `production` (defaults: non-prod → test, `NODE_ENV=production` → production) |
| `CLEARVIN_TEST_TOKEN` | Static JWT for ClearVIN **test** mode |
| `CLEARVIN_EMAIL` | Vendor login email (production; also used by `/account-activity` stats) |
| `CLEARVIN_PASSWORD` | Vendor login password (production; also used by `/account-activity` stats) |

### Dev / test VIN policy

When `CLEARVIN_ENV=test` (or non-production without override), only approved ClearVIN documentation test VINs are accepted (see `lib/clearvin/constants.ts`). Real VINs are blocked so testing does not burn production credits.

### Production

Set `CLEARVIN_ENV=production`, live Stripe keys, and ClearVIN login credentials. Real VINs are allowed.
