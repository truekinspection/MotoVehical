"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  ShieldCheck,
  WalletCards,
  XCircle,
} from "lucide-react";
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
import {
  createDummyReport,
  DEMO_VIN,
  REPORT_STORAGE_KEY,
} from "@/lib/dummy-report";
import {
  isSafeEmail,
  isSafeName,
  isSafePhone,
  isSafeVin,
  sanitizeEmail,
  sanitizeName,
  sanitizePhone,
  sanitizeVin,
} from "@/lib/input-sanitize";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  phone: string;
  vin: string;
};

type OnboardingStep = "notify" | "validate" | "payment";
type VinCheckStatus = "idle" | "loading" | "valid" | "invalid";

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
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<OnboardingStep>("notify");
  const [vinInput, setVinInput] = useState("");
  const [vinStatus, setVinStatus] = useState<VinCheckStatus>("idle");
  const [paying, setPaying] = useState(false);
  const [notifyDone, setNotifyDone] = useState(false);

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
  }

  function validateForm() {
    const next: Partial<FormState> = {};
    if (!isSafeName(form.name)) {
      next.name = "Enter a valid name (letters only, 2–80 characters)";
    }
    if (!isSafeEmail(form.email)) {
      next.email = "Enter a valid email address";
    }
    if (!isSafePhone(form.phone)) {
      next.phone = "Enter a valid US phone number";
    }
    if (!isSafeVin(form.vin)) {
      next.vin = "Enter a valid 17-character VIN (no I, O, or Q)";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;
    setNotifyDone(false);
    setStep("notify");
    setVinInput(sanitizeVin(form.vin));
    setVinStatus("idle");
    setOpen(true);
    window.setTimeout(() => {
      setNotifyDone(true);
      setStep("validate");
    }, 900);
  }

  function continueFromVin() {
    const cleaned = sanitizeVin(vinInput);
    setVinInput(cleaned);
    setVinStatus("loading");

    window.setTimeout(() => {
      if (!isSafeVin(cleaned)) {
        setVinStatus("invalid");
        return;
      }
      setVinStatus("valid");
      setForm((prev) => ({ ...prev, vin: cleaned }));
      window.setTimeout(() => {
        setStep("payment");
        setVinStatus("idle");
      }, 900);
    }, 1100);
  }

  function completePayment() {
    setPaying(true);
    window.setTimeout(() => {
      const report = createDummyReport({
        name: sanitizeName(form.name).trim(),
        email: sanitizeEmail(form.email),
        phone: sanitizePhone(form.phone),
        vin: sanitizeVin(vinInput || form.vin),
      });
      sessionStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(report));
      setPaying(false);
      setOpen(false);
      router.push("/report-preview");
    }, 1200);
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
              placeholder={DEMO_VIN}
              autoComplete="off"
              className="font-mono tracking-wide uppercase"
              maxLength={17}
            />
            <Button
              type="submit"
              className="mt-2 h-12 w-full rounded-full text-base font-bold sm:w-auto sm:px-10"
              size="lg"
            >
              Get Report
            </Button>
          </form>
        </div>
      </Reveal>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setVinStatus("idle");
        }}
      >
        <DialogContent
          className="gap-5 p-6 sm:max-w-xl sm:p-8"
          showCloseButton
        >
          {step === "notify" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">Notifying owner…</DialogTitle>
                <DialogDescription className="text-sm">
                  Simulating an ownership-notification email for demo purposes.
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
                    ? "Notification sent (dummy)."
                    : "Sending notification…"}
                </p>
              </div>
            </>
          )}

          {step === "validate" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl md:text-2xl">
                  Validate VIN
                </DialogTitle>
                <DialogDescription className="text-sm md:text-[15px]">
                  Confirm the 17-character VIN. Use any valid-looking VIN or{" "}
                  <button
                    type="button"
                    className="font-medium text-accent underline-offset-2 hover:underline"
                    onClick={() => {
                      setVinInput(DEMO_VIN);
                      setVinStatus("idle");
                    }}
                  >
                    {DEMO_VIN}
                  </button>
                  .
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3">
                <Label htmlFor="modal-vin" className="text-xs font-semibold tracking-wide uppercase">
                  VIN
                </Label>
                <Input
                  id="modal-vin"
                  value={vinInput}
                  onChange={(e) => {
                    setVinInput(sanitizeVin(e.target.value));
                    setVinStatus("idle");
                  }}
                  className="h-12 font-mono text-base tracking-wide uppercase"
                  maxLength={17}
                  disabled={vinStatus === "loading" || vinStatus === "valid"}
                  aria-invalid={vinStatus === "invalid"}
                />

                {vinStatus === "loading" ? (
                  <div className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                    <Loader2 className="size-4 animate-spin text-accent" />
                    We are checking your VIN number…
                  </div>
                ) : null}
                {vinStatus === "valid" ? (
                  <div className="flex items-center gap-2 rounded-xl bg-success/10 px-4 py-3 text-sm text-foreground">
                    <CheckCircle2 className="size-4 text-success" />
                    Your VIN number is valid/correct. Moving to payment page.
                  </div>
                ) : null}
                {vinStatus === "invalid" ? (
                  <div className="flex items-center gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    <XCircle className="size-4" />
                    Please update your VIN number; it is incorrect.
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
                  Continue to payment
                </Button>
              </DialogFooter>
            </>
          )}

          {step === "payment" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">Checkout</DialogTitle>
                <DialogDescription>
                  Stripe Payment Element mock — no real charges in this demo.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3">
                <div className="rounded-xl border border-border bg-card p-4">
                  <div className="mb-3 flex items-center justify-between text-sm">
                    <span className="font-medium">MotoVehical Full Report</span>
                    <span className="font-bold">$69</span>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="card">Card number</Label>
                    <Input
                      id="card"
                      placeholder="4242 4242 4242 4242"
                      className="h-11"
                      defaultValue="4242 4242 4242 4242"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        placeholder="MM / YY"
                        defaultValue="12 / 28"
                        className="h-11"
                      />
                      <Input placeholder="CVC" defaultValue="123" className="h-11" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <PayAffordance
                    icon={<CreditCard className="size-4" />}
                    label="Card"
                    active
                  />
                  <PayAffordance
                    icon={<span className="text-xs font-bold">Link</span>}
                    label="Link"
                  />
                  <PayAffordance
                    icon={<WalletCards className="size-4" />}
                    label="Apple / GPay"
                  />
                </div>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5" />
                  Wallet buttons are UI affordances only — no live Stripe yet.
                </p>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  className="h-12 rounded-full px-8 font-bold"
                  onClick={completePayment}
                  disabled={paying}
                >
                  {paying ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Processing…
                    </>
                  ) : (
                    "Pay $69"
                  )}
                </Button>
              </DialogFooter>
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

function PayAffordance({
  icon,
  label,
  active,
}: {
  icon: ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-[11px] font-medium",
        active
          ? "border-accent bg-secondary text-accent"
          : "border-border bg-background text-muted-foreground",
      )}
    >
      {icon}
      {label}
    </div>
  );
}
