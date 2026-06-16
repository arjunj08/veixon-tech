"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { BorderBeam } from "@/components/border-beam";
import { products, type Product } from "@/lib/site-data";

const toneClasses: Record<Product["badgeTone"], string> = {
  cyan: "border-cyan-400/40 bg-cyan-400/10 text-cyan-200",
  indigo: "border-indigo-400/40 bg-indigo-400/10 text-indigo-200",
  purple: "border-purple-400/40 bg-purple-400/10 text-purple-200",
};

function TiltCard({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 18,
  });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-md transition-colors hover:border-white/20"
    >
      <BorderBeam
        duration={8}
        lightWidth={260}
        lightColor={product.beamColor}
        borderWidth={1.5}
      />
      <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${toneClasses[product.badgeTone]}`}
        >
          {product.badge}
        </span>
        <h3 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-white sm:text-2xl">
          {product.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          {product.description}
        </p>
      </div>
      <div
        className="relative z-10 mt-8 flex items-center gap-1.5 text-sm font-medium text-cyan-300"
        style={{ transform: "translateZ(40px)" }}
      >
        Learn more
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </motion.div>
  );
}

export function Products() {
  return (
    <section id="products" className="relative -mt-20 sm:-mt-10">
      <ContainerScroll
        titleComponent={
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-cyan-300/90">
              Our Products
            </span>
            <h2 className="mt-5 font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Built to <span className="text-gradient">redefine</span> what&apos;s next
            </h2>
          </div>
        }
      >
        <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-3">
          {products.map((p) => (
            <TiltCard key={p.name} product={p} />
          ))}
        </div>
      </ContainerScroll>
    </section>
  );
}
