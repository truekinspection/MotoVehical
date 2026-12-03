"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export type ContactTestimonial = {
  quote: string;
  name: string;
  role: string;
};

type ContactSectionWithShaderProps = {
  testimonials: ContactTestimonial[];
  shaderColors?: string[];
  className?: string;
  status?: "idle" | "loading" | "success" | "error";
  errorMessage?: string | null;
  onSubmit?: (data: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }) => void | Promise<void>;
};

const defaultColors = [
  "#ffb300",
  "#ffc700",
  "#0084ff",
  "#00386c",
  "#eff7ff",
];

export function ContactSectionWithShader({
  testimonials,
  shaderColors = defaultColors,
  className,
  status = "idle",
  errorMessage = null,
  onSubmit,
}: ContactSectionWithShaderProps) {
  const [index, setIndex] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    if (testimonials.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [testimonials.length]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await onSubmit?.(form);
  }

  const submitted = status === "success";
  const loading = status === "loading";

  const active = testimonials[index] ?? testimonials[0];

  return (
    <section
      className={cn(
        "bg-brand-blue-ghost/40 py-16 md:py-20",
        className,
      )}
    >
      <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-2 lg:gap-8 xl:px-10">
        <div
          className="relative min-h-[320px] overflow-hidden rounded-3xl p-6 sm:min-h-[420px] sm:p-8"
          style={{
            background: `linear-gradient(135deg, ${shaderColors[0]} 0%, ${shaderColors[1]} 28%, ${shaderColors[2]} 58%, ${shaderColors[3]} 100%)`,
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-white/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-10 size-64 rounded-full bg-brand-blue/30 blur-3xl"
          />

          <div className="relative z-10 flex h-full flex-col justify-end">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.name + index}
                  initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(8px)", y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-2xl border border-white/25 bg-white/20 p-5 text-white shadow-lg backdrop-blur-md sm:p-6"
                >
                  <p className="text-[15px] leading-relaxed sm:text-base">
                    “{active.quote}”
                  </p>
                  <div className="mt-4">
                    <p className="text-sm font-semibold">{active.name}</p>
                    <p className="text-xs text-white/75">{active.role}</p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="mt-5 flex items-center justify-center gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Show testimonial from ${item.name}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/45 hover:bg-white/70",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-background p-6 shadow-[var(--brand-shadow-sm)] ring-1 ring-black/5 sm:p-8 lg:p-10">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Contact Us
          </h2>
          <p className="mt-2 text-sm text-muted-foreground md:text-base">
            Reach out and we&apos;ll respond within 6–12 working hours.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-2xl bg-secondary p-5 text-sm text-secondary-foreground">
              Thanks — we received your message and will get back to you within
              6–12 working hours.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <Field
                id="contact-name"
                label="Full Name"
                value={form.name}
                placeholder="Jordan Lee"
                onChange={(value) => setForm((p) => ({ ...p, name: value }))}
                required
              />
              <Field
                id="contact-email"
                label="Email address"
                type="email"
                value={form.email}
                placeholder="you@email.com"
                onChange={(value) => setForm((p) => ({ ...p, email: value }))}
                required
              />
              <Field
                id="contact-phone"
                label="Phone Number"
                type="tel"
                value={form.phone}
                placeholder="(555) 123-4567"
                onChange={(value) => setForm((p) => ({ ...p, phone: value }))}
                required
              />
              <div className="space-y-1.5">
                <Label htmlFor="contact-message">Message</Label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  placeholder="Enter your message here"
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="w-full rounded-xl border border-input bg-transparent px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                />
              </div>
              {errorMessage ? (
                <p className="text-sm text-destructive" role="alert">
                  {errorMessage}
                </p>
              ) : null}
              <Button
                type="submit"
                className="mt-2 h-12 w-full rounded-full text-base font-bold"
                size="lg"
                disabled={loading}
              >
                {loading ? "Sending…" : "Submit"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        className="h-11 rounded-xl"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
