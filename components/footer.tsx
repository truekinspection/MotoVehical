import { Reveal } from "@/components/reveal";
import { SimpleFooterWithFourGrids } from "@/components/ui/simple-footer-with-four-grids";

const columns = [
  {
    title: "Pages",
    links: [
      { title: "Home", href: "/#home" },
      { title: "About", href: "/#about" },
      { title: "Services", href: "/#services" },
      { title: "Sample Report", href: "/sample" },
      { title: "Pricing", href: "/#pricing" },
      { title: "Contact", href: "/#contact" },
      { title: "Account Activity", href: "/account-activity" },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Terms of Service", href: "/terms" },
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Refund Policy", href: "/refund-policy" },
    ],
  },
];

const socials = [
  { name: "Facebook" as const, href: "https://facebook.com" },
  { name: "Instagram" as const, href: "https://instagram.com" },
  { name: "X" as const, href: "https://x.com" },
];

const contact = {
  phone: "+1 4065059131",
  email: "contact.motovehicle@gmail.com",
  address: "1001 S. Main St. STE 13259 Kalispell, MT 59901",
};

export function Footer() {
  return (
    <Reveal>
      <SimpleFooterWithFourGrids
        brandName="MotoVehical"
        tagline="Decode any USA VIN into a clear pre-purchase history report — before you put money down."
        columns={columns}
        socials={socials}
        contact={contact}
      />
    </Reveal>
  );
}
