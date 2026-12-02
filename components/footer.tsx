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
    ],
  },
  {
    title: "Socials",
    links: [
      { title: "Facebook", href: "https://facebook.com" },
      { title: "Instagram", href: "https://instagram.com" },
      { title: "X / Twitter", href: "https://x.com" },
      { title: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Terms of Service", href: "/terms" },
      { title: "Refund Policy", href: "/refund-policy" },
      { title: "Sample Report", href: "/sample" },
    ],
  },
];

export function Footer() {
  return (
    <SimpleFooterWithFourGrids
      brandName="MotoVehical"
      tagline="Decode any USA VIN into a clear pre-purchase history report — before you put money down."
      columns={columns}
    />
  );
}
