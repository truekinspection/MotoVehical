import { Reveal } from "@/components/reveal";
import { PricingMinimal } from "@/components/ui/pricing-minimal";
import { REPORT_PRICE_DISPLAY } from "@/lib/constants";

const plan = {
  name: "Full Vehicle Report",
  price: REPORT_PRICE_DISPLAY,
  description:
    "One complete USA VIN inspection report — the history signals that matter before you buy.",
  cta: "Get Report",
  href: "/#get-report",
  featured: true,
  features: [
    { title: "1 vehicle report for a single VIN" },
    { title: "Vehicle specifications decoded from the VIN" },
    { title: "DMV title history & brand checks" },
    { title: "Accident & damage information" },
    { title: "Junk & salvage records" },
    { title: "Safety recall status", additional: true },
    { title: "Online listing / sale history signals", additional: true },
    { title: "Market value references for negotiation", additional: true },
  ],
};

export function Pricing() {
  return (
    <div id="pricing">
      <Reveal>
        <PricingMinimal
          heading="One Report. Everything You Need Before You Buy."
          subheading="Simple pricing for a full Motov vehicle history report — no packed tiers, no surprise upsells in this demo."
          plans={[plan]}
        />
      </Reveal>
    </div>
  );
}
