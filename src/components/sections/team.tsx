"use client";

import { Reveal, SectionHeading } from "@/components/reveal";
import { FlipCard } from "@/components/ui/flip-card";
import { team } from "@/lib/site-data";

export function Team() {
  return (
    <section id="team" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Team"
          title="The Team Behind Us"
          intro="Talented builders shipping excellence."
          align="center"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delayIndex={i % 4} className="h-full">
              <FlipCard member={m} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
