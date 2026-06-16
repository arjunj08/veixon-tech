"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Veixon mark with a continuously color-shifting gradient (cyan → purple → blue,
 * hue-cycled). Minimal, but alive.
 */
export function AnimatedLogo({
  withWordmark = true,
  className,
}: {
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <motion.span
        className="grid h-8 w-8 place-items-center rounded-lg font-[family-name:var(--font-heading)] text-base font-bold text-black"
        style={{
          backgroundImage:
            "linear-gradient(135deg,#22d3ee 0%,#6366f1 45%,#a855f7 100%)",
          backgroundSize: "200% 200%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          filter: [
            "hue-rotate(0deg)",
            "hue-rotate(360deg)",
            "hue-rotate(0deg)",
          ],
          boxShadow: [
            "0 0 18px -4px rgba(34,211,238,0.7)",
            "0 0 22px -4px rgba(168,85,247,0.75)",
            "0 0 18px -4px rgba(34,211,238,0.7)",
          ],
        }}
        transition={{
          backgroundPosition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          filter: { duration: 12, repeat: Infinity, ease: "linear" },
          boxShadow: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        V
      </motion.span>
      {withWordmark && (
        <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-white">
          Veixon
        </span>
      )}
    </span>
  );
}
