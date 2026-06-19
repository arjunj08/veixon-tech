"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Monochrome Veixon wordmark — white on dark, no brand colors by design.
 * Clickable (href="/"), and the mark performs one 0.8s Y-axis 3D spin on click.
 * Honors prefers-reduced-motion (no spin).
 */
export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  const reduced = useReducedMotion();
  const [spin, setSpin] = useState(0);

  return (
    <a
      href="/"
      aria-label="Veixon — home"
      onClick={() => {
        if (!reduced) setSpin((s) => s + 360);
      }}
      className={cn(
        "flex items-center gap-2.5 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md",
        className
      )}
      style={{ perspective: 500 }}
    >
      <motion.span
        animate={{ rotateY: spin }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{ transformStyle: "preserve-3d" }}
        className="grid h-7 w-7 place-items-center rounded-md border border-white/15 text-[13px] font-semibold leading-none"
      >
        V
      </motion.span>
      {withWordmark && (
        <span className="text-[15px] font-medium tracking-tight">Veixon</span>
      )}
    </a>
  );
}
