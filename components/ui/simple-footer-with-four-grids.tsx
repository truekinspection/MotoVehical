import Link from "next/link";
import { cn } from "@/lib/utils";

export type FooterLink = {
  title: string;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

type SimpleFooterWithFourGridsProps = {
  brandName?: string;
  tagline?: string;
  columns: FooterColumn[];
  className?: string;
};

export function SimpleFooterWithFourGrids({
  brandName = "MotoVehical",
  tagline = "USA VIN inspection reports you can trust before you buy.",
  columns,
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
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
          <div>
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
