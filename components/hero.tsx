"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  Car,
  DollarSign,
  Gauge,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const callouts = [
  {
    label: "Odometer",
    icon: Gauge,
    className: "left-[2%] top-[8%] md:left-[4%] md:top-[10%]",
    lineClassName: "h-14 md:h-20",
  },
  {
    label: "Ownership",
    icon: Users,
    className: "left-[22%] top-[2%] md:left-[24%] md:top-[4%]",
    lineClassName: "h-16 md:h-24",
  },
  {
    label: "Title / Theft",
    icon: ShieldAlert,
    className: "left-[44%] top-[0%] md:left-[46%] md:top-[2%]",
    lineClassName: "h-14 md:h-20",
  },
  {
    label: "Accident / Damage",
    icon: AlertTriangle,
    className: "right-[24%] top-[2%] md:right-[22%] md:top-[4%]",
    lineClassName: "h-16 md:h-22",
  },
  {
    label: "Recalls",
    icon: Car,
    className: "right-[2%] top-[14%] md:right-[4%] md:top-[16%]",
    lineClassName: "h-12 md:h-16",
  },
  {
    label: "Market Value",
    icon: DollarSign,
    className: "right-[10%] bottom-[18%] md:right-[12%] md:bottom-[20%]",
    lineClassName: "h-10 md:h-12 rotate-180",
  },
] as const;

const stats = [
  { value: "99%", label: "Customer Satisfaction" },
  { value: "1M+", label: "VINs Checked" },
  { value: "50-State", label: "USA Coverage" },
] as const;

function Callout({
  label,
  icon: Icon,
  className,
  lineClassName,
}: (typeof callouts)[number]) {
  return (
    <div className={cn("absolute z-10 hidden md:block", className)}>
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold whitespace-nowrap text-foreground shadow-[var(--brand-shadow-sm)] ring-1 ring-black/5">
          <Icon className="size-3.5 shrink-0 text-accent" aria-hidden />
          {label}
        </div>
        <div
          className={cn(
            "mt-1 w-px border-l border-dashed border-foreground/30",
            lineClassName,
          )}
        />
        <span className="size-2.5 rounded-full bg-accent ring-2 ring-white" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-muted">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-10 pb-6 md:gap-6 md:px-8 md:pt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:pb-2 xl:px-10">
        <div className="relative z-20 max-w-xl lg:pb-8">
          <p className="mb-4 text-sm text-muted-foreground md:text-[15px]">
            Looks good on the outside? Let&apos;s check what&apos;s underneath!
          </p>
          <h1 className="text-[2rem] leading-[1.15] font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Unlock the Full History Behind Any{" "}
            <span className="text-accent">USA VIN</span> Before You Buy
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Instant vehicle history reports with odometer readings, ownership,
            title and theft records, accidents, recalls, and market value —
            built for used-car buyers across the United States.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/#get-report" />}
            className="mt-7 h-12 rounded-full px-8 text-base font-bold"
            size="lg"
          >
            Get Report
          </Button>
        </div>

        <div className="relative min-h-70 sm:min-h-90 lg:min-h-120">
          {callouts.map((item) => (
            <Callout key={item.label} {...item} />
          ))}
          <div className="relative mx-auto h-full w-full max-w-3xl lg:absolute lg:inset-0 lg:max-w-none">
            <Image
              src="/hero/ferrari-f12.png"
              alt="White Ferrari F12berlinetta side profile for Motov vehicle history showcase"
              fill
              priority
              className="object-contain object-bottom"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[6%] left-1/2 h-4 w-[78%] -translate-x-1/2 rounded-[100%] bg-foreground/15 blur-md"
            />
          </div>
        </div>
      </div>

      <div className="relative z-20 mt-10 border-t border-black/5 bg-background md:mt-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-8 xl:px-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center gap-1 py-5 text-center sm:py-6"
            >
              <p className="text-lg font-bold text-foreground md:text-xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
