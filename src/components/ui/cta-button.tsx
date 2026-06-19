"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CTAButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  href?: string;
}

/**
 * Restrained CTA. Primary = solid accent with a subtle glow on hover.
 * Ghost = hairline outline. No gradients.
 */
export function CTAButton({
  children,
  className,
  variant = "primary",
  href,
  ...props
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover hover:shadow-[0_0_28px_-6px_rgba(59,110,245,0.7)]"
      : "border border-white/15 text-foreground hover:border-white/30 hover:bg-white/[0.04]";

  const cls = cn(base, styles, className);

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
