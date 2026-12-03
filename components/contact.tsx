"use client";

import { useState } from "react";
import { handleContactForm } from "@/actions/contact";
import { Reveal } from "@/components/reveal";
import { ContactSectionWithShader } from "@/components/ui/contact-section-with-shader";

const testimonials = [
  {
    quote:
      "The MotoVehical report showed a title brand the seller never mentioned. I walked away and avoided a salvage headache.",
    name: "Dana Ortiz",
    role: "Private-party buyer · Denver, CO",
  },
  {
    quote:
      "Odometer timeline + recall status in one place. I used the market value range to negotiate $1,200 off at the dealer.",
    name: "Chris Nguyen",
    role: "Used-car shopper · Seattle, WA",
  },
  {
    quote:
      "Fast VIN check, clear ownership history, and a report link I could reopen for days. Exactly what I needed before wiring money.",
    name: "Samira Haddad",
    role: "Out-of-state buyer · Atlanta, GA",
  },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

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
          status={status}
          errorMessage={error}
          onSubmit={async (data) => {
            setStatus("loading");
            setError(null);
            try {
              const result = await handleContactForm(data);
              if (!result.success) {
                setStatus("error");
                setError(result.error);
                return;
              }
              setStatus("success");
            } catch {
              setStatus("error");
              setError("We could not send your message. Please try again.");
            }
          }}
        />
      </Reveal>
    </div>
  );
}
