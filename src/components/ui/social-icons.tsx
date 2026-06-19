"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LinkedinIcon } from "@/components/ui/linkedin-icon";
import { contact } from "@/lib/site-data";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Footer social links. Currently the Veixon company LinkedIn; more get added
 * later. Hover: scale 1.2 + 15° Y-axis rotate + accent glow. A faint glow pulse
 * idles underneath, disabled under prefers-reduced-motion.
 */
export function SocialIcons() {
  const reduced = useReducedMotion();

  return (
    <div className="flex items-center gap-3">
      <motion.a
        href={contact.companyLinkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Veixon on LinkedIn"
        whileHover={{ scale: 1.2, rotateY: 15 }}
        whileTap={{ scale: 0.95 }}
        transition={{
          default: { duration: 0.3, ease: EASE },
          boxShadow: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
        }}
        animate={
          reduced
            ? undefined
            : {
                boxShadow: [
                  "0 0 0px rgba(59,110,245,0)",
                  "0 0 18px -2px rgba(59,110,245,0.45)",
                  "0 0 0px rgba(59,110,245,0)",
                ],
              }
        }
        style={{ transformPerspective: 400, willChange: "transform" }}
        className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition-colors duration-300 hover:border-accent/50 hover:text-accent"
      >
        <LinkedinIcon className="h-4 w-4" />
      </motion.a>
    </div>
  );
}
