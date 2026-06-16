"use client";

import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/reveal";
import { services } from "@/lib/site-data";

export function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-radial-faded opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Services that move you <span className="text-gradient">forward</span>
            </>
          }
          subtitle="Full-spectrum product and engineering capabilities, ready to plug into your roadmap."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delayIndex={i}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-md transition-colors hover:border-cyan-400/30"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/15 to-purple-500/15 text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {s.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
