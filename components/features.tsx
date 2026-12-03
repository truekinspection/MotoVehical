"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Car,
  DollarSign,
  Gauge,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const TAB_DURATION_MS = 4000;

const features = [
  {
    id: "odometer",
    shortLabel: "Odometer Check",
    icon: Gauge,
    title: "Has the odometer ever been rolled back?",
    description:
      "Plot dated mileage readings over time so sudden drops and possible rollback flags are impossible to miss before you negotiate.",
    image: "/features/odometer_check.png",
    imageAlt: "Miles-per-year chart highlighting a possible odometer rollback",
  },
  {
    id: "ownership",
    shortLabel: "Ownership History",
    icon: Users,
    title: "How was the car previously used?",
    description:
      "See owner counts, fleet/lease/personal usage, states of record, and time owned — so prior rental or multi-state histories surface early.",
    image: "/features/ownership_history.png",
    imageAlt: "Ownership history cards showing multiple prior owners",
  },
  {
    id: "title",
    shortLabel: "Title / Theft",
    icon: ShieldAlert,
    title: "Any salvage brands or theft hits?",
    description:
      "Review NMVTIS title events by state and mileage, plus theft-check results, so branded or stolen VINs don’t slip into the deal.",
    image: "/features/title_theft.png",
    imageAlt: "Title history timeline with current and historical title events",
  },
  {
    id: "accident",
    shortLabel: "Damage Check",
    icon: AlertTriangle,
    title: "Does this car have undisclosed damage?",
    description:
      "Accident and damage records help you price repairs, spot structural risk, and walk away from bad deals before money changes hands.",
    image: "/features/damage_check.png",
    imageAlt: "Accident and damage history preview for a vehicle report",
  },
  {
    id: "recalls",
    shortLabel: "Active Recalls",
    icon: Car,
    title: "Are there open safety recalls?",
    description:
      "Pull NHTSA recall campaigns tied to the VIN so open remedies and incomplete campaigns are visible before purchase day.",
    image: "/features/recalls.png",
    imageAlt: "Active safety recalls listed for a vehicle VIN",
  },
  {
    id: "market",
    shortLabel: "Market Values",
    icon: DollarSign,
    title: "What is a fair price for this VIN?",
    description:
      "Use market value ranges alongside history flags to negotiate with confidence across private-party and dealer deals in the USA.",
    image: "/features/market_value.png",
    imageAlt: "Vehicle market value estimate preview",
  },
] as const;

type FeatureId = (typeof features)[number]["id"];

export function Features() {
  const [activeId, setActiveId] = useState<FeatureId>(features[0].id);
  const [progressKey, setProgressKey] = useState(0);
  const activeIndex = features.findIndex((f) => f.id === activeId);
  const active = features[activeIndex] ?? features[0];
  const Icon = active.icon;

  function advanceTab() {
    setActiveId(features[(activeIndex + 1) % features.length].id);
    setProgressKey((k) => k + 1);
  }

  function selectTab(id: FeatureId) {
    setActiveId(id);
    setProgressKey((k) => k + 1);
  }

  function scrollToReport() {
    document.getElementById("get-report")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="services" className="bg-brand-blue-ghost/50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8 xl:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Always Check the History of a Car Before Buying It
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Every MotoVehical report turns one VIN into clear USA vehicle history
            signals — mileage, owners, titles, damage, recalls, and value.
          </p>
        </Reveal>

        {/* Single animation clock — drives advance for desktop + mobile fills */}
        <span
          key={progressKey}
          aria-hidden
          className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
          style={{
            animation: `motov-tab-progress ${TAB_DURATION_MS}ms linear forwards`,
          }}
          onAnimationEnd={advanceTab}
        />

        <div className="mt-10 hidden gap-1 md:grid md:grid-cols-6">
          {features.map((feature, index) => {
            const state =
              index < activeIndex
                ? "completed"
                : index === activeIndex
                  ? "active"
                  : "upcoming";
            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => selectTab(feature.id)}
                className="group relative px-1 pb-3 text-left"
              >
                <span
                  className={cn(
                    "block text-sm font-semibold transition-colors",
                    state === "active" && "text-accent",
                    state === "completed" && "text-foreground",
                    state === "upcoming" && "text-muted-foreground",
                  )}
                >
                  {feature.shortLabel}
                </span>
                <span className="absolute inset-x-1 bottom-0 h-1 overflow-hidden rounded-full bg-border/80">
                  {state === "completed" ? (
                    <span className="block h-full w-full rounded-full bg-accent" />
                  ) : null}
                  {state === "active" ? (
                    <span
                      key={progressKey}
                      className="block h-full rounded-full bg-accent"
                      style={{
                        width: "0%",
                        animation: `motov-tab-progress ${TAB_DURATION_MS}ms linear forwards`,
                      }}
                    />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 md:hidden">
          {features.map((feature, index) => {
            const state =
              index < activeIndex
                ? "completed"
                : index === activeIndex
                  ? "active"
                  : "upcoming";
            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => selectTab(feature.id)}
                className={cn(
                  "relative overflow-hidden rounded-full px-3 py-3 text-left text-sm font-semibold",
                  state === "completed" && "bg-[#dbeeff] text-slate-800",
                  state === "active" && "bg-[#eaf5ff] text-accent",
                  state === "upcoming" && "bg-white/70 text-slate-500",
                )}
              >
                {state === "active" ? (
                  <span
                    key={progressKey}
                    className="absolute inset-y-0 left-0 bg-accent/15"
                    style={{
                      width: "0%",
                      animation: `motov-tab-progress ${TAB_DURATION_MS}ms linear forwards`,
                    }}
                  />
                ) : null}
                <span className="relative z-10">{feature.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <Reveal className="mt-8 grid items-center gap-6 lg:mt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div className="overflow-hidden rounded-2xl bg-white p-3 shadow-[var(--brand-shadow-md)] ring-1 ring-black/5 sm:p-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
              <Image
                key={active.image}
                src={active.image}
                alt={active.imageAlt}
                fill
                className="object-contain object-center p-2 sm:p-3"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-secondary text-accent">
              <Icon className="size-5" aria-hidden />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
              {active.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {active.description}
            </p>
            <Button
              type="button"
              onClick={scrollToReport}
              className="mt-6 h-12 w-1/2 min-w-40 rounded-full px-6 text-base font-bold"
              size="lg"
            >
              Get Report
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
