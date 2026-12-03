"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

const stats = [
  { value: "99%", label: "Customer Satisfaction" },
  { value: "1M+", label: "VINs Checked" },
  { value: "50-State", label: "USA Coverage" },
] as const;

function FerrariImage({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative mx-auto aspect-square w-full max-w-md md:max-w-none">
        <Image
          src="/hero/ferrari-hero.png"
          alt="White Ferrari for Motov vehicle history showcase"
          fill
          priority
          className="object-contain object-center"
          sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 520px"
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 pt-10 pb-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:gap-6 md:px-8 md:pt-12 md:pb-6 lg:gap-8 lg:pt-14 xl:px-10">
        <Reveal className="relative z-20 max-w-xl" immediate>
          <p className="mb-4 text-sm text-muted-foreground md:text-[15px]">
            Looks good on the outside? Let&apos;s check what&apos;s underneath!
          </p>
          <h1 className="w-full text-[2rem] leading-[1.15] font-bold tracking-tight text-foreground sm:text-4xl md:text-[2.15rem] lg:text-[2.75rem]">
            Unlock the Full History Behind Any{" "}
            <span className="text-accent">USA VIN</span> Before You Buy
          </h1>
          <p className="mt-4 w-full text-[15px] leading-relaxed text-muted-foreground md:max-w-[95%] md:text-base">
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

          <FerrariImage className="mt-8 md:hidden" />
        </Reveal>

        <Reveal
          className="hidden md:block md:justify-self-end md:w-full md:max-w-lg lg:max-w-xl"
          direction="down"
          delay={0.12}
          immediate
        >
          <FerrariImage />
        </Reveal>
      </div>

      <Reveal>
        <div className="relative z-20 mt-8 border-t border-black/5 bg-background md:mt-10">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-border px-5 md:px-8 xl:px-10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center gap-1 px-2 py-5 text-center sm:py-6"
              >
                <p className="text-lg font-bold text-foreground md:text-xl">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
