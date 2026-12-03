"use client";

import { Reveal } from "@/components/reveal";
import { ContactSectionWithShader } from "@/components/ui/contact-section-with-shader";

const testimonials = [
  {
    quote:
      "The ownership and odometer timeline made it obvious the listing mileage didn't line up. Saved me from a bad private-party deal.",
    name: "Alex Rivera",
    role: "Buyer · Austin, TX",
  },
  {
    quote:
      "Title brands and recall status were right where I needed them. I negotiated $1,800 off after the accident record showed up.",
    name: "Priya Shah",
    role: "Buyer · Jersey City, NJ",
  },
  {
    quote:
      "Clean layout, fast VIN check, and the market value range helped me walk into the dealer with a real number.",
    name: "Marcus Cole",
    role: "Buyer · Phoenix, AZ",
  },
];

export function Contact() {
  return (
    <div id="contact">
      <Reveal>
        <ContactSectionWithShader
          testimonials={testimonials}
          shaderColors={[
            "var(--brand-orange)",
            "var(--brand-orange-hover)",
            "var(--brand-blue)",
            "var(--brand-blue-dark)",
            "var(--brand-blue-ghost)",
          ]}
        />
      </Reveal>
    </div>
  );
}
