"use client";

import { Reveal, SectionHeading } from "@/components/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { services } from "@/lib/site-data";

export function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="What we do"
          intro="Everything you need to design, build, and scale — handled by people who've done it."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delayIndex={i % 3} className="h-full">
                <TiltCard max={4} lift={8} className="group">
                  <div className="h-full rounded-2xl border border-border bg-card p-8 transition-[border-color,background-color,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:border-white/15 group-hover:bg-[#17171a] group-hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
                    <Icon
                      className="h-6 w-6 text-muted-foreground transition-colors duration-300 group-hover:text-accent"
                      strokeWidth={1.5}
                    />
                    <h3 className="mt-5 text-base font-semibold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
