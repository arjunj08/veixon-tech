"use client";

import { Reveal, SectionHeading } from "@/components/reveal";
import { FlipCard } from "@/components/ui/flip-card";
import { founders } from "@/lib/site-data";

export function Founders() {
  return (
    <section id="founders" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Founders"
          title="The Founders"
          intro="Visionaries building the future."
          align="center"
        />

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          {founders.map((m, i) => (
            <Reveal key={m.name} delayIndex={i} className="h-full">
              <FlipCard member={m} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
