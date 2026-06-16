"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";
import { AnimatedCTAButton } from "@/components/ui/animated-cta-button";

// Lazy-load the WebGL shader background: client-only, no SSR, with fallback.
const ShaderBackground = dynamic(
  () =>
    import("@/components/animated-shader-hero").then((m) => m.ShaderBackground),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1e1b4b_0%,_#0a0a12_55%,_#000_100%)]" />
    ),
  }
);

const line1 = ["Innovate."];
const line2 = ["Transform."];

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.5em", rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fade: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      {/* WebGL shader (lazy, client-only) */}
      <ShaderBackground />

      {/* readability + vignette overlays */}
      <div className="pointer-events-none absolute inset-0 bg-black/30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.7)_100%)]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.span
          custom={0}
          variants={fade}
          initial="hidden"
          animate="visible"
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200/90 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.8)]" />
          Veixon · Innovation &amp; Technology
        </motion.span>

        <h1
          className="font-[family-name:var(--font-heading)] text-6xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl"
          style={{ perspective: "800px" }}
        >
          <span className="block overflow-hidden pb-1">
            {line1.map((w, i) => (
              <motion.span
                key={w}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="inline-block text-white"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden pb-1">
            {line2.map((w, i) => (
              <motion.span
                key={w}
                custom={i + line1.length}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="inline-block text-gradient"
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          custom={0.95}
          variants={fade}
          initial="hidden"
          animate="visible"
          className="mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg md:text-xl"
        >
          We deliver cutting-edge products and services to transform your
          business and drive sustainable growth through innovation and
          technology.
        </motion.p>

        <motion.div
          custom={1.2}
          variants={fade}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <AnimatedCTAButton variant="primary" asChildHref="#products">
            <Rocket className="h-4 w-4" />
            Launching Soon
          </AnimatedCTAButton>
          <AnimatedCTAButton variant="secondary" asChildHref="#services">
            Explore Services
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </AnimatedCTAButton>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        custom={1.6}
        variants={fade}
        initial="hidden"
        animate="visible"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-cyan-300"
          />
        </div>
      </motion.div>
    </section>
  );
}
