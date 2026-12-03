"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  NavItems,
  Navbar as ResizableNavbar,
  NavbarButton,
} from "@/components/ui/resizable-navbar";

const navItems = [
  { name: "Home", link: "/#home" },
  { name: "About", link: "/#about" },
  { name: "Sample Report", link: "/sample" },
  { name: "Pricing", link: "/#pricing" },
  { name: "Contact", link: "/#contact" },
];

function MotovLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/#home"
      className={cn(
        "relative z-20 mr-4 flex items-center gap-2 px-2 py-1 text-sm text-foreground",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
        MV
      </span>
      <span className="font-semibold tracking-tight">MotoVehical</span>
    </Link>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ResizableNavbar className="sticky top-0 z-50">
      <NavBody className="bg-background/80">
        <MotovLogo />
        <NavItems items={navItems} />
        <div className="relative z-20 flex items-center gap-2">
          <NavbarButton
            href="/#get-report"
            className="rounded-full bg-primary px-5 py-2 font-bold text-primary-foreground shadow-none hover:bg-brand-orange-hover"
          >
            Get Report
          </NavbarButton>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <MotovLogo />
          <MobileNavToggle isOpen={isOpen} onClick={() => setIsOpen((v) => !v)} />
        </MobileNavHeader>
        <MobileNavMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
          {navItems.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              onClick={() => setIsOpen(false)}
              className="w-full rounded-lg px-3 py-2 text-base font-medium text-foreground hover:bg-muted"
            >
              {item.name}
            </Link>
          ))}
          <NavbarButton
            href="/#get-report"
            onClick={() => setIsOpen(false)}
            className="w-full rounded-full bg-primary font-bold text-primary-foreground shadow-none hover:bg-brand-orange-hover"
          >
            Get Report
          </NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </ResizableNavbar>
  );
}
