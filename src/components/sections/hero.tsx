"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { CTAButton } from "@/components/ui/cta-button";

// Lazy-load the ambient particle field: client-only, with a quiet fallback.
const ParticleField = dynamic(() => import("@/components/ui/particle-field"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-background" />,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: d, ease: EASE },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      <ParticleField />
      {/* gentle bottom fade into the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.span
          custom={0}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Innovate. Transform.
        </motion.span>

        <motion.h1
          custom={0.12}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="text-hero text-foreground"
        >
          Build what&apos;s next.
        </motion.h1>

        <motion.p
          custom={0.26}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Veixon designs and ships intelligent products that move businesses
          forward — from first idea to launch.
        </motion.p>

        <motion.div
          custom={0.4}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <CTAButton variant="primary" href="#products">
            Launching Soon
          </CTAButton>
          <CTAButton variant="ghost" href="#services">
            Explore Services
          </CTAButton>
        </motion.div>
      </div>
    </section>
  );
}
