import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="bg-background py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-14 xl:px-10">
        <Reveal>
          <p className="text-sm font-medium text-accent">About Us</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Built for USA buyers who refuse to guess
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">
            <p>
              MotoVehical turns a 17-character VIN into a clear pre-purchase
              picture — title brands, accidents, mileage, ownership signals,
              recalls, and value — so you can decide with evidence.
            </p>
            <p>
              We focus on the records that change negotiations: salvage and
              junk flags, odometer inconsistencies, open safety recalls, and
              listing history that listings often leave out.
            </p>
            <p>
              No dealership theater. One report, built for private-party and
              dealer purchases across all 50 states.
            </p>
          </div>
          <Button
            nativeButton={false}
            render={<Link href="/#pricing" />}
            className="mt-8 h-12 rounded-full px-8 text-base font-bold"
            size="lg"
          >
            Get a Report
          </Button>
        </Reveal>

        <Reveal direction="down" delay={0.1}>
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl bg-brand-blue-ghost sm:min-h-[380px] lg:min-h-[460px]">
            <Image
              src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=80"
              alt="Premium luxury car used as the Motov About section visual"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
