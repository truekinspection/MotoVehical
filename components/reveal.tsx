"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Slide direction on enter: up = rises into place, down = settles downward */
  direction?: "up" | "down";
  delay?: number;
  /** Use animate instead of whileInView (for always-visible chrome like navbar) */
  immediate?: boolean;
};

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  immediate = false,
}: RevealProps) {
  const y = direction === "up" ? 24 : -16;
  const transition = { duration: 0.5, ease: "easeOut" as const, delay };

  if (immediate) {
    return (
      <motion.div
        className={cn(className)}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
