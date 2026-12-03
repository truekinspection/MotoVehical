"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { handleReportRequest } from "@/actions/report";
import { fetchClearVinReport, verifyClearVinVin } from "@/actions/clearvin";
import { finalizeReportPurchase } from "@/actions/finalize-report-purchase";
import { PaymentWrapper } from "@/components/payment-wrapper";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { REPORT_PRICE_DISPLAY } from "@/lib/constants";
import {
  CLEARVIN_APPROVED_TEST_VINS,
  isClearVinTestMode,
} from "@/lib/clearvin/constants";
import {
  sanitizeEmail,
  sanitizeName,
  sanitizePhone,
  sanitizeVin,
} from "@/lib/input-sanitize";
import { getReportFormSchema } from "@/lib/validation/schemas";
import { getVinValidationError, normalizeVin } from "@/lib/vin-validation";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  phone: string;
  vin: string;
};

type OnboardingStep = "notify" | "validate" | "payment" | "generating";
type VinCheckStatus = "idle" | "loading" | "valid" | "invalid";

const DEMO_TEST_VIN = CLEARVIN_APPROVED_TEST_VINS[0] ?? "5TDYK3DC8DS290235";

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  vin: "",
};

export function CtaGetYourReport() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<OnboardingStep>("notify");
  const [vinInput, setVinInput] = useState("");
  const [vinStatus, setVinStatus] = useState<VinCheckStatus>("idle");
  const [vinError, setVinError] = useState<string | null>(null);
  const [vehicle, setVehicle] = useState<{
    year?: string;
    make?: string;
    model?: string;
  } | null>(null);
  const [notifyDone, setNotifyDone] = useState(false);
  const [generatingError, setGeneratingError] = useState<string | null>(null);

  const nameParts = form.name.trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ") || "";

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    let next = value;
    switch (key) {
      case "name":
        next = sanitizeName(value) as FormState[K];
        break;
      case "email":
        next = sanitizeEmail(value) as FormState[K];
        break;
      case "phone":
        next = sanitizePhone(value) as FormState[K];
        break;
      case "vin":
        next = sanitizeVin(value) as FormState[K];
        break;
      default: {
        const _exhaustive: never = key;
        void _exhaustive;
        break;
      }
    }
    setForm((prev) => ({ ...prev, [key]: next }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setFormError(null);
  }

  function validateFormLocal() {
    const result = getReportFormSchema.safeParse(form);
    if (result.success) {
      setErrors({});
      return true;
    }
    const next: Partial<FormState> = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (key === "name" || key === "email" || key === "phone" || key === "vin") {
        next[key] = issue.message;
      }
    }
    setErrors(next);
    return false;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!validateFormLocal()) return;

    setSubmitting(true);
    try {
      const result = await handleReportRequest(form);
      if (!result.success) {
        setFormError(result.error);
        return;
      }

      setNotifyDone(false);
      setStep("notify");
      setVinInput(sanitizeVin(form.vin));
      setVinStatus("idle");
      setVinError(null);
      setVehicle(null);
      setGeneratingError(null);
      setOpen(true);

      window.setTimeout(() => {
        setNotifyDone(true);
        setStep("validate");
      }, 700);
    } catch {
      setFormError("We could not start your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function continueFromVin() {
    const cleaned = normalizeVin(vinInput);
    setVinInput(cleaned);
    setVinError(null);

    const localErr = getVinValidationError(cleaned);
    if (localErr) {
      setVinStatus("invalid");
      setVinError(localErr);
      return;
    }

    setVinStatus("loading");
    try {
      const result = await verifyClearVinVin(cleaned);
      if (!result.success) {
        setVinStatus("invalid");
        setVinError(result.error || "VIN is invalid — enter a valid VIN.");
        return;
      }
      setVinStatus("valid");
      setVehicle({
        year: result.year,
        make: result.make,
        model: result.model,
      });
      setForm((prev) => ({ ...prev, vin: cleaned }));
      window.setTimeout(() => {
        setStep("payment");
      }, 700);
    } catch {
      setVinStatus("invalid");
      setVinError("VIN is invalid — enter a valid VIN.");
    }
  }

  async function onPaymentSuccess(paymentIntentId: string) {
    setStep("generating");
    setGeneratingError(null);
    const vin = normalizeVin(vinInput || form.vin);

    try {
      const report = await fetchClearVinReport(vin);
      if (!report.success || !report.html) {
        setGeneratingError(
          report.error ||
            "We could not retrieve your report. Please contact support.",
        );
        return;
      }

      const finalize = await finalizeReportPurchase({
        html: report.html,
        vin,
        clearvinReportId: report.reportId,
        customerEmail: form.email,
        customerDisplayName: form.name,
        customerPhone: form.phone,
        stripePaymentIntentId: paymentIntentId,
        vehicleYear: vehicle?.year,
        vehicleMake: vehicle?.make,
        vehicleModel: vehicle?.model,
      });

      if (!finalize.success) {
        setGeneratingError(finalize.error);
        return;
      }

      setOpen(false);
      router.push(
        `/report-preview?token=${encodeURIComponent(finalize.token)}&vin=${encodeURIComponent(vin)}`,
      );
    } catch {
      setGeneratingError(
        "Something went wrong while preparing your report. Please contact support.",
      );
    }
  }

  return (
    <section id="get-report" className="bg-background py-14 md:py-20">
      <Reveal className="mx-auto grid max-w-7xl overflow-hidden rounded-[1.5rem] bg-muted/60 lg:grid-cols-2">
        <div className="relative min-h-70 bg-brand-blue-ghost sm:min-h-90 lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80"
            alt="Rear view of a premium Porsche-class sports car"
            fill
            className="object-cover object-left"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
          <p className="text-sm text-muted-foreground">Everything You Need to Know</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Get Your Report
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">
              Ever wondered what a thorough vehicle history check really covers?
            </span>{" "}
            Enter your details and VIN to start a guided MotoVehical report for
            any passenger vehicle titled in the United States.
          </p>
          {isClearVinTestMode() ? (
            <p className="mt-3 rounded-xl bg-secondary px-3 py-2 text-xs text-muted-foreground">
              Dev/test mode: use an approved ClearVIN test VIN such as{" "}
              <button
                type="button"
                className="font-mono font-medium text-accent underline-offset-2 hover:underline"
                onClick={() => updateField("vin", DEMO_TEST_VIN)}
              >
                {DEMO_TEST_VIN}
              </button>
              .
            </p>
          ) : null}

          <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
            <Field
              id="name"
              label="Full name"
              value={form.name}
              error={errors.name}
              onChange={(v) => updateField("name", v)}
              placeholder="Jordan Lee"
              autoComplete="name"
              maxLength={80}
            />
            <Field
              id="email"
              label="Email"
              type="email"
              value={form.email}
              error={errors.email}
              onChange={(v) => updateField("email", v)}
              placeholder="you@email.com"
              autoComplete="email"
              maxLength={120}
            />
            <Field
              id="phone"
              label="US phone"
              type="tel"
              value={form.phone}
              error={errors.phone}
              onChange={(v) => updateField("phone", v)}
              placeholder="(555) 123-4567"
              autoComplete="tel"
              maxLength={20}
            />
            <Field
              id="vin"
              label="VIN"
              value={form.vin}
              error={errors.vin}
              onChange={(v) => updateField("vin", v)}
              placeholder={DEMO_TEST_VIN}
              autoComplete="off"
              className="font-mono tracking-wide uppercase"
              maxLength={17}
            />
            {formError ? (
              <p className="text-sm text-destructive" role="alert">
                {formError}
              </p>
            ) : null}
            <Button
              type="submit"
              className="mt-2 h-12 w-full rounded-full text-base font-bold sm:w-auto sm:px-10"
              size="lg"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="animate-spin" />
                  Submitting…
                </>
              ) : (
                "Get Report"
              )}
            </Button>
          </form>
        </div>
      </Reveal>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (step === "generating") return;
          setOpen(next);
          if (!next) setVinStatus("idle");
        }}
      >
        <DialogContent
          className="gap-5 p-6 sm:max-w-xl sm:p-8"
          showCloseButton={step !== "generating"}
        >
          {step === "notify" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">Saving your request…</DialogTitle>
                <DialogDescription className="text-sm">
                  We&apos;re notifying our team and preparing the VIN check step.
                </DialogDescription>
              </DialogHeader>
              <div className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-6 text-secondary-foreground">
                {notifyDone ? (
                  <CheckCircle2 className="size-5 text-success" />
                ) : (
                  <Loader2 className="size-5 animate-spin text-accent" />
                )}
                <p className="text-sm font-medium">
                  {notifyDone
                    ? "Request saved. Continue to Check VIN."
                    : "Saving request…"}
                </p>
              </div>
            </>
          )}

          {step === "validate" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl md:text-2xl">
                  Check VIN
                </DialogTitle>
                <DialogDescription className="text-sm md:text-[15px]">
                  Confirm the 17-character VIN with ClearVIN before payment.
                  {isClearVinTestMode() ? (
                    <>
                      {" "}
                      Test VIN:{" "}
                      <button
                        type="button"
                        className="font-medium text-accent underline-offset-2 hover:underline"
                        onClick={() => {
                          setVinInput(DEMO_TEST_VIN);
                          setVinStatus("idle");
                          setVinError(null);
                        }}
                      >
                        {DEMO_TEST_VIN}
                      </button>
                    </>
                  ) : null}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3">
                <Label
                  htmlFor="modal-vin"
                  className="text-xs font-semibold tracking-wide uppercase"
                >
                  VIN
                </Label>
                <Input
                  id="modal-vin"
                  value={vinInput}
                  onChange={(e) => {
                    setVinInput(sanitizeVin(e.target.value));
                    setVinStatus("idle");
                    setVinError(null);
                  }}
                  className="h-12 font-mono text-base tracking-wide uppercase"
                  maxLength={17}
                  disabled={vinStatus === "loading" || vinStatus === "valid"}
                  aria-invalid={vinStatus === "invalid"}
                />

                {vinStatus === "loading" ? (
                  <div className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                    <Loader2 className="size-4 animate-spin text-accent" />
                    Checking your VIN with ClearVIN…
                  </div>
                ) : null}
                {vinStatus === "valid" ? (
                  <div className="flex items-center gap-2 rounded-xl bg-success/10 px-4 py-3 text-sm text-foreground">
                    <CheckCircle2 className="size-4 text-success" />
                    VIN is valid — continue to payment
                    {vehicle?.year || vehicle?.make || vehicle?.model
                      ? ` (${[vehicle.year, vehicle.make, vehicle.model].filter(Boolean).join(" ")})`
                      : ""}
                    .
                  </div>
                ) : null}
                {vinStatus === "invalid" ? (
                  <div className="flex items-center gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    <XCircle className="size-4 shrink-0" />
                    {vinError || "VIN is invalid — enter a valid VIN."}
                  </div>
                ) : null}
              </div>

              <DialogFooter className="sm:justify-end">
                <Button
                  type="button"
                  className="h-12 rounded-full px-8 text-base font-bold"
                  onClick={continueFromVin}
                  disabled={vinStatus === "loading" || vinStatus === "valid"}
                >
                  {vinStatus === "loading" ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Checking…
                    </>
                  ) : (
                    "Check VIN"
                  )}
                </Button>
              </DialogFooter>
            </>
          )}

          {step === "payment" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">Checkout</DialogTitle>
                <DialogDescription>
                  Secure Stripe payment — card only, no billing address required.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-card p-4 text-sm">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-medium">MotoVehical Full Report</span>
                    <span className="font-bold">{REPORT_PRICE_DISPLAY}</span>
                  </div>
                  <p>
                    <span className="text-muted-foreground">Name:</span>{" "}
                    {form.name}
                  </p>
                  <p className="mt-1">
                    <span className="text-muted-foreground">Email:</span>{" "}
                    {form.email}
                  </p>
                  <p className="mt-1 font-mono text-xs">
                    <span className="font-sans text-muted-foreground">VIN:</span>{" "}
                    {normalizeVin(vinInput || form.vin)}
                  </p>
                </div>

                <PaymentWrapper
                  firstName={firstName}
                  lastName={lastName || "Customer"}
                  email={form.email}
                  phone={form.phone}
                  vin={normalizeVin(vinInput || form.vin)}
                  enabled
                  onSuccess={onPaymentSuccess}
                />

                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5" />
                  Payments are processed securely by Stripe.
                </p>
              </div>
            </>
          )}

          {step === "generating" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">
                  Preparing your report
                </DialogTitle>
                <DialogDescription>
                  Verifying payment and fetching your ClearVIN report. Keep this
                  tab open…
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col items-center gap-4 py-6">
                {generatingError ? (
                  <p className="text-center text-sm text-destructive" role="alert">
                    {generatingError}
                  </p>
                ) : (
                  <>
                    <Loader2 className="size-10 animate-spin text-accent" />
                    <p className="text-sm text-muted-foreground">
                      Generating your vehicle history report…
                    </p>
                  </>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  autoComplete,
  className,
  maxLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  className?: string;
  maxLength?: number;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        className={cn("h-11 rounded-xl", className)}
        onChange={(e) => onChange(e.target.value)}
      />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
