"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/reveal";
import { team } from "@/lib/site-data";

export function Team() {
  return (
    <section id="team" className="relative py-28 sm:py-36">
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Team"
          title={
            <>
              The people behind <span className="text-gradient">Veixon</span>
            </>
          }
          subtitle="A multidisciplinary crew of builders, designers, and strategists."
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((m, i) => (
            <Reveal key={m.name} delayIndex={i % 5}>
              <motion.div
                whileHover={{ y: -6, rotateX: 6, rotateY: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                style={{ transformPerspective: 700 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-colors hover:border-purple-400/30"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:shadow-[inset_0_0_60px_-10px_rgba(168,85,247,0.6)]" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-sm font-semibold leading-tight text-white">
                    {m.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-cyan-300/90">{m.role}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
