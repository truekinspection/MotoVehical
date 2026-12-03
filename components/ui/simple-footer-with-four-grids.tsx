import Link from "next/link";
import { IconBrandFacebook, IconBrandInstagram, IconBrandX } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

export type FooterLink = {
  title: string;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export type FooterSocial = {
  name: "Facebook" | "Instagram" | "X";
  href: string;
};

export type FooterContact = {
  phone: string;
  email: string;
  address: string;
};

type SimpleFooterWithFourGridsProps = {
  brandName?: string;
  tagline?: string;
  columns: FooterColumn[];
  socials?: FooterSocial[];
  contact?: FooterContact;
  className?: string;
};

const socialIcons = {
  Facebook: IconBrandFacebook,
  Instagram: IconBrandInstagram,
  X: IconBrandX,
} as const;

export function SimpleFooterWithFourGrids({
  brandName = "MotoVehical",
  tagline = "USA VIN inspection reports you can trust before you buy.",
  columns,
  socials = [],
  contact,
  className,
}: SimpleFooterWithFourGridsProps) {
  return (
    <footer
      className={cn(
        "relative overflow-hidden border-t border-border bg-brand-blue-dark text-white",
        className,
      )}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-14 pb-10 md:px-8 xl:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/#home" className="inline-flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                MV
              </span>
              <span className="text-lg font-semibold tracking-tight">
                {brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {tagline}
            </p>

            {socials.length > 0 ? (
              <div className="mt-5 flex items-center gap-3">
                {socials.map((social) => {
                  const Icon = socialIcons[social.name];
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Icon className="size-4" />
                    </a>
                  );
                })}
              </div>
            ) : null}

            <p className="mt-6 text-sm text-white/45">
              © copyright {brandName} 2026. All rights reserved.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold tracking-wide text-white">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 transition-colors hover:text-primary"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {contact ? (
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-white">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/65">
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-primary"
                  >
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all transition-colors hover:text-primary"
                  >
                    {contact.email}
                  </a>
                </li>
                <li className="max-w-[16rem] leading-relaxed">
                  {contact.address}
                </li>
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none select-none px-4 pb-2 text-center text-[18vw] leading-none font-bold tracking-tighter text-white/6 md:text-[12vw]"
      >
        {brandName}
      </div>
    </footer>
  );
}
