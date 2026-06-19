"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { LinkedinIcon } from "@/components/ui/linkedin-icon";
import type { TeamMember } from "@/lib/site-data";

const EASE = [0.16, 1, 0.3, 1] as const;

function Front({ member }: { member: TeamMember }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-border bg-card transition-[border-color,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:border-accent/40 group-hover:shadow-[0_24px_60px_-24px_rgba(59,110,245,0.35)]">
      <Image
        src={member.image}
        alt={member.name}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-cover object-top grayscale transition-[filter,transform] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="text-sm font-semibold leading-tight text-foreground sm:text-base">
          {member.name}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{member.role}</p>
      </div>
      <span className="absolute right-3 top-3 hidden rounded-full border border-border bg-background/40 px-2 py-0.5 text-[10px] text-muted-foreground backdrop-blur-sm sm:block">
        Tap to view
      </span>
    </div>
  );
}

function LinkedInIcon({ href }: { href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn profile"
      onClick={(e) => e.stopPropagation()}
      whileHover={{ scale: 1.15, rotateY: 15 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.3, ease: EASE }}
      style={{ transformPerspective: 400, willChange: "transform" }}
      className="grid h-11 w-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-accent/50 hover:text-accent hover:shadow-[0_0_22px_-2px_rgba(59,110,245,0.6)]"
    >
      <LinkedinIcon className="h-5 w-5" />
    </motion.a>
  );
}

function Back({ member }: { member: TeamMember }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-border bg-[#141416] p-6 text-center">
      <h3 className="text-lg font-bold leading-tight text-foreground">
        {member.name}
      </h3>
      <p className="text-xs text-muted-foreground">{member.role}</p>
      {member.email && (
        <a
          href={`mailto:${member.email}`}
          onClick={(e) => e.stopPropagation()}
          className="max-w-full truncate text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {member.email}
        </a>
      )}
      {member.linkedin ? (
        <LinkedInIcon href={member.linkedin} />
      ) : (
        <span className="text-[11px] text-muted-foreground/60">
          LinkedIn coming soon
        </span>
      )}
      <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground/50">
        Click to go back
      </span>
    </div>
  );
}

/**
 * Click-to-flip member card. 3D Y-axis flip (0.6s premium ease, preserve-3d,
 * backface hidden). Under prefers-reduced-motion it swaps faces with a fade.
 */
export function FlipCard({ member }: { member: TeamMember }) {
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  if (reduced) {
    return (
      <div
        className="group relative aspect-[4/5] w-full cursor-pointer"
        role="button"
        tabIndex={0}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setFlipped((f) => !f);
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={flipped ? "back" : "front"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            {flipped ? <Back member={member} /> : <Front member={member} />}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="group relative aspect-[4/5] w-full"
      style={{ perspective: 1200 }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <div
          className="absolute inset-0 cursor-pointer [backface-visibility:hidden] [transform:translateZ(0)]"
          onClick={() => setFlipped(true)}
        >
          <Front member={member} />
        </div>
        <div
          className="absolute inset-0 cursor-pointer [backface-visibility:hidden] [transform:rotateY(180deg)]"
          onClick={() => setFlipped(false)}
        >
          <Back member={member} />
        </div>
      </motion.div>
    </motion.div>
  );
}
