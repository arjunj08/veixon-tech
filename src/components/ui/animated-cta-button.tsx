"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedCTAButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  asChildHref?: string;
}

/**
 * Premium CTA with an animated gradient slide fill + glow + ripple sheen.
 * Primary = filled cyan→purple slide; Secondary = glass outline.
 */
export function AnimatedCTAButton({
  children,
  className,
  variant = "primary",
  asChildHref,
  ...props
}: AnimatedCTAButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-base font-semibold tracking-wide transition-transform duration-300 will-change-transform hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60";

  const content = (
    <>
      {/* sliding sheen */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (variant === "secondary") {
    const cls = cn(
      base,
      "glass-strong text-white/90 border border-white/15 hover:border-cyan-400/50 hover:text-white",
      className
    );
    if (asChildHref)
      return (
        <a href={asChildHref} className={cls}>
          {content}
        </a>
      );
    return (
      <button className={cls} {...props}>
        {content}
      </button>
    );
  }

  const cls = cn(
    base,
    "text-white shadow-[0_0_30px_-6px_rgba(34,211,238,0.6)] hover:shadow-[0_0_50px_-6px_rgba(168,85,247,0.7)]",
    className
  );
  const fill = (
    <span className="absolute inset-0 bg-[length:200%_100%] bg-[linear-gradient(110deg,#06b6d4,45%,#3b82f6,55%,#a855f7)] bg-[position:0%_0%] transition-[background-position] duration-500 ease-out group-hover:bg-[position:100%_0%]" />
  );

  if (asChildHref)
    return (
      <a href={asChildHref} className={cls}>
        {fill}
        {content}
      </a>
    );
  return (
    <button className={cls} {...props}>
      {fill}
      {content}
    </button>
  );
}
