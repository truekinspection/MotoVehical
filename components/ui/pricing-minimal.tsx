import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type PricingFeature = {
  title: string;
  additional?: boolean;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: PricingFeature[];
  cta: string;
  href: string;
  featured?: boolean;
};

type PricingMinimalProps = {
  heading: string;
  subheading: string;
  plans: PricingPlan[];
  className?: string;
};

export function PricingMinimal({
  heading,
  subheading,
  plans,
  className,
}: PricingMinimalProps) {
  return (
    <section className={cn("bg-muted/40 py-16 md:py-20", className)}>
      <div className="mx-auto max-w-7xl px-5 md:px-8 xl:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-[15px] text-muted-foreground md:text-base">
            {subheading}
          </p>
        </div>

        <div
          className={cn(
            "mx-auto mt-12 grid max-w-5xl gap-6",
            plans.length === 1
              ? "max-w-xl justify-items-center"
              : "md:grid-cols-3",
          )}
        >
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} single={plans.length === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({
  plan,
  single,
}: {
  plan: PricingPlan;
  single?: boolean;
}) {
  const standard = plan.features.filter((f) => !f.additional);
  const additional = plan.features.filter((f) => f.additional);

  return (
    <div
      className={cn(
        "relative w-full rounded-3xl bg-background p-6 shadow-[var(--brand-shadow-sm)] ring-1 ring-black/5 sm:p-8",
        single && "max-w-xl",
        plan.featured && "pt-8",
      )}
    >
      {plan.featured ? (
        <>
          <GridLineHorizontal className="top-0" />
          <GridLineHorizontal className="bottom-0" />
          <GridLineVertical className="left-0" />
          <GridLineVertical className="right-0" />
        </>
      ) : null}

      <div className="relative z-10">
        <p className="text-sm font-semibold text-accent">{plan.name}</p>
        <div className="mt-3 flex items-end gap-1">
          <span className="text-5xl font-bold tracking-tight text-foreground">
            {plan.price}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {plan.description}
        </p>

        <ul className="mt-6 space-y-3">
          {standard.map((feature) => (
            <li
              key={feature.title}
              className="flex items-start gap-2.5 text-sm text-foreground"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span>{feature.title}</span>
            </li>
          ))}
        </ul>

        {additional.length > 0 ? (
          <>
            <div className="relative my-6">
              <div className="h-px w-full bg-border" />
              <span className="absolute top-1/2 left-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background">
                <Plus className="size-3.5 text-accent" />
              </span>
            </div>
            <ul className="space-y-3">
              {additional.map((feature) => (
                <li
                  key={feature.title}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{feature.title}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <Button
          nativeButton={false}
          render={<Link href={plan.href} />}
          className="mt-8 h-12 w-full rounded-full text-base font-bold"
          size="lg"
        >
          {plan.cta}
        </Button>
      </div>
    </div>
  );
}

function GridLineHorizontal({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-4 h-px bg-[repeating-linear-gradient(90deg,var(--brand-blue)_0_6px,transparent_6px_12px)] opacity-50",
        className,
      )}
    />
  );
}

function GridLineVertical({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-y-4 w-px bg-[repeating-linear-gradient(180deg,var(--brand-blue)_0_6px,transparent_6px_12px)] opacity-50",
        className,
      )}
    />
  );
}
